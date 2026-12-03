/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, IcoFile, ImagePixels, PngFile, RasterImage, RenderedImage } from "@noldova/brand";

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

  @TestMethod
  public acceptsAnImageRenderedAtItsSizeInAnyColourWhenItNamesNone(): void {
    const image = new RasterImage(1, (source: string) => source);

    new PngFile("icons/a.png", [image]).check(image, new ImagePixels(1, 1, new Uint8Array([10, 20, 30, 255])));
  }

  @TestMethod
  public refusesAnImageRenderedAtAnotherSize(): void {
    const image = new RasterImage(2, (source: string) => source);
    const file = new PngFile("icons/a.png", [image]);

    Assert.areEqual(
      "icons/a.png's 2 pixel image rendered at 2 by 1 pixels.",
      Assert.throws(() => file.check(image, new ImagePixels(2, 1, new Uint8Array(8))), BrandException).message);
    Assert.areEqual(
      "icons/a.png's 2 pixel image rendered at 1 by 2 pixels.",
      Assert.throws(() => file.check(image, new ImagePixels(1, 2, new Uint8Array(8))), BrandException).message);
  }

  @TestMethod
  public acceptsATemplateImageDrawnInItsColourAloneWithAlpha(): void {
    const image = new RasterImage(1, (source: string) => source, "#000000");

    new PngFile("icons/aTemplate.png", [image]).check(image, new ImagePixels(1, 1, new Uint8Array([0, 0, 0, 128])));
  }

  @TestMethod
  public refusesATemplateImageWithAPixelOfAnotherColour(): void {
    const image = new RasterImage(1, (source: string) => source, "#000000");
    const file = new PngFile("icons/aTemplate.png", [image]);

    Assert.areEqual(
      "icons/aTemplate.png's 1 pixel image is a macOS template image, drawn in #000000 alone with alpha, but has a pixel of #ff0000.",
      Assert.throws(() => file.check(image, new ImagePixels(1, 1, new Uint8Array([255, 0, 0, 1]))), BrandException).message);
  }
}
