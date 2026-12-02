/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, PngFile, RasterFormat, RasterImage, RenderedImage } from "@noldova/brand";

@TestClass
export class PngFileTests {
  private static readonly PNG_16: Uint8Array = new Uint8Array([16, 16]);

  @TestMethod
  public isAPng(): void {
    Assert.areEqual(RasterFormat.Png, new PngFile("icons/a-16.png", [PngFileTests.image(16)]).format);
  }

  @TestMethod
  public writesItsOneRenderedImage(): void {
    const file = new PngFile("icons/a-16.png", [PngFileTests.image(16)]);

    Assert.areEqual(PngFileTests.PNG_16, file.write([new RenderedImage(16, PngFileTests.PNG_16)]));
  }

  @TestMethod
  public refusesMoreThanOneImage(): void {
    const file = new PngFile("icons/a.png", [PngFileTests.image(16), PngFileTests.image(32)]);
    const rendered = [new RenderedImage(16, PngFileTests.PNG_16), new RenderedImage(32, new Uint8Array([32]))];

    Assert.areEqual("icons/a.png is one PNG image, but was given 2.", Assert.throws(() => file.write(rendered), BrandException).message);
  }

  @TestMethod
  public refusesNoImage(): void {
    Assert.areEqual("icons/a.png is one PNG image, but was given 0.", Assert.throws(() => new PngFile("icons/a.png", []).write([]), BrandException).message);
  }

  private static image(size: number): RasterImage {
    return new RasterImage(size, (source: string) => source);
  }
}
