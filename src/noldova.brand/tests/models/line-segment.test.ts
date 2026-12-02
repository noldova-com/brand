/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { LineSegment, Point } from "@noldova/brand";
import type { Segment } from "@noldova/brand";

@TestClass
export class LineSegmentTests {
  @TestMethod
  public measuresItsExactLength(): void {
    const line = new LineSegment(new Point(0, 0), new Point(3, 4));

    Assert.areEqual("0 0 | 3 4", LineSegmentTests.points(line));
    Assert.areEqual(5, line.length);
  }

  @TestMethod
  public givesThePointAtAShareOfItsParameter(): void {
    Assert.areEqual("2.5 0", LineSegmentTests.text(new LineSegment(new Point(0, 0), new Point(10, 0)).at(0.25)));
  }

  @TestMethod
  public splitsIntoTwoLines(): void {
    const split = new LineSegment(new Point(0, 0), new Point(10, 0)).split(0.3);

    Assert.isTrue(split.before instanceof LineSegment);
    Assert.isTrue(split.after instanceof LineSegment);
    Assert.areEqual("0 0 | 3 0", LineSegmentTests.points(split.before));
    Assert.areEqual("3 0 | 10 0", LineSegmentTests.points(split.after));
  }

  @TestMethod
  public givesTheShareAtADistanceFromEitherEnd(): void {
    const line = new LineSegment(new Point(0, 0), new Point(10, 0));

    Assert.areEqual(0.2, line.shareAt(2, false));
    Assert.areEqual(0.8, line.shareAt(2, true));
  }

  @TestMethod
  public pointsFromItsStartToItsEndAtBothEnds(): void {
    const line = new LineSegment(new Point(0, 0), new Point(3, 4));

    Assert.areEqual("0.6 0.8", LineSegmentTests.text(line.startDirection));
    Assert.areEqual("0.6 0.8", LineSegmentTests.text(line.endDirection));
  }

  @TestMethod
  public pointsTheSameWayAtEveryShare(): void {
    const line = new LineSegment(new Point(0, 0), new Point(3, 4));

    Assert.areEqual("0.6 0.8", LineSegmentTests.text(line.directionAt(0)));
    Assert.areEqual("0.6 0.8", LineSegmentTests.text(line.directionAt(0.7)));
  }

  @TestMethod
  public turnsOverRunningBackward(): void {
    const turned = new LineSegment(new Point(0, 0), new Point(10, 100)).turnedOver(728);

    Assert.isTrue(turned instanceof LineSegment);
    Assert.areEqual("10 628 | 0 728", LineSegmentTests.points(turned));
  }

  @TestMethod
  public drawsItselfAsALineToItsEnd(): void {
    const line = new LineSegment(new Point(0, 0), new Point(10, 5));

    Assert.areEqual("L10 5", line.pathCommand(t => `${t.x} ${t.y}`));
  }

  private static text(point: Point): string {
    return `${Number(point.x.toFixed(9))} ${Number(point.y.toFixed(9))}`;
  }

  private static points(segment: Segment): string {
    return [segment.start, segment.end].map(t => LineSegmentTests.text(t)).join(" | ");
  }
}
