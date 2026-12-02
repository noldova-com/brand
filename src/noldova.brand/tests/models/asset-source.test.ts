/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { AssetSource, BuiltFile } from "@noldova/brand";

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
}
