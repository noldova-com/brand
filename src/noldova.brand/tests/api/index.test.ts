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
      JSON.stringify(["App", "AppGroup", "AppIcons", "AssetSource", "Background", "BrandAssets", "BrandException", "BuiltFile", "Glyph", "GlyphRounder", "GroupColours", "IconBuilder", "Logo", "LogoBuilder", "Logos", "NoldovaIcon", "NoldovaSansRounded", "Point", "Segment", "SegmentKind", "WordmarkLayout", "WordmarkSetter", "Wordmarks"]),
      JSON.stringify(Object.keys(api).sort()));
  }
}
