/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Logo } from "@noldova/brand";

@TestClass
export class LogoTests {
  @TestMethod
  public namesTheFourWordmarksByTheirSourceFileNames(): void {
    Assert.areEqual(
      JSON.stringify(["noldova-wordmark", "teamrun-wordmark", "commitline-wordmark", "commander-wordmark"]),
      JSON.stringify(Object.values(Logo)));
  }
}
