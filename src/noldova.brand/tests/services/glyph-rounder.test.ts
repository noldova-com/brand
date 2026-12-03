/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { CurveSegment, Glyph, GlyphRounder, LineSegment, Point } from "@noldova/brand";
import type { Segment } from "@noldova/brand";

@TestClass
export class GlyphRounderTests {
  @TestMethod
  public keepsTheRadiiItWasMadeWith(): void {
    const rounder = new GlyphRounder(75, 18);

    Assert.areEqual(75, rounder.outerRadius);
    Assert.areEqual(18, rounder.innerRadius);
  }

  @TestMethod
  public roundsEachOuterCornerOfACounterClockwiseSquareWithAQuarterCircle(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.polygon([[0, 0], [400, 0], [400, 400], [0, 400]]));
    const [contour = []] = rounded.contours;

    Assert.areEqual(8, contour.length);
    Assert.areEqual(
      JSON.stringify(["line 75 0 | 75 0 | 325 0 | 325 0", "curve 325 0 | 366.421 0 | 400 33.579 | 400 75"]),
      JSON.stringify(contour.slice(0, 2).map(t => GlyphRounderTests.text(t))));
    Assert.areEqual(JSON.stringify(["curve 0 75 | 0 33.579 | 33.579 0 | 75 0"]), JSON.stringify(contour.slice(7).map(t => GlyphRounderTests.text(t))));
  }

  @TestMethod
  public roundsAClockwiseSquareTheSameWay(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.polygon([[0, 0], [0, 400], [400, 400], [400, 0]]));

    Assert.areEqual(
      JSON.stringify(["line 0 75 | 0 75 | 0 325 | 0 325", "curve 0 325 | 0 366.421 | 33.579 400 | 75 400"]),
      JSON.stringify(rounded.contours.flat().slice(0, 2).map(t => GlyphRounderTests.text(t))));
  }

  @TestMethod
  public roundsAStemsSquareEndIntoAHalfCircle(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.polygon([[0, 0], [150, 0], [150, 700], [0, 700]]));

    Assert.areEqual(
      JSON.stringify(["curve 75 0 | 116.421 0 | 150 33.579 | 150 75", "line 150 75 | 150 75 | 150 625 | 150 625"]),
      JSON.stringify(rounded.contours.flat().slice(0, 2).map(t => GlyphRounderTests.text(t))));
  }

  @TestMethod
  public roundsAnInnerCornerWithTheInnerRadiusAndShortensACornerWhoseSideIsShort(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.polygon([[0, 0], [300, 0], [300, 100], [100, 100], [100, 300], [0, 300]]));

    Assert.isTrue(rounded.contours.flat().map(t => GlyphRounderTests.text(t)).includes("line 250 100 | 250 100 | 118 100 | 118 100"));
  }

  @TestMethod
  public turnsTheShortFootOfAVIntoOneRoundTipOnItsBaseline(): void {
    for (const corners of [[[-100, 300], [-20, 0], [20, 0], [100, 300]], [[100, 300], [20, 0], [-20, 0], [-100, 300]]]) {
      const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.polygon(corners));
      const lowest = Math.min(...rounded.contours.flat().flatMap(t => [0, 0.25, 0.5, 0.75, 1].map(share => t.at(share).y)));

      Assert.areEqual(6, rounded.contours.flat().length);
      Assert.areEqual("0.000000", Math.abs(lowest).toFixed(6));
    }
  }

  @TestMethod
  public roundsTheShortEndOfAStrokeThatTapersLittleWithinItsOwnCornersInsteadOfAFarTip(): void {
    for (const corners of [[[-10, 700], [0, 0], [60, 0], [70, 700]], [[70, 700], [60, 0], [0, 0], [-10, 700]]]) {
      const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.polygon(corners));
      const points = rounded.contours.flat().flatMap(t => [0, 0.25, 0.5, 0.75, 1].map(share => t.at(share)));

      Assert.areEqual("0.000000", Math.abs(Math.min(...points.map(t => t.y))).toFixed(6));
      Assert.isTrue(points.every(t => t.x >= -10 && t.x <= 70 && t.y <= 700));
    }
  }

  @TestMethod
  public roundsTheOnlyCornerOfACounterWithTheInnerRadiusAndKeepsTheRestOfTheCounter(): void {
    const corner = new Point(400, 400);
    const counter = [
      new LineSegment(corner, new Point(400, 300)),
      new CurveSegment(new Point(400, 300), new Point(400, 200), new Point(200, 200), new Point(200, 300)),
      new CurveSegment(new Point(200, 300), new Point(200, 400), new Point(250, 400), new Point(300, 400)),
      new LineSegment(new Point(300, 400), corner)
    ];
    const glyph = new Glyph([GlyphRounderTests.polygon([[0, 0], [600, 0], [600, 600], [0, 600]]).contours.flat(), counter]);

    const [, rounded = []] = new GlyphRounder(75, 18).round(glyph).contours;
    const points = rounded.flatMap(t => [0, 0.25, 0.5, 0.75, 1].map(share => t.at(share)));

    Assert.areEqual(5, rounded.length);
    Assert.isTrue(Math.abs(Glyph.areaOf(rounded)) > 0.99 * Math.abs(Glyph.areaOf(counter)), `${Glyph.areaOf(rounded)}`);
    Assert.isTrue(points.every(t => t.x >= 200 && t.x <= 400 && t.y >= 220 && t.y <= 400), points.map(t => `${t.x},${t.y}`).join(" "));
    Assert.isTrue(points.some(t => Math.abs(t.x - 382) < 0.5 && Math.abs(t.y - 400) < 0.5) || points.some(t => Math.abs(t.x - 400) < 0.5 && Math.abs(t.y - 382) < 0.5));
  }

  @TestMethod
  public makesASmallCornerCurveBetweenTwoLinesASharpCornerBeforeRoundingIt(): void {
    const rounder = new GlyphRounder(75, 18);
    const softened = new Glyph([[
      new LineSegment(new Point(0, 0), new Point(390, 0)),
      new CurveSegment(new Point(390, 0), new Point(395, 0), new Point(400, 5), new Point(400, 10)),
      new LineSegment(new Point(400, 10), new Point(400, 400)),
      new LineSegment(new Point(400, 400), new Point(0, 400)),
      new LineSegment(new Point(0, 400), new Point(0, 0))
    ]]);

    Assert.areEqual(
      JSON.stringify(rounder.round(GlyphRounderTests.polygon([[0, 0], [400, 0], [400, 400], [0, 400]])).contours.flat().map(t => GlyphRounderTests.text(t))),
      JSON.stringify(rounder.round(softened).contours.flat().map(t => GlyphRounderTests.text(t))));
  }

  @TestMethod
  public keepsALongCurveAndTheSmoothJoinsAtItsEnds(): void {
    const bowl = new Glyph([[
      new LineSegment(new Point(0, 0), new Point(100, 0)),
      new CurveSegment(new Point(100, 0), new Point(200, 0), new Point(200, 200), new Point(100, 200)),
      new LineSegment(new Point(100, 200), new Point(0, 200)),
      new LineSegment(new Point(0, 200), new Point(0, 0))
    ]]);

    const rounded = new GlyphRounder(75, 18).round(bowl).contours.flat().map(t => GlyphRounderTests.text(t));

    Assert.isTrue(rounded.includes("curve 100 0 | 200 0 | 200 200 | 100 200"));
  }

  @TestMethod
  public leavesAndMeetsEachArcAlongTheCurvesItCuts(): void {
    const glyph = new Glyph([[
      new LineSegment(new Point(0, 0), new Point(400, 0)),
      new CurveSegment(new Point(400, 0), new Point(500, 100), new Point(500, 300), new Point(400, 400)),
      new LineSegment(new Point(400, 400), new Point(0, 400)),
      new LineSegment(new Point(0, 400), new Point(0, 0))]]);

    const rounded = new GlyphRounder(75, 18).round(glyph);

    Assert.areEqual(8, rounded.contours.flat().length);
    Assert.isTrue(GlyphRounderTests.largestJointTurn(rounded) < 1e-9, `${GlyphRounderTests.largestJointTurn(rounded)}`);
  }

  @TestMethod
  public keepsACountersTipSharp(): void {
    const notched = GlyphRounderTests.polygon([
      [0, 0], [400, 0], [400, 400], [300.9, 400], [202.62, 130], [200, 100], [197.38, 130], [99.1, 400], [0, 400]]);

    const rounded = new GlyphRounder(75, 18).round(notched).contours.flat();

    Assert.isTrue(rounded.some(t => t.end.x === 200 && t.end.y === 100));
    Assert.isTrue(rounded.some(t => t.start.x === 200 && t.start.y === 100));
  }

  @TestMethod
  public runsAnEdgeThatBowsLittleIntoACountersTipAsOneLine(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.notchWithCurve(new Point(221, 166), new Point(211, 133))).contours.flat();

    Assert.isTrue(rounded.some(t => t instanceof LineSegment && t.end.x === 200 && t.end.y === 100 && Math.abs(t.endDirection.cross(new Point(-100, -300).unit())) < 1e-9));
    Assert.isFalse(rounded.some(t => t instanceof CurveSegment && t.end.x === 200 && t.end.y === 100));
  }

  @TestMethod
  public meetsTwoTaperedEdgesIntoACountersTipWhereTheirStraightPartsCross(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.taperedNotch(true, true)).contours.flat();
    const crossing = new Point(200, 400 - 200 / 0.9);

    Assert.isTrue(rounded.some(t => t instanceof LineSegment && t.end.minus(crossing).length < 1e-9 && Math.abs(t.endDirection.cross(new Point(-90, -200).unit())) < 1e-9));
    Assert.isTrue(rounded.some(t => t instanceof LineSegment && t.start.minus(crossing).length < 1e-9 && Math.abs(t.startDirection.cross(new Point(-90, 200).unit())) < 1e-9));
    Assert.isFalse(rounded.some(t => t.end.minus(new Point(200, 150)).length < 1e-9));
  }

  @TestMethod
  public runsATaperedEdgeOutOfACountersTipAsOneLineFromTheTip(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.taperedNotch(false, true)).contours.flat();

    Assert.isTrue(rounded.some(t => t instanceof LineSegment && t.start.x === 200 && t.start.y === 150 && Math.abs(t.startDirection.cross(new Point(-100, 250).unit())) < 1e-9));
    Assert.isFalse(rounded.some(t => t instanceof CurveSegment && t.start.x === 200 && t.start.y === 150));
  }

  @TestMethod
  public keepsTheCurvedRunBetweenTwoCountersTipsWithNoCornerBetweenThemAndTheContourClosed(): void {
    const tips = [new Point(302, 100), new Point(200, 273)];
    const slit = new Glyph([[
      new LineSegment(new Point(0, 0), new Point(400, 0)),
      new LineSegment(new Point(400, 0), new Point(400, 400)),
      new LineSegment(new Point(400, 400), new Point(300, 400)),
      new LineSegment(new Point(300, 400), new Point(300, 180)),
      new CurveSegment(new Point(300, 180), new Point(300, 150), new Point(301, 120), new Point(302, 100)),
      new CurveSegment(new Point(302, 100), new Point(271, 160), new Point(238, 218), new Point(200, 273)),
      new LineSegment(new Point(200, 273), new Point(250, 282)),
      new LineSegment(new Point(250, 282), new Point(250, 400)),
      new LineSegment(new Point(250, 400), new Point(0, 400)),
      new LineSegment(new Point(0, 400), new Point(0, 0))]]);

    const rounded = new GlyphRounder(75, 18).round(slit).contours.flat();

    Assert.isTrue(rounded.every((segment, index) => segment.end.minus((rounded[(index + 1) % rounded.length] ?? segment).start).length < 1e-9));
    Assert.isTrue(rounded.some(t => t instanceof CurveSegment && t.start.minus(tips[0] ?? t.start).length < 1e-9 && t.end.minus(tips[1] ?? t.end).length < 1e-9));
  }

  @TestMethod
  public roundsAShapeInsideACounterByItsOwnDirectionAsTheRInsideTheRegisteredSign(): void {
    const ring = GlyphRounderTests.polygon([[0, 0], [600, 0], [600, 600], [0, 600]]).contours.flat();
    const counter = GlyphRounderTests.polygon([[100, 100], [100, 500], [500, 500], [500, 100]]).contours.flat();
    const shape = GlyphRounderTests.polygon([[200, 200], [200, 400], [400, 400], [400, 200]]).contours.flat();

    const [, , rounded = []] = new GlyphRounder(75, 18).round(new Glyph([ring, counter, shape])).contours;

    const nearest = Math.min(...rounded.flatMap(t => [0, 0.25, 0.5, 0.75, 1].map(share => t.at(share).minus(new Point(200, 200)).length)));
    Assert.isTrue(nearest > 30 && nearest < 32, `${nearest}`);
  }

  @TestMethod
  public keepsAShortEdgeThatBowsMuchForItsLengthIntoACountersTipCurved(): void {
    const tip = new Point(200, 280);
    const glyph = new Glyph([[
      ...GlyphRounderTests.polygon([[0, 0], [400, 0], [400, 400], [260, 400]]).contours.flat().slice(0, 3),
      new CurveSegment(new Point(260, 400), new Point(262, 350), new Point(230, 300), tip),
      new LineSegment(tip, new Point(140, 400)),
      new LineSegment(new Point(140, 400), new Point(0, 400)),
      new LineSegment(new Point(0, 400), new Point(0, 0))]]);

    const rounded = new GlyphRounder(75, 18).round(glyph).contours.flat();

    Assert.isTrue(rounded.some(t => t instanceof CurveSegment && t.end.minus(tip).length < 1e-9));
  }

  @TestMethod
  public keepsAnEdgeThatBowsMuchIntoACountersTipCurved(): void {
    const rounded = new GlyphRounder(75, 18).round(GlyphRounderTests.notchWithCurve(new Point(290, 190), new Point(240, 140))).contours.flat();

    Assert.isTrue(rounded.some(t => t instanceof CurveSegment && t.end.x === 200 && t.end.y === 100));
  }

  @TestMethod
  public cutsPastAShortSegmentSoAnInnerCornerGetsTheFullInnerRadius(): void {
    const stepped = GlyphRounderTests.polygon([[0, 0], [300, 0], [300, 100], [110, 100], [100, 103], [100, 300], [0, 300]]);

    const tightest = GlyphRounderTests.tightestInnerBend(new GlyphRounder(75, 18).round(stepped));

    Assert.isTrue(tightest > 17.5 && tightest < 18.5, `${tightest}`);
  }

  @TestMethod
  public roundsAnInnerCornerTooShortForTheFullRadiusAsFarAsHalfItsRuns(): void {
    const stepped = GlyphRounderTests.polygon([[0, 0], [300, 0], [300, 100], [110, 100], [100, 103], [100, 123], [0, 123]]);

    const tightest = GlyphRounderTests.tightestInnerBend(new GlyphRounder(75, 18).round(stepped));

    Assert.isTrue(tightest > 5 && tightest < 17.5, `${tightest}`);
  }

  private static notchWithCurve(control1: Point, control2: Point): Glyph {
    const points = [new Point(0, 0), new Point(400, 0), new Point(400, 400), new Point(300, 400), new Point(230, 200)];
    const lines = points.map((point, index) => new LineSegment(point, points[index + 1] ?? point)).slice(0, -1);
    const tip = new Point(200, 100);
    const rest = [tip, new Point(100, 400), new Point(0, 400), new Point(0, 0)];
    return new Glyph([[
      ...lines,
      new CurveSegment(new Point(230, 200), control1, control2, tip),
      ...rest.slice(0, -1).map((point, index) => new LineSegment(point, rest[index + 1] ?? point))]]);
  }

  private static taperedNotch(taperBefore: boolean, taperAfter: boolean): Glyph {
    const tip = new Point(200, 150);
    const before = taperBefore
      ? [new LineSegment(new Point(300, 400), new Point(277.5, 350)), new LineSegment(new Point(277.5, 350), new Point(255, 300)), new CurveSegment(new Point(255, 300), new Point(240, 260), new Point(215, 200), tip)]
      : [new LineSegment(new Point(300, 400), tip)];
    const after = taperAfter
      ? [new CurveSegment(tip, new Point(185, 200), new Point(160, 260), new Point(145, 300)), new LineSegment(new Point(145, 300), new Point(100, 400))]
      : [new LineSegment(tip, new Point(100, 400))];
    return new Glyph([[
      new LineSegment(new Point(0, 0), new Point(400, 0)),
      new LineSegment(new Point(400, 0), new Point(400, 400)),
      new LineSegment(new Point(400, 400), new Point(300, 400)),
      ...before,
      ...after,
      new LineSegment(new Point(100, 400), new Point(0, 400)),
      new LineSegment(new Point(0, 400), new Point(0, 0))]]);
  }

  private static polygon(corners: readonly (readonly number[])[]): Glyph {
    const points = corners.map(([x = 0, y = 0]) => new Point(x, y));
    return new Glyph([points.map((point, index) => new LineSegment(point, points[(index + 1) % points.length] ?? point))]);
  }

  private static largestJointTurn(glyph: Glyph): number {
    let largest = 0;
    for (const contour of glyph.contours) {
      const drawn = contour.filter(t => t.length > 1e-6);
      drawn.forEach((segment, index) => {
        const incoming = segment.endDirection;
        const outgoing = (drawn[(index + 1) % drawn.length] ?? segment).startDirection;
        largest = Math.max(largest, Math.abs(Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing))));
      });
    }

    return largest;
  }

  private static tightestInnerBend(glyph: Glyph): number {
    const area = glyph.contours.map(t => Glyph.areaOf(t)).reduce((largest, t) => Math.abs(t) > Math.abs(largest) ? t : largest, 0);
    let tightest = Number.POSITIVE_INFINITY;
    for (const contour of glyph.contours) {
      const points = contour.filter(t => t.length > 1e-6).flatMap(t => Array.from({ length: 32 }, (_, step) => t.at(step / 32)));
      points.forEach((point, index) => {
        const incoming = point.minus(points.at(index - 1) ?? point);
        const outgoing = (points[(index + 1) % points.length] ?? point).minus(point);
        const turn = Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing));
        if (incoming.length > 1e-9 && outgoing.length > 1e-9 && turn !== 0 && turn > 0 !== area > 0)
          tightest = Math.min(tightest, (incoming.length + outgoing.length) / 2 / Math.abs(turn));
      });
    }

    return tightest;
  }

  private static text(segment: Segment): string {
    const kind = segment instanceof CurveSegment ? "curve" : "line";
    const controls = segment instanceof CurveSegment ? [segment.control1, segment.control2] : [segment.start, segment.end];
    return `${kind} ${[segment.start, ...controls, segment.end].map(t => `${Number(t.x.toFixed(3))} ${Number(t.y.toFixed(3))}`).join(" | ")}`;
  }
}
