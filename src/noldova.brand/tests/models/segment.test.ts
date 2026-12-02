/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Point, Segment, SegmentKind } from "@noldova/brand";

@TestClass
export class SegmentTests {
  @TestMethod
  public makesALineWhoseControlPointsAreItsEnds(): void {
    const line = Segment.line(new Point(0, 0), new Point(3, 4));

    Assert.areEqual(SegmentKind.Line, line.kind);
    Assert.areEqual("0 0 | 0 0 | 3 4 | 3 4", SegmentTests.points(line));
    Assert.areEqual(5, line.length);
  }

  @TestMethod
  public measuresACurveIn64Steps(): void {
    const curve = Segment.curve(new Point(0, 0), new Point(1, 0), new Point(2, 0), new Point(3, 0));

    Assert.areEqual(SegmentKind.Curve, curve.kind);
    Assert.areEqual("3.000000", curve.length.toFixed(6));
  }

  @TestMethod
  public givesThePointAtAShareOfItsParameter(): void {
    Assert.areEqual("2.5 0", SegmentTests.text(Segment.line(new Point(0, 0), new Point(10, 0)).at(0.25)));
    Assert.areEqual("5 7.5", SegmentTests.text(Segment.curve(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0)).at(0.5)));
  }

  @TestMethod
  public splitsALineIntoTwoLines(): void {
    const [first, rest] = Segment.line(new Point(0, 0), new Point(10, 0)).split(0.3);

    Assert.areEqual("line 0 0 | 0 0 | 3 0 | 3 0", `${first.kind} ${SegmentTests.points(first)}`);
    Assert.areEqual("line 3 0 | 3 0 | 10 0 | 10 0", `${rest.kind} ${SegmentTests.points(rest)}`);
  }

  @TestMethod
  public splitsACurveIntoTwoCurvesThatDrawItsPath(): void {
    const [first, rest] = Segment.curve(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0)).split(0.5);

    Assert.areEqual("curve 0 0 | 0 5 | 2.5 7.5 | 5 7.5", `${first.kind} ${SegmentTests.points(first)}`);
    Assert.areEqual("curve 5 7.5 | 7.5 7.5 | 10 5 | 10 0", `${rest.kind} ${SegmentTests.points(rest)}`);
  }

  @TestMethod
  public givesTheShareAtADistanceFromEitherEndOfALine(): void {
    const line = Segment.line(new Point(0, 0), new Point(10, 0));

    Assert.areEqual(0.2, line.shareAt(2, false));
    Assert.areEqual(0.8, line.shareAt(2, true));
  }

  @TestMethod
  public givesTheFirstOf200StepsThatReachesADistanceAlongACurve(): void {
    const curve = Segment.curve(new Point(0, 0), new Point(1, 0), new Point(2, 0), new Point(3, 0));

    Assert.areEqual(0.505, curve.shareAt(1.501, false));
    Assert.areEqual(0.495, curve.shareAt(1.501, true));
  }

  @TestMethod
  public givesTheFarEndForADistanceLongerThanACurve(): void {
    const curve = Segment.curve(new Point(0, 0), new Point(1, 0), new Point(2, 0), new Point(3, 0));

    Assert.areEqual(1, curve.shareAt(5, false));
    Assert.areEqual(0, curve.shareAt(5, true));
  }

  @TestMethod
  public pointsALineFromItsStartToItsEndAtBothEnds(): void {
    const line = Segment.line(new Point(0, 0), new Point(3, 4));

    Assert.areEqual("0.6 0.8", SegmentTests.text(line.startDirection));
    Assert.areEqual("0.6 0.8", SegmentTests.text(line.endDirection));
  }

  @TestMethod
  public pointsACurveAlongItsNearestControlPointThatIsNotItsEnd(): void {
    const curve = Segment.curve(new Point(0, 0), new Point(0, 0), new Point(10, 0), new Point(10, 10));

    Assert.areEqual("1 0", SegmentTests.text(curve.startDirection));
    Assert.areEqual("0 1", SegmentTests.text(curve.endDirection));
  }

  @TestMethod
  public pointsACurveWhoseControlPointsSitOnOneEndAlongItsChord(): void {
    const fromStart = Segment.curve(new Point(0, 0), new Point(0, 0), new Point(0, 0), new Point(3, 4));
    const fromEnd = Segment.curve(new Point(0, 0), new Point(3, 4), new Point(3, 4), new Point(3, 4));

    Assert.areEqual("0.6 0.8", SegmentTests.text(fromStart.startDirection));
    Assert.areEqual("0.6 0.8", SegmentTests.text(fromEnd.endDirection));
  }

  private static text(point: Point): string {
    return `${Number(point.x.toFixed(9))} ${Number(point.y.toFixed(9))}`;
  }

  private static points(segment: Segment): string {
    return [segment.start, segment.control1, segment.control2, segment.end].map(t => SegmentTests.text(t)).join(" | ");
  }
}
