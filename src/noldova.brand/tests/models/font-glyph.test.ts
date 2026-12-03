/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { FontGlyph, Glyph } from "@noldova/brand";

@TestClass
export class FontGlyphTests {
  @TestMethod
  public keepsItsCharacterAdvanceAndGlyph(): void {
    const glyph = new Glyph([]);
    const space = new FontGlyph(" ", 248, glyph);

    Assert.areEqual(" ", space.character);
    Assert.areEqual(248, space.advance);
    Assert.areEqual(glyph, space.glyph);
  }
}
