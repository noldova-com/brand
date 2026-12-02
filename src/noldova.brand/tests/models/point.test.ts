/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Point } from "@noldova/brand";

@TestClass
export class PointTests {
  @TestMethod
  public addsSubtractsAndScalesAsAVector(): void {
    Assert.areEqual("4 6", PointTests.text(new Point(1, 2).plus(new Point(3, 4))));
    Assert.areEqual("3 4", PointTests.text(new Point(4, 6).minus(new Point(1, 2))));
    Assert.areEqual("-3 -4", PointTests.text(new Point(3, 4).times(-1)));
  }

  @TestMethod
  public givesItsLengthAndItsDirection(): void {
    Assert.areEqual(5, new Point(3, 4).length);
    Assert.areEqual("0.6 0.8", PointTests.text(new Point(3, 4).unit()));
  }

  @TestMethod
  public goesAShareOfTheWayTowardAnother(): void {
    Assert.areEqual("2 1", PointTests.text(new Point(0, 0).toward(new Point(8, 4), 0.25)));
  }

  @TestMethod
  public givesTheCrossProductPositiveForALeftTurnAndTheDotProduct(): void {
    Assert.areEqual(1, new Point(1, 0).cross(new Point(0, 1)));
    Assert.areEqual(-1, new Point(0, 1).cross(new Point(1, 0)));
    Assert.areEqual(25, new Point(3, 4).dot(new Point(3, 4)));
  }

  private static text(point: Point): string {
    return `${Number(point.x.toFixed(9))} ${Number(point.y.toFixed(9))}`;
  }
}
