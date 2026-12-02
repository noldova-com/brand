/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { inflateSync } from "node:zlib";

export class PngPixels {
  private static readonly BYTES_PER_PIXEL: number = 4;
  private static readonly CHUNKS_START: number = 8;
  private static readonly RGBA: number = 6;
  public readonly height: number;
  private readonly rows: Uint8Array[];
  public readonly width: number;

  public constructor(png: Uint8Array) {
    const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
    const data: Uint8Array[] = [];
    let width = 0;
    let height = 0;
    let colourType = 0;
    for (let offset = PngPixels.CHUNKS_START; offset < png.length;) {
      const length = view.getUint32(offset);
      const type = String.fromCharCode(...png.subarray(offset + 4, offset + 8));
      const body = png.subarray(offset + 8, offset + 8 + length);
      if (type === "IHDR") {
        width = view.getUint32(offset + 8);
        height = view.getUint32(offset + 12);
        colourType = body[9] ?? 0;
      }
      else if (type === "IDAT")
        data.push(body);

      offset += length + 12;
    }

    if (colourType !== PngPixels.RGBA)
      throw new Error(`The fixture reads 8-bit RGBA PNGs, not colour type ${colourType}.`);

    this.width = width;
    this.height = height;
    this.rows = PngPixels.unfilter(inflateSync(Buffer.concat(data)), width, height);
  }

  public at(x: number, y: number): number[] {
    const row = this.rows[y] ?? new Uint8Array();
    const start = x * PngPixels.BYTES_PER_PIXEL;

    return [...row.subarray(start, start + PngPixels.BYTES_PER_PIXEL)];
  }

  private static unfilter(raw: Uint8Array, width: number, height: number): Uint8Array[] {
    const stride = width * PngPixels.BYTES_PER_PIXEL;
    const rows: Uint8Array[] = [];
    let previous = new Uint8Array(stride);
    for (let y = 0; y < height; y++) {
      const filter = raw[y * (stride + 1)] ?? 0;
      const row = raw.slice(y * (stride + 1) + 1, (y + 1) * (stride + 1));
      for (let i = 0; i < stride; i++) {
        const left = i >= PngPixels.BYTES_PER_PIXEL ? row[i - PngPixels.BYTES_PER_PIXEL] ?? 0 : 0;
        const up = previous[i] ?? 0;
        const upLeft = i >= PngPixels.BYTES_PER_PIXEL ? previous[i - PngPixels.BYTES_PER_PIXEL] ?? 0 : 0;
        row[i] = ((row[i] ?? 0) + PngPixels.predict(filter, left, up, upLeft)) & 0xff;
      }

      rows.push(row);
      previous = row;
    }

    return rows;
  }

  private static predict(filter: number, left: number, up: number, upLeft: number): number {
    switch (filter) {
      case 1:
        return left;
      case 2:
        return up;
      case 3:
        return Math.floor((left + up) / 2);
      case 4: {
        const estimate = left + up - upLeft;
        const toLeft = Math.abs(estimate - left);
        const toUp = Math.abs(estimate - up);
        const toUpLeft = Math.abs(estimate - upLeft);

        return toLeft <= toUp && toLeft <= toUpLeft ? left : toUp <= toUpLeft ? up : upLeft;
      }
      default:
        return 0;
    }
  }
}
