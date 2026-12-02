/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestData, TestMethod } from "@noldova/context.testing";
import { BrandException, IconContainers, RenderedImage } from "@noldova/brand";

@TestClass
export class IconContainersTests {
  private static readonly IMAGES: readonly RenderedImage[] = [new RenderedImage(16, new Uint8Array([16, 16])), new RenderedImage(32, new Uint8Array([32, 32, 32]))];

  @TestMethod
  public writesAnIcoHeaderAnEntryForEachImageAndTheirPngData(): void {
    Assert.areEqual(
      JSON.stringify([
        0, 0, 1, 0, 2, 0,
        16, 16, 0, 0, 1, 0, 32, 0, 2, 0, 0, 0, 38, 0, 0, 0,
        32, 32, 0, 0, 1, 0, 32, 0, 3, 0, 0, 0, 40, 0, 0, 0,
        16, 16, 32, 32, 32
      ]),
      JSON.stringify([...new IconContainers().ico(IconContainersTests.IMAGES)]));
  }

  @TestMethod
  public writesA256PixelIcoImageAsZeroWideAndTall(): void {
    const ico = new IconContainers().ico([new RenderedImage(256, new Uint8Array([1]))]);

    Assert.areEqual(JSON.stringify([0, 0]), JSON.stringify([ico[6], ico[7]]));
  }

  @TestMethod
  @TestData(0)
  @TestData(257)
  @TestData(1.5)
  public refusesAnIcoImageOfASizeItCannotHold(size: number): void {
    Assert.areEqual(
      `An ICO file holds images from 1 to 256 pixels wide, not ${size}.`,
      Assert.throws(() => new IconContainers().ico([new RenderedImage(size, new Uint8Array([1]))]), BrandException).message);
  }

  @TestMethod
  public writesAnIcnsHeaderAndAChunkForEachTypeAnImageFills(): void {
    const icp4 = [105, 99, 112, 52];
    const icp5 = [105, 99, 112, 53];
    const ic11 = [105, 99, 49, 49];

    Assert.areEqual(
      JSON.stringify([
        105, 99, 110, 115, 0, 0, 0, 40,
        ...icp4, 0, 0, 0, 10, 16, 16,
        ...icp5, 0, 0, 0, 11, 32, 32, 32,
        ...ic11, 0, 0, 0, 11, 32, 32, 32
      ]),
      JSON.stringify([...new IconContainers().icns(IconContainersTests.IMAGES)]));
  }

  @TestMethod
  public refusesAnIcnsImageOfASizeItHasNoTypeFor(): void {
    Assert.areEqual(
      "An ICNS file holds images of 16, 32, 64, 128, 256, 512, 1024 pixels, not 100.",
      Assert.throws(() => new IconContainers().icns([new RenderedImage(100, new Uint8Array([1]))]), BrandException).message);
  }
}
