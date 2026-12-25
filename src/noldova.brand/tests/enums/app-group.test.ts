/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { AppGroup } from "@noldova/brand";

@TestClass
export class AppGroupTests {
  @TestMethod
  public namesTheEightGroups(): void {
    Assert.areEqual(
      JSON.stringify(["agents", "developer-tools", "office", "communication", "creative", "business", "platform", "web"]),
      JSON.stringify(Object.values(AppGroup)));
  }
}
