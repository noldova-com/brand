/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { FontBytes } from "../models/font-bytes.js";
import { SfntFile } from "../models/sfnt-file.js";
import { Resources } from "../resources.js";

export class Woff2Writer {
  private static readonly ARBITRARY_TAG: number = 63;
  private static readonly HEADER: number = 48;
  private static readonly NULL_TRANSFORM: number = 0xc0;
  private static readonly RESERVED_FIELDS: number = 5;
  private static readonly SIGNATURE: number = 0x774f4632;
  private static readonly VERSION_MAJOR: number = 1;
  private static readonly WORD: number = 4;
  private readonly compress: (data: Uint8Array) => Uint8Array;

  public constructor(compress: (data: Uint8Array) => Uint8Array) {
    this.compress = compress;
  }

  public write(font: SfntFile): Uint8Array {
    const sfnt = font.toBytes();
    const tables = SfntFile.read(sfnt).tables;
    const data = new FontBytes();
    for (const table of tables)
      data.raw(table.data);
    const compressed = this.compress(data.toArray());
    const directory = new FontBytes();
    for (const table of tables) {
      const known = Resources.woff2Tags.indexOf(table.tag);
      const transform = Resources.woff2TransformedTags.includes(table.tag) ? Woff2Writer.NULL_TRANSFORM : 0;
      directory.uint8((known >= 0 ? known : Woff2Writer.ARBITRARY_TAG) | transform);
      if (known < 0)
        directory.tag(table.tag);
      directory.base128(table.data.length);
    }

    const length = Math.ceil((Woff2Writer.HEADER + directory.length + compressed.length) / Woff2Writer.WORD) * Woff2Writer.WORD;
    const file = new FontBytes();
    file.uint32(Woff2Writer.SIGNATURE);
    file.uint32(font.version);
    file.uint32(length);
    file.uint16(tables.length);
    file.uint16(0);
    file.uint32(sfnt.length);
    file.uint32(compressed.length);
    file.uint16(Woff2Writer.VERSION_MAJOR);
    file.uint16(0);
    for (let field = 0; field < Woff2Writer.RESERVED_FIELDS; field++)
      file.uint32(0);
    file.raw(directory.toArray());
    file.raw(compressed);
    file.padTo(Woff2Writer.WORD);
    return file.toArray();
  }
}
