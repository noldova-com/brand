/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readFile } from "node:fs/promises";

import { Assert, TestClass, TestData, TestMethod } from "@noldova/context.testing";
import { BrandException, CurveSegment, Glyph, LineSegment, NoldovaSansRounded } from "@noldova/brand";
import type { Segment } from "@noldova/brand";

@TestClass
export class NoldovaSansRoundedTests {
  @TestMethod
  public async roundsEveryInnerCornerOfEachLetterWithTheFullInnerRadiusButKeepsEachCountersTipSharp(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const tips = new Map([["A", 1], ["M", 3], ["N", 2], ["R", 1], ["V", 1]]);

    for (const letter of font.letters) {
      Assert.isTrue(NoldovaSansRoundedTests.tightestInnerBend(font.glyphOf(letter)) > 17.5, letter);
      Assert.areEqual(tips.get(letter) ?? 0, NoldovaSansRoundedTests.sharpInnerTips(font.glyphOf(letter)).length, letter);
    }
  }

  @TestMethod
  public async runsEachStraightEdgeIntoACountersTipAsOneLineButTheRsBowl(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const lines = new Map([["A", 2], ["M", 6], ["N", 4], ["R", 1], ["V", 2]]);

    for (const letter of font.letters) {
      const edges = NoldovaSansRoundedTests.sharpInnerTips(font.glyphOf(letter)).flat();
      Assert.areEqual(lines.get(letter) ?? 0, edges.filter(t => t instanceof LineSegment).length, letter);
    }
  }

  @TestMethod
  public async keepsEachStemEdgeIntoACountersTipExactlyVertical(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const stems = new Map([["M", 2], ["N", 2]]);
    const steep = Math.tan(10 * Math.PI / 180);

    for (const letter of font.letters) {
      const upright = NoldovaSansRoundedTests.sharpInnerTips(font.glyphOf(letter)).flat()
        .filter(t => t instanceof LineSegment && Math.abs(t.end.x - t.start.x) < steep * Math.abs(t.end.y - t.start.y));
      Assert.areEqual(stems.get(letter) ?? 0, upright.length, letter);
      Assert.isTrue(upright.every(t => t.start.x === t.end.x), letter);
    }
  }

