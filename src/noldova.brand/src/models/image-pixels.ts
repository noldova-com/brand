/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Resources } from "../resources.js";

export class ImagePixels {
  private static readonly BYTES_PER_PIXEL: number = 4;
  private static readonly HEX_DIGITS: number = 2;
  private static readonly HEX_RADIX: number = 16;
  public readonly data: Uint8Array;
  public readonly height: number;
  public readonly width: number;

  public constructor(width: number, height: number, data: Uint8Array) {
    this.data = data;
    this.height = height;
    this.width = width;
  }

  public strayColourOf(colour: string): string | null {
    for (let alpha = ImagePixels.BYTES_PER_PIXEL - 1; alpha < this.data.length; alpha += ImagePixels.BYTES_PER_PIXEL) {
      if (this.data[alpha] === 0)
        continue;

      const found = Resources.hash + [...this.data.subarray(alpha - ImagePixels.BYTES_PER_PIXEL + 1, alpha)]
        .map(t => t.toString(ImagePixels.HEX_RADIX).padStart(ImagePixels.HEX_DIGITS, Resources.zero)).join(String.empty);
      if (found !== colour)
        return found;
    }

    return null;
  }
}
