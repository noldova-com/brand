/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Glyph } from "@noldova/brand";

export class GlyphExtent {
  private static readonly STEPS: number = 16;
  public readonly bottom: number;
  public readonly left: number;
  public readonly right: number;
  public readonly top: number;

  public constructor(glyph: Glyph) {
    const points = glyph.contours.flat().flatMap(t => Array.from({ length: GlyphExtent.STEPS + 1 }, (_, step) => t.at(step / GlyphExtent.STEPS)));
    this.left = Math.min(...points.map(t => t.x));
    this.right = Math.max(...points.map(t => t.x));
    this.top = Math.max(...points.map(t => t.y));
    this.bottom = Math.min(...points.map(t => t.y));
  }
}
