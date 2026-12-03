/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { TrayState } from "@noldova/brand";

@TestClass
export class TrayStateTests {
  @TestMethod
  public namesTheFourStatesInDesktopsTrayFileNames(): void {
    Assert.areEqual(JSON.stringify(["idle", "unread", "running", "both"]), JSON.stringify(Object.values(TrayState)));
  }
}
