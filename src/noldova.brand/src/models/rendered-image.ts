/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class RenderedImage {
  public readonly png: Uint8Array;
  public readonly size: number;

  public constructor(size: number, png: Uint8Array) {
    this.png = png;
    this.size = size;
  }
}
