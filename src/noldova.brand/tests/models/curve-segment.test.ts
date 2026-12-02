/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { CurveSegment, Point } from "@noldova/brand";
import type { Segment } from "@noldova/brand";

@TestClass
export class CurveSegmentTests {
  @TestMethod
  public measuresItsLengthIn64Steps(): void {
    const curve = new CurveSegment(new Point(0, 0), new Point(1, 0), new Point(2, 0), new Point(3, 0));

    Assert.areEqual("0 0 | 1 0 | 2 0 | 3 0", CurveSegmentTests.points(curve));
    Assert.areEqual("3.000000", curve.length.toFixed(6));
  }

  @TestMethod
  public givesThePointAtAShareOfItsParameter(): void {
    Assert.areEqual("5 7.5", CurveSegmentTests.text(new CurveSegment(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0)).at(0.5)));
  }

  @TestMethod
  public splitsIntoTwoCurvesThatDrawItsPath(): void {
    const split = new CurveSegment(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0)).split(0.5);

    Assert.areEqual("0 0 | 0 5 | 2.5 7.5 | 5 7.5", CurveSegmentTests.points(split.before));
    Assert.areEqual("5 7.5 | 7.5 7.5 | 10 5 | 10 0", CurveSegmentTests.points(split.after));
  }

  @TestMethod
  public givesTheFirstOf200StepsThatReachesADistance(): void {
    const curve = new CurveSegment(new Point(0, 0), new Point(1, 0), new Point(2, 0), new Point(3, 0));

    Assert.areEqual(0.505, curve.shareAt(1.501, false));
    Assert.areEqual(0.495, curve.shareAt(1.501, true));
  }

  @TestMethod
  public givesTheFarEndForADistanceLongerThanItself(): void {
    const curve = new CurveSegment(new Point(0, 0), new Point(1, 0), new Point(2, 0), new Point(3, 0));

    Assert.areEqual(1, curve.shareAt(5, false));
    Assert.areEqual(0, curve.shareAt(5, true));
  }

  @TestMethod
  public pointsAlongItsNearestControlPointThatIsNotItsEnd(): void {
    const curve = new CurveSegment(new Point(0, 0), new Point(0, 0), new Point(10, 0), new Point(10, 10));

    Assert.areEqual("1 0", CurveSegmentTests.text(curve.startDirection));
    Assert.areEqual("0 1", CurveSegmentTests.text(curve.endDirection));
  }

  @TestMethod
  public pointsAlongItsChordWhenItsControlPointsSitOnOneEnd(): void {
    const fromStart = new CurveSegment(new Point(0, 0), new Point(0, 0), new Point(0, 0), new Point(3, 4));
    const fromEnd = new CurveSegment(new Point(0, 0), new Point(3, 4), new Point(3, 4), new Point(3, 4));

    Assert.areEqual("0.6 0.8", CurveSegmentTests.text(fromStart.startDirection));
    Assert.areEqual("0.6 0.8", CurveSegmentTests.text(fromEnd.endDirection));
  }

  @TestMethod
  public pointsAlongItsDerivativeAtAShare(): void {
    const arch = new CurveSegment(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0));

    Assert.areEqual("0 1", CurveSegmentTests.text(arch.directionAt(0)));
    Assert.areEqual("1 0", CurveSegmentTests.text(arch.directionAt(0.5)));
    Assert.areEqual("0 -1", CurveSegmentTests.text(arch.directionAt(1)));
  }

  @TestMethod
  public pointsAlongItsNearerEndWhereItsDerivativeVanishes(): void {
    const curve = new CurveSegment(new Point(0, 0), new Point(0, 0), new Point(10, 10), new Point(10, 10));

    Assert.areEqual(CurveSegmentTests.text(curve.startDirection), CurveSegmentTests.text(curve.directionAt(0)));
    Assert.areEqual(CurveSegmentTests.text(curve.endDirection), CurveSegmentTests.text(curve.directionAt(1)));
  }

  @TestMethod
  public turnsOverRunningBackward(): void {
    const turned = new CurveSegment(new Point(0, 0), new Point(0, 10), new Point(10, 20), new Point(20, 20)).turnedOver(100);

    Assert.areEqual("20 80 | 10 80 | 0 90 | 0 100", CurveSegmentTests.points(turned));
  }

  @TestMethod
  public drawsItselfAsACurveThroughItsControlPointsToItsEnd(): void {
    const curve = new CurveSegment(new Point(0, 0), new Point(1, 2), new Point(3, 4), new Point(5, 6));

    Assert.areEqual("C1 2 3 4 5 6", curve.pathCommand(t => `${t.x} ${t.y}`));
  }

  private static text(point: Point): string {
    return `${Number(point.x.toFixed(9))} ${Number(point.y.toFixed(9))}`;
  }

  private static points(segment: Segment): string {
    const controls = segment instanceof CurveSegment ? [segment.control1, segment.control2] : [];
    return [segment.start, ...controls, segment.end].map(t => CurveSegmentTests.text(t)).join(" | ");
  }
}
