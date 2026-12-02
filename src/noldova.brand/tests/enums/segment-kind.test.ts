/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { SegmentKind } from "@noldova/brand";

@TestClass
export class SegmentKindTests {
  @TestMethod
  public namesALineAndACurveAsTheFontSourceDoes(): void {
    Assert.areEqual(JSON.stringify(["line", "curve"]), JSON.stringify(Object.values(SegmentKind)));
  }
}
