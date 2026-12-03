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

export class FontBytes {
  private static readonly BASE128_LAST: number = 0x7f;
  private static readonly BASE128_MORE: number = 0x80;
  private static readonly BYTE: number = 0xff;
  private static readonly INT16_MIN: number = -0x8000;
  private static readonly INT16_MAX: number = 0x7fff;
  private static readonly UINT16_MAX: number = 0xffff;
  private static readonly UINT16_RANGE: number = 0x10000;
  private static readonly UINT32_MAX: number = 0xffffffff;
  private static readonly UINT8_MAX: number = 0xff;
  private readonly bytes: number[] = [];

  public get length(): number {
    return this.bytes.length;
  }

  public uint8(value: number): void {
    FontBytes.check(value, 0, FontBytes.UINT8_MAX, Resources.uint8Name);
    this.bytes.push(value);
  }

  public uint16(value: number): void {
    FontBytes.check(value, 0, FontBytes.UINT16_MAX, Resources.uint16Name);
    this.bytes.push(value >>> 8 & FontBytes.BYTE, value & FontBytes.BYTE);
  }

  public int16(value: number): void {
    FontBytes.check(value, FontBytes.INT16_MIN, FontBytes.INT16_MAX, Resources.int16Name);
    this.uint16(value < 0 ? value + FontBytes.UINT16_RANGE : value);
  }

  public uint32(value: number): void {
    FontBytes.check(value, 0, FontBytes.UINT32_MAX, Resources.uint32Name);
    this.bytes.push(value >>> 24 & FontBytes.BYTE, value >>> 16 & FontBytes.BYTE, value >>> 8 & FontBytes.BYTE, value & FontBytes.BYTE);
  }

  public base128(value: number): void {
    FontBytes.check(value, 0, FontBytes.UINT32_MAX, Resources.base128Name);
    const groups: number[] = [];
    let rest = value;
    do {
      groups.unshift(rest & FontBytes.BASE128_LAST);
      rest = Math.floor(rest / FontBytes.BASE128_MORE);
    } while (rest > 0);

    groups.forEach((group, index) => this.bytes.push(index < groups.length - 1 ? group | FontBytes.BASE128_MORE : group));
  }

  public tag(value: string): void {
    if (value.length !== Resources.tagLength || [...value].some(t => t.charCodeAt(0) > FontBytes.BYTE))
      throw new BrandException(Resources.formatNotATag(value));

    for (const character of value)
      this.bytes.push(character.charCodeAt(0));
  }

  public raw(data: Uint8Array): void {
    for (const byte of data)
      this.bytes.push(byte);
  }

  public padTo(multiple: number): void {
    while (this.bytes.length % multiple !== 0)
      this.bytes.push(0);
  }

  public toArray(): Uint8Array {
    return Uint8Array.from(this.bytes);
  }

  private static check(value: number, lowest: number, highest: number, kind: string): void {
    if (!Number.isInteger(value) || value < lowest || value > highest)
      throw new BrandException(Resources.formatOutOfRange(kind, String(value)));
  }
}
