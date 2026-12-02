/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { RenderedImage } from "@noldova/brand";

@TestClass
export class RenderedImageTests {
  @TestMethod
  public keepsItsSizeAndPng(): void {
    const png = new Uint8Array([1, 2, 3]);
    const image = new RenderedImage(16, png);

    Assert.areEqual(16, image.size);
    Assert.areEqual(png, image.png);
  }
}
