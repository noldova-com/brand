/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { BrandException } from "../exceptions/brand.exception.js";
import { Resources } from "../resources.js";
import { FontBytes } from "./font-bytes.js";
import { SfntTable } from "./sfnt-table.js";

export class SfntFile {
  private static readonly ADJUSTMENT_OFFSET: number = 8;
  private static readonly CHECKSUM_TARGET: number = 0xb1b0afba;
  private static readonly HEADER: number = 12;
  private static readonly RECORD: number = 16;
  private static readonly WORD: number = 4;
  public readonly version: number;
  public readonly tables: readonly SfntTable[];

  public constructor(version: number, tables: readonly SfntTable[]) {
    this.version = version;
    this.tables = [...tables].sort((first, second) => first.tag < second.tag ? -1 : 1);
  }

  public static read(bytes: Uint8Array): SfntFile {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (bytes.length < SfntFile.HEADER)
      throw new BrandException(Resources.formatNotAnSfnt(String(bytes.length)));

    const count = view.getUint16(4);
    if (bytes.length < SfntFile.HEADER + count * SfntFile.RECORD)
      throw new BrandException(Resources.formatNotAnSfnt(String(bytes.length)));

    const tables = Array.from({ length: count }, (_, index) => {
      const record = SfntFile.HEADER + index * SfntFile.RECORD;
      const offset = view.getUint32(record + 8);
      const length = view.getUint32(record + 12);
      if (offset + length > bytes.length)
        throw new BrandException(Resources.formatNotAnSfnt(String(bytes.length)));

      return new SfntTable(String.fromCharCode(...bytes.subarray(record, record + SfntFile.WORD)), bytes.slice(offset, offset + length));
    });
    return new SfntFile(view.getUint32(0), tables);
  }

  public static checksumOf(data: Uint8Array): number {
    const padded = new Uint8Array(Math.ceil(data.length / SfntFile.WORD) * SfntFile.WORD);
    padded.set(data);
    const view = new DataView(padded.buffer);
    let sum = 0;
    for (let index = 0; index < padded.length; index += SfntFile.WORD)
      sum = sum + view.getUint32(index) >>> 0;

    return sum;
  }

  public tableOf(tag: string): SfntTable {
    const table = this.tables.find(t => t.tag === tag);
    if (Object.isUndefined(table))
      throw new BrandException(Resources.formatNoTable(tag));

    return table;
  }

  public withTable(table: SfntTable): SfntFile {
    return new SfntFile(this.version, [...this.tables.filter(t => t.tag !== table.tag), table]);
  }

  public patched(tag: string, offset: number, bytes: readonly number[]): SfntFile {
    const data = this.tableOf(tag).data.slice();
    if (offset < 0 || offset + bytes.length > data.length)
      throw new BrandException(Resources.formatPatchPastEnd(tag, String(offset), String(data.length)));

    data.set(bytes, offset);
    return this.withTable(new SfntTable(tag, data));
  }

  public toBytes(): Uint8Array {
    const tables = this.tables.map(t => t.tag === Resources.headTag ? new SfntTable(t.tag, SfntFile.withoutAdjustment(t.data)) : t);
    const count = tables.length;
    const power = count > 0 ? 2 ** Math.floor(Math.log2(count)) : 0;
    const header = new FontBytes();
    header.uint32(this.version);
    header.uint16(count);
    header.uint16(power * SfntFile.RECORD);
    header.uint16(count > 0 ? Math.log2(power) : 0);
    header.uint16(count * SfntFile.RECORD - power * SfntFile.RECORD);
    const start = SfntFile.HEADER + count * SfntFile.RECORD;
    let offset = start;
    for (const table of tables) {
      header.tag(table.tag);
      header.uint32(SfntFile.checksumOf(table.data));
      header.uint32(offset);
      header.uint32(table.data.length);
      offset += SfntFile.paddedLength(table.data);
    }

    const file = new Uint8Array(offset);
    file.set(header.toArray(), 0);
    let head = -1;
    offset = start;
    for (const table of tables) {
      file.set(table.data, offset);
      if (table.tag === Resources.headTag)
        head = offset;
      offset += SfntFile.paddedLength(table.data);
    }

    if (head >= 0)
      new DataView(file.buffer).setUint32(head + SfntFile.ADJUSTMENT_OFFSET, SfntFile.CHECKSUM_TARGET - SfntFile.checksumOf(file) >>> 0);

    return file;
  }

  private static paddedLength(data: Uint8Array): number {
    return Math.ceil(data.length / SfntFile.WORD) * SfntFile.WORD;
  }

  private static withoutAdjustment(head: Uint8Array): Uint8Array {
    const data = head.slice();
    data.fill(0, SfntFile.ADJUSTMENT_OFFSET, SfntFile.ADJUSTMENT_OFFSET + SfntFile.WORD);
    return data;
  }
}
