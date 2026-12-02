/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { RasterImage } from "@noldova/brand";

@TestClass
export class RasterImageTests {
  @TestMethod
  public keepsItsSizeAndBuildsItsSvgWithItsBuilder(): void {
    const image = new RasterImage(32, (source: string) => `${source}!`);

    Assert.areEqual(32, image.size);
    Assert.areEqual("<svg/>!", image.build("<svg/>"));
  }
}
