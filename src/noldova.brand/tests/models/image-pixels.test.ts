/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { ImagePixels } from "@noldova/brand";

@TestClass
export class ImagePixelsTests {
  @TestMethod
  public keepsItsSizeAndData(): void {
    const data = new Uint8Array(4);
    const pixels = new ImagePixels(1, 1, data);

    Assert.areEqual("1x1", `${pixels.width}x${pixels.height}`);
    Assert.areEqual(data, pixels.data);
  }

  @TestMethod
  public findsNoStrayColourWhenEveryVisiblePixelIsTheColour(): void {
    const pixels = new ImagePixels(3, 1, new Uint8Array([0, 0, 0, 255, 0, 0, 0, 1, 255, 0, 0, 0]));

    Assert.isNull(pixels.strayColourOf("#000000"));
  }

  @TestMethod
  public namesTheFirstVisiblePixelOfAnotherColour(): void {
    const pixels = new ImagePixels(3, 1, new Uint8Array([255, 255, 255, 0, 0, 0, 0, 255, 10, 2, 255, 128]));

    Assert.areEqual("#0a02ff", pixels.strayColourOf("#000000"));
  }
}
