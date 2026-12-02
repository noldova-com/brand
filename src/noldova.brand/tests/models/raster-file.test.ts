/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, IconContainers, RasterFile, RasterFormat, RasterImage, RenderedImage } from "@noldova/brand";

@TestClass
export class RasterFileTests {
  private static readonly PNG_16: Uint8Array = new Uint8Array([16, 16]);
  private static readonly PNG_32: Uint8Array = new Uint8Array([32, 32, 32]);

  @TestMethod
  public keepsItsPathFormatAndImages(): void {
    const images = [RasterFileTests.image(16)];
    const file = new RasterFile("icons/a.ico", RasterFormat.Ico, images);

    Assert.areEqual("icons/a.ico", file.path);
    Assert.areEqual(RasterFormat.Ico, file.format);
    Assert.areEqual(images, file.images);
  }

  @TestMethod
  public writesAPngAsItsOneRenderedImage(): void {
    const file = new RasterFile("icons/a-16.png", RasterFormat.Png, [RasterFileTests.image(16)]);

    Assert.areEqual(RasterFileTests.PNG_16, file.write([new RenderedImage(16, RasterFileTests.PNG_16)]));
  }

  @TestMethod
  public writesAnIcoAndAnIcnsAsTheirContainersHoldTheRenderedImages(): void {
    const rendered = [new RenderedImage(16, RasterFileTests.PNG_16), new RenderedImage(32, RasterFileTests.PNG_32)];
    const images = [RasterFileTests.image(16), RasterFileTests.image(32)];
    const containers = new IconContainers();

    Assert.areEqual(JSON.stringify([...containers.ico(rendered)]), JSON.stringify([...new RasterFile("a.ico", RasterFormat.Ico, images).write(rendered)]));
    Assert.areEqual(JSON.stringify([...containers.icns(rendered)]), JSON.stringify([...new RasterFile("a.icns", RasterFormat.Icns, images).write(rendered)]));
  }

  @TestMethod
  public refusesRenderedImagesOfOtherSizes(): void {
    const file = new RasterFile("icons/a.ico", RasterFormat.Ico, [RasterFileTests.image(16), RasterFileTests.image(32)]);

    Assert.areEqual(
      "icons/a.ico is built from images of 16, 32 pixels, but was given 16.",
      Assert.throws(() => file.write([new RenderedImage(16, RasterFileTests.PNG_16)]), BrandException).message);
  }

  @TestMethod
  public refusesAPngOfMoreThanOneImage(): void {
    const file = new RasterFile("icons/a.png", RasterFormat.Png, [RasterFileTests.image(16), RasterFileTests.image(32)]);
    const rendered = [new RenderedImage(16, RasterFileTests.PNG_16), new RenderedImage(32, RasterFileTests.PNG_32)];

    Assert.areEqual("icons/a.png is one PNG image, but was given 2.", Assert.throws(() => file.write(rendered), BrandException).message);
  }

  private static image(size: number): RasterImage {
    return new RasterImage(size, (source: string) => source);
  }
}
