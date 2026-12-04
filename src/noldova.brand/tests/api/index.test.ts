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
  public exportsTheColoursTheIconsTheLogosTheirBuildersTheTypefaceAndItsFontFileWriters(): void {
    Assert.areEqual(
      JSON.stringify(["App", "AppGroup", "AppIcons", "AssetSource", "Background", "BrandAssets", "BrandException", "BuiltFile", "CurveSegment", "DockIcon", "FontFileGlyph", "FontGlyph", "Glyph", "GlyphBounds", "GlyphBuilder", "GlyphRounder", "GposWriter", "GroupColours", "IcnsFile", "IcoFile", "IconBuilder", "IconContainers", "ImagePixels", "KerningPair", "LineSegment", "Logo", "LogoBuilder", "Logos", "NoldovaIcon", "NoldovaSansRounded", "NoldovaSansRoundedFiles", "PngFile", "Point", "RasterFile", "RasterFormat", "RasterImage", "RenderedImage", "Segment", "SfntFile", "SfntTable", "SplitSegment", "TrayBuilder", "TrayState", "TrayStyle", "Woff2Writer", "WordmarkLayout", "WordmarkLetter", "WordmarkSetter", "Wordmarks"]),
      JSON.stringify(Object.keys(api).sort()));
  }
}
