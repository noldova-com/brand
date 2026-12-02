/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, IcoFile, RasterImage, RenderedImage } from "@noldova/brand";

@TestClass
export class RasterFileTests {
  @TestMethod
  public keepsItsPathAndImages(): void {
    const images = [new RasterImage(16, (source: string) => source)];
    const file = new IcoFile("icons/a.ico", images);

    Assert.areEqual("icons/a.ico", file.path);
    Assert.areEqual(images, file.images);
  }

  @TestMethod
  public refusesRenderedImagesOfOtherSizes(): void {
    const file = new IcoFile("icons/a.ico", [new RasterImage(16, (source: string) => source), new RasterImage(32, (source: string) => source)]);

    Assert.areEqual(
      "icons/a.ico is built from images of 16, 32 pixels, but was given 16.",
      Assert.throws(() => file.write([new RenderedImage(16, new Uint8Array([16]))]), BrandException).message);
  }
}
