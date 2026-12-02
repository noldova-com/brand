/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { RasterFormat } from "@noldova/brand";

@TestClass
export class RasterFormatTests {
  @TestMethod
  public namesThePngIcoAndIcnsFormats(): void {
    Assert.areEqual(JSON.stringify(["png", "ico", "icns"]), JSON.stringify(Object.values(RasterFormat)));
  }
}
