/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class IcnsChunk {
  public static readonly HEADER: number = 8;

  public readonly png: Uint8Array;
  public readonly type: string;

  public constructor(type: string, png: Uint8Array) {
    this.png = png;
    this.type = type;
  }

  public get length(): number {
    return IcnsChunk.HEADER + this.png.length;
  }
}
