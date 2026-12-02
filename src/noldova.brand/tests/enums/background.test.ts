/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Background } from "@noldova/brand";

@TestClass
export class BackgroundTests {
  @TestMethod
  public namesTheDarkAndTheLightBackground(): void {
    Assert.areEqual(JSON.stringify(["dark", "light"]), JSON.stringify(Object.values(Background)));
  }
}
