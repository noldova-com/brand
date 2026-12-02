/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { App } from "@noldova/brand";

@TestClass
export class AppTests {
  @TestMethod
  public namesTheFivePublicAppsByTheirIconFileNames(): void {
    Assert.areEqual(JSON.stringify(["teamrun", "commitline", "desktop", "terminal", "commander", "browser"]), JSON.stringify(Object.values(App)));
  }
}