  @TestMethod
  public async closesEachLettersContours(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));

    for (const letter of font.letters)
      for (const contour of font.glyphOf(letter).contours)
        Assert.isTrue(contour.every((segment, index) => segment.end.minus((contour[(index + 1) % contour.length] ?? segment).start).length < 1e-9), letter);
  }

  @TestMethod
  public async joinsEachLettersSegmentsWithNoDentOrSpike(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));

    for (const letter of font.letters)
      Assert.isTrue(NoldovaSansRoundedTests.largestSmoothJointTurn(font.glyphOf(letter)) < 2.5 * Math.PI / 180, letter);
  }

  @TestMethod
  public readsTheRepositorysSourceOfTheWordmarksCapitals(): void {
    Assert.areEqual("fonts/noldova-sans-rounded/glyphs.json", NoldovaSansRounded.source);
    Assert.areEqual(75, NoldovaSansRounded.outerRadius);
    Assert.areEqual(18, NoldovaSansRounded.innerRadius);
  }

  @TestMethod
  public async drawsEachCapitalOfTheWordmarksAndTheTurnedV(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));

    Assert.areEqual(728, font.capHeight);
    Assert.areEqual(JSON.stringify(["A", "C", "D", "E", "I", "L", "M", "N", "O", "R", "T", "U", "V"]), JSON.stringify(font.letters));
  }

  @TestMethod
  public async drawsTheAAsTheVTurnedOverWithinTheCapHeight(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const a = NoldovaSansRoundedTests.extent(font.glyphOf("A"));
    const v = NoldovaSansRoundedTests.extent(font.glyphOf("V"));

    Assert.areEqual(v.left.toFixed(6), a.left.toFixed(6));
    Assert.areEqual(v.right.toFixed(6), a.right.toFixed(6));
    Assert.areEqual((font.capHeight - v.bottom).toFixed(6), a.top.toFixed(6));
    Assert.areEqual((font.capHeight - v.top).toFixed(6), a.bottom.toFixed(6));
  }

  @TestMethod
  public roundsAStemFromAContourThatSkipsARepeatedPointAndClosesItself(): void {
    const open = new NoldovaSansRounded("{\"capHeight\": 700, \"glyphs\": {\"I\": [[[0, 0], [0, 0], [150, 0], [150, 700], [0, 700]]]}}");
    const closed = new NoldovaSansRounded("{\"capHeight\": 700, \"glyphs\": {\"I\": [[[0, 0], [150, 0], [150, 700], [0, 700], [0, 0]]]}}");

    for (const font of [open, closed]) {
      const glyph = font.glyphOf("I");

      Assert.areEqual(JSON.stringify(["curve", "line", "curve", "curve", "line", "curve"]), JSON.stringify(glyph.contours.flat().map(t => t instanceof CurveSegment ? "curve" : "line")));
      Assert.areEqual(0, glyph.left);
      Assert.areEqual(150, glyph.right);
    }
  }

  @TestMethod
  public readsACurveFromItsTwoControlPointsAndItsEnd(): void {
    const font = new NoldovaSansRounded("{\"capHeight\": 700, \"glyphs\": {\"D\": [[[0, 0], [100, 0], [400, 0, 400, 700, 100, 700], [0, 700]]]}}");

    Assert.areEqual(JSON.stringify(["D"]), JSON.stringify(font.letters));
    Assert.isTrue(font.glyphOf("D").contours.flat().some(t => t instanceof CurveSegment && t.control1.x === 400 && t.control2.x === 400));
  }

  @TestMethod
  public refusesALetterItDoesNotDrawNamingTheOnesItDoes(): void {
    const font = new NoldovaSansRounded("{\"capHeight\": 700, \"glyphs\": {\"I\": [[[0, 0], [150, 0], [150, 700], [0, 700]]]}}");

    Assert.areEqual(
      "Noldova Sans Rounded has no \"N\"; it draws I.",
      Assert.throws(() => font.glyphOf("N"), BrandException).message);
    Assert.areEqual(
      "Noldova Sans Rounded has no \"A\"; it draws I.",
      Assert.throws(() => font.glyphOf("A"), BrandException).message);
  }

  @TestData("null")
  @TestData("[]")
  @TestData("{\"glyphs\": {}}")
  @TestData("{\"capHeight\": \"728\", \"glyphs\": {}}")
  @TestData("{\"capHeight\": 728, \"glyphs\": []}")
  @TestMethod
  public refusesASourceWithoutACapHeightAndGlyphs(source: string): void {
    Assert.areEqual(
      "fonts/noldova-sans-rounded/glyphs.json must be a JSON object with capHeight, a number, and glyphs, each letter's contours.",
      Assert.throws(() => new NoldovaSansRounded(source), BrandException).message);
  }

  @TestData("{}")
  @TestData("[]")
  @TestData("[5]")
  @TestData("[[]]")
  @TestData("[[[0, 0, 1, 1, 2, 2]]]")
  @TestData("[[[0, 0], [1, 2, 3]]]")
  @TestData("[[[0, 0], [\"1\", 2]]]")
  @TestMethod
  public refusesAGlyphThatIsNotContoursOfPoints(glyph: string): void {
    Assert.areEqual(
      "The glyph of \"I\" must be a list of contours, each a list of points that starts with [x, y] and goes on with [x, y] for a line or [x1, y1, x2, y2, x, y] for a curve.",
      Assert.throws(() => new NoldovaSansRounded(`{"capHeight": 700, "glyphs": {"I": ${glyph}}}`), BrandException).message);
  }

  private static extent(glyph: Glyph): { left: number; right: number; top: number; bottom: number } {
    const points = glyph.contours.flat().flatMap(t => Array.from({ length: 17 }, (_, step) => t.at(step / 16)));
    return {
      left: Math.min(...points.map(t => t.x)),
      right: Math.max(...points.map(t => t.x)),
      top: Math.max(...points.map(t => t.y)),
      bottom: Math.min(...points.map(t => t.y))
    };
  }

  private static largestSmoothJointTurn(glyph: Glyph): number {
    return NoldovaSansRoundedTests.jointTurns(glyph).map(t => Math.abs(t)).filter(t => t <= Math.PI / 2).reduce((largest, t) => Math.max(largest, t), 0);
  }

  private static sharpInnerTips(glyph: Glyph): Segment[][] {
    const area = NoldovaSansRoundedTests.largestArea(glyph);
    return glyph.contours.flatMap(contour => {
      const drawn = contour.filter(t => t.length > 1e-6);
      return drawn.flatMap((segment, index) => {
        const after = drawn[(index + 1) % drawn.length] ?? segment;
        const turn = Math.atan2(segment.endDirection.cross(after.startDirection), segment.endDirection.dot(after.startDirection));
        return Math.abs(turn) > Math.PI / 2 && turn > 0 !== area > 0 ? [[segment, after]] : [];
      });
    });
  }

  private static jointTurns(glyph: Glyph): number[] {
    return glyph.contours.flatMap(contour => {
      const drawn = contour.filter(t => t.length > 1e-6);
      return drawn.map((segment, index) => {
        const incoming = segment.endDirection;
        const outgoing = (drawn[(index + 1) % drawn.length] ?? segment).startDirection;
        return Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing));
      });
    });
  }

  private static largestArea(glyph: Glyph): number {
    return glyph.contours.map(t => Glyph.areaOf(t)).reduce((largest, t) => Math.abs(t) > Math.abs(largest) ? t : largest, 0);
  }

  private static tightestInnerBend(glyph: Glyph): number {
    const area = NoldovaSansRoundedTests.largestArea(glyph);
    let tightest = Number.POSITIVE_INFINITY;
    for (const contour of glyph.contours) {
      const points = contour.filter(t => t.length > 1e-6).flatMap(t => Array.from({ length: 32 }, (_, step) => t.at(step / 32)));
      points.forEach((point, index) => {
        const incoming = point.minus(points.at(index - 1) ?? point);
        const outgoing = (points[(index + 1) % points.length] ?? point).minus(point);
        const turn = Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing));
        if (incoming.length > 1e-9 && outgoing.length > 1e-9 && turn !== 0 && Math.abs(turn) <= Math.PI / 2 && turn > 0 !== area > 0)
          tightest = Math.min(tightest, (incoming.length + outgoing.length) / 2 / Math.abs(turn));
      });
    }

    return tightest;
  }
}
