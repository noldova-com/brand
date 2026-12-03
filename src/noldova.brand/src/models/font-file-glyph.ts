/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Glyph } from "./glyph.js";

export class FontFileGlyph {
  public readonly name: string;
  public readonly codePoints: readonly number[];
  public readonly advance: number;
  public readonly glyph: Glyph;

  public constructor(name: string, codePoints: readonly number[], advance: number, glyph: Glyph) {
    this.name = name;
    this.codePoints = codePoints;
    this.advance = advance;
    this.glyph = glyph;
  }
}
