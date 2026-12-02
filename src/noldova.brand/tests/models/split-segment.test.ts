/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { LineSegment, Point, SplitSegment } from "@noldova/brand";

@TestClass
export class SplitSegmentTests {
  @TestMethod
  public holdsThePartsBeforeAndAfterThePoint(): void {
    const middle = new Point(5, 0);
    const before = new LineSegment(new Point(0, 0), middle);
    const after = new LineSegment(middle, new Point(10, 0));

    const split = new SplitSegment(before, after);

    Assert.areEqual(before, split.before);
    Assert.areEqual(after, split.after);
  }
}
