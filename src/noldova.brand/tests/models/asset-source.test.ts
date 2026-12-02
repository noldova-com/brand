/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { AssetSource, BuiltFile, RasterFile, RasterFormat, RasterImage } from "@noldova/brand";

@TestClass
export class AssetSourceTests {
  @TestMethod
  public keepsItsFolderPathAndBuiltFiles(): void {
    const builtFile = new BuiltFile("logos/a-on-dark.svg", (source: string) => source);
    const asset = new AssetSource("logos", "logos/a.svg", [builtFile]);

    Assert.areEqual("logos", asset.folder);
    Assert.areEqual("logos/a.svg", asset.path);
    Assert.areEqual(1, asset.builtFiles.length);
    Assert.areEqual(builtFile, asset.builtFiles[0]);
  }

  @TestMethod
  public keepsItsRasterFilesOrNoneWhenLeftOut(): void {
    const rasterFile = new RasterFile("icons/a-16.png", RasterFormat.Png, [new RasterImage(16, (source: string) => source)]);

    Assert.areEqual(0, new AssetSource("icons", "icons/a.svg", []).rasterFiles.length);
    Assert.areEqual(rasterFile, new AssetSource("icons", "icons/a.svg", [], [rasterFile]).rasterFiles[0]);
  }
}
