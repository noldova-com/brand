/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import * as api from "@noldova/brand";

@TestClass
export class IndexTests {
  @TestMethod
  public exportsTheColoursTheIconsTheLogosTheirBuildersAndTheWordmarksTypeface(): void {
    Assert.areEqual(
      JSON.stringify(["App", "AppGroup", "AppIcons", "AssetSource", "Background", "BrandAssets", "BrandException", "BuiltFile", "CurveSegment", "Glyph", "GlyphRounder", "GroupColours", "IconBuilder", "LineSegment", "Logo", "LogoBuilder", "Logos", "NoldovaIcon", "NoldovaSansRounded", "Point", "Segment", "SplitSegment", "WordmarkLayout", "WordmarkLetter", "WordmarkSetter", "Wordmarks"]),
      JSON.stringify(Object.keys(api).sort()));
  }
}
