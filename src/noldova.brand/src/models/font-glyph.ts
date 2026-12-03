/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Glyph } from "./glyph.js";

export class FontGlyph {
  public readonly character: string;
  public readonly advance: number;
  public readonly glyph: Glyph;

  public constructor(character: string, advance: number, glyph: Glyph) {
    this.character = character;
    this.advance = advance;
    this.glyph = glyph;
  }
}
