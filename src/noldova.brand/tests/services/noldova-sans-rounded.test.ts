/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readFile } from "node:fs/promises";

import { Assert, TestClass, TestData, TestMethod } from "@noldova/context.testing";
import { BrandException, CurveSegment, Glyph, LineSegment, NoldovaSansRounded, Point } from "@noldova/brand";
import type { Segment } from "@noldova/brand";

@TestClass
export class NoldovaSansRoundedTests {
  private static readonly WORDMARK_LETTERS: readonly string[] = ["A", "C", "D", "E", "I", "L", "M", "N", "O", "R", "T", "U", "V"];
  private static readonly STEM: string = "[[[0, 0], [150, 0], [150, 700], [0, 700]]]";

  @TestMethod
  public async roundsEveryInnerCornerOfEachWordmarkLetterWithTheFullInnerRadiusButKeepsEachCountersTipSharp(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const tips = new Map([["A", 1], ["M", 3], ["N", 2], ["R", 1], ["V", 1]]);

    for (const letter of NoldovaSansRoundedTests.WORDMARK_LETTERS) {
      Assert.isTrue(NoldovaSansRoundedTests.tightestInnerBend(font.glyphOf(letter)) > 17.5, letter);
      Assert.areEqual(tips.get(letter) ?? 0, NoldovaSansRoundedTests.sharpInnerTips(font.glyphOf(letter)).length, letter);
    }
  }

  @TestMethod
  public async runsEachStraightEdgeIntoACountersTipAsOneLineButTheRsBowl(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const lines = new Map([["A", 2], ["M", 6], ["N", 4], ["R", 1], ["V", 2]]);

    for (const letter of NoldovaSansRoundedTests.WORDMARK_LETTERS) {
      const edges = NoldovaSansRoundedTests.sharpInnerTips(font.glyphOf(letter)).flat();
      Assert.areEqual(lines.get(letter) ?? 0, edges.filter(t => t instanceof LineSegment).length, letter);
    }
  }

  @TestMethod
  public async keepsEachStemEdgeIntoACountersTipExactlyVertical(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const stems = new Map([["M", 2], ["N", 2]]);
    const steep = Math.tan(10 * Math.PI / 180);

    for (const letter of NoldovaSansRoundedTests.WORDMARK_LETTERS) {
      const upright = NoldovaSansRoundedTests.sharpInnerTips(font.glyphOf(letter)).flat()
        .filter(t => t instanceof LineSegment && Math.abs(t.end.x - t.start.x) < steep * Math.abs(t.end.y - t.start.y));
      Assert.areEqual(stems.get(letter) ?? 0, upright.length, letter);
      Assert.isTrue(upright.every(t => t.start.x === t.end.x), letter);
    }
  }

  @TestMethod
  public async closesEachCharactersContours(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));

    for (const character of font.characters)
      for (const contour of font.fontGlyphOf(character).glyph.contours)
        Assert.isTrue(contour.every((segment, index) => segment.end.minus((contour[(index + 1) % contour.length] ?? segment).start).length < 1e-9), character);
  }

  @TestMethod
  public async joinsEachCharactersSegmentsWithNoDentOrSpikeItsSourceHasNot(): Promise<void> {
    const text = await readFile(NoldovaSansRounded.source, "utf8");
    const font = new NoldovaSansRounded(text);
    const sources = NoldovaSansRoundedTests.sourceGlyphsOf(text);

    for (const character of font.characters) {
      const source = NoldovaSansRoundedTests.largestJointTurn(sources.get(character) ?? new Glyph([]), 20 * Math.PI / 180);
      const rounded = NoldovaSansRoundedTests.largestJointTurn(font.fontGlyphOf(character).glyph, Math.PI / 2);
      Assert.isTrue(rounded < Math.max(2.5 * Math.PI / 180, source + 1e-3), character);
    }
  }

  @TestMethod
  public async roundsEachCharactersInnerCornersWithTheInnerRadiusWhereItsSourceBendsNoTighter(): Promise<void> {
    const text = await readFile(NoldovaSansRounded.source, "utf8");
    const font = new NoldovaSansRounded(text);
    const sources = NoldovaSansRoundedTests.sourceGlyphsOf(text);

    for (const character of font.characters) {
      const source = NoldovaSansRoundedTests.tightPoints(sources.get(character) ?? new Glyph([]), 17.5);
      const tight = NoldovaSansRoundedTests.tightPoints(font.fontGlyphOf(character).glyph, 15)
        .filter(t => !source.some(point => point.minus(t).length < 30));
      Assert.areEqual("", tight.map(t => `${t.x.toFixed(0)},${t.y.toFixed(0)}`).join(" "), character);
    }
  }

  @TestMethod
  public readsTheRepositorysSource(): void {
    Assert.areEqual("fonts/noldova-sans-rounded/glyphs.json", NoldovaSansRounded.source);
    Assert.areEqual(75, NoldovaSansRounded.outerRadius);
    Assert.areEqual(18, NoldovaSansRounded.innerRadius);
  }

  @TestMethod
  public async readsTheMetricsCharactersAndKerningOfNoldovaSansBold(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const characters = font.characters;

    Assert.areEqual("1000 969 -241 728 546", [font.unitsPerEm, font.ascender, font.descender, font.capHeight, font.xHeight].join(" "));
    Assert.areEqual(240, characters.length);
    Assert.areEqual(" ", characters[0]);
    Assert.isTrue(["A", "Z", "a", "z", "0", "9", "\u00e9", "\u20ac"].every(t => characters.includes(t)));
    Assert.areEqual(7841, font.kerning.length);
  }

  @TestMethod
  public async drawsTheWordmarksAAsTheVTurnedOverWithinTheCapHeight(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const a = NoldovaSansRoundedTests.extent(font.glyphOf("A"));
    const v = NoldovaSansRoundedTests.extent(font.glyphOf("V"));

    Assert.areEqual(v.left.toFixed(6), a.left.toFixed(6));
    Assert.areEqual(v.right.toFixed(6), a.right.toFixed(6));
    Assert.areEqual((font.capHeight - v.bottom).toFixed(6), a.top.toFixed(6));
    Assert.areEqual((font.capHeight - v.top).toFixed(6), a.bottom.toFixed(6));
  }

  @TestMethod
  public async drawsTheFontsOwnAWithItsCrossbarAndCounter(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const a = font.fontGlyphOf("A");

    Assert.areEqual("A", a.character);
    Assert.areEqual(2, a.glyph.contours.length);
    Assert.areEqual(1, font.glyphOf("A").contours.length);
    Assert.areEqual(747, a.advance);
  }

  @TestMethod
  public keepsACharacterWithNoContourAndItsAdvance(): void {
    const font = new NoldovaSansRounded(NoldovaSansRoundedTests.sourceOf("\" \": {\"advance\": 248, \"contours\": []}"));

    const space = font.fontGlyphOf(" ");

    Assert.areEqual(248, space.advance);
    Assert.areEqual(0, space.glyph.contours.length);
  }

  @TestMethod
  public readsEachKerningPair(): void {
    const font = new NoldovaSansRounded(NoldovaSansRoundedTests.sourceOf(`"I": {"advance": 150, "contours": ${NoldovaSansRoundedTests.STEM}}`, "[[\"T\", \"o\", -61], [\"L\", \"T\", -98]]"));

    Assert.areEqual("T o -61, L T -98", font.kerning.map(t => `${t.left} ${t.right} ${t.value}`).join(", "));
  }

  @TestMethod
  public roundsAStemFromAContourThatSkipsARepeatedPointAndClosesItself(): void {
    const open = NoldovaSansRoundedTests.stemFont("[[[0, 0], [0, 0], [150, 0], [150, 700], [0, 700]]]");
    const closed = NoldovaSansRoundedTests.stemFont("[[[0, 0], [150, 0], [150, 700], [0, 700], [0, 0]]]");

    for (const font of [open, closed]) {
      const glyph = font.glyphOf("I");

      Assert.areEqual(JSON.stringify(["curve", "line", "curve", "curve", "line", "curve"]), JSON.stringify(glyph.contours.flat().map(t => t instanceof CurveSegment ? "curve" : "line")));
      Assert.areEqual(0, glyph.left);
      Assert.areEqual(150, glyph.right);
    }
  }

  @TestMethod
  public readsACurveFromItsTwoControlPointsAndItsEnd(): void {
    const font = new NoldovaSansRounded(NoldovaSansRoundedTests.sourceOf("\"D\": {\"advance\": 400, \"contours\": [[[0, 0], [100, 0], [400, 0, 400, 700, 100, 700], [0, 700]]]}"));

    Assert.areEqual(JSON.stringify(["D"]), JSON.stringify(font.characters));
    Assert.isTrue(font.glyphOf("D").contours.flat().some(t => t instanceof CurveSegment && t.control1.x === 400 && t.control2.x === 400));
  }

  @TestMethod
  public refusesACharacterItDoesNotDrawNamingTheOnesItDoes(): void {
    const font = NoldovaSansRoundedTests.stemFont(NoldovaSansRoundedTests.STEM);

    Assert.areEqual(
      "Noldova Sans Rounded has no \"N\"; it draws I.",
      Assert.throws(() => font.glyphOf("N"), BrandException).message);
    Assert.areEqual(
      "Noldova Sans Rounded has no \"A\"; it draws I.",
      Assert.throws(() => font.glyphOf("A"), BrandException).message);
    Assert.areEqual(
      "Noldova Sans Rounded has no \"a\"; it draws I.",
      Assert.throws(() => font.fontGlyphOf("a"), BrandException).message);
  }

  @TestData("null")
  @TestData("[]")
  @TestData("{\"glyphs\": {}, \"kerning\": []}")
  @TestData("{\"unitsPerEm\": 1000, \"ascender\": 969, \"descender\": -241, \"capHeight\": \"728\", \"xHeight\": 546, \"glyphs\": {}, \"kerning\": []}")
  @TestData("{\"unitsPerEm\": 1000, \"ascender\": 969, \"descender\": -241, \"capHeight\": 728, \"glyphs\": {}, \"kerning\": []}")
  @TestData("{\"unitsPerEm\": 1000, \"ascender\": 969, \"descender\": -241, \"capHeight\": 728, \"xHeight\": 546, \"glyphs\": [], \"kerning\": []}")
  @TestData("{\"unitsPerEm\": 1000, \"ascender\": 969, \"descender\": -241, \"capHeight\": 728, \"xHeight\": 546, \"glyphs\": {}}")
  @TestData("{\"unitsPerEm\": 1000, \"ascender\": 969, \"descender\": -241, \"capHeight\": 728, \"xHeight\": 546, \"glyphs\": {}, \"kerning\": [[\"T\", \"o\"]]}")
  @TestData("{\"unitsPerEm\": 1000, \"ascender\": 969, \"descender\": -241, \"capHeight\": 728, \"xHeight\": 546, \"glyphs\": {}, \"kerning\": [[\"T\", 5, -61]]}")
  @TestMethod
  public refusesASourceWithoutItsMetricsGlyphsAndKerning(source: string): void {
    Assert.areEqual(
      "fonts/noldova-sans-rounded/glyphs.json must be a JSON object with unitsPerEm, ascender, descender, capHeight and xHeight, numbers, glyphs, each character's glyph, and kerning, a list of [left, right, value] pairs.",
      Assert.throws(() => new NoldovaSansRounded(source), BrandException).message);
  }

  @TestData("[]")
  @TestData("{\"contours\": []}")
  @TestData("{\"advance\": \"150\", \"contours\": []}")
  @TestData("{\"advance\": 150}")
  @TestData("{\"advance\": 150, \"contours\": {}}")
  @TestData("{\"advance\": 150, \"contours\": [5]}")
  @TestData("{\"advance\": 150, \"contours\": [[]]}")
  @TestData("{\"advance\": 150, \"contours\": [[[0, 0, 1, 1, 2, 2]]]}")
  @TestData("{\"advance\": 150, \"contours\": [[[0, 0], [1, 2, 3]]]}")
  @TestData("{\"advance\": 150, \"contours\": [[[0, 0], [\"1\", 2]]]}")
  @TestMethod
  public refusesAGlyphThatIsNotAnAdvanceAndContoursOfPoints(glyph: string): void {
    Assert.areEqual(
      "The glyph of \"I\" must be an object with advance, a number, and contours, a list of contours, each a list of points that starts with [x, y] and goes on with [x, y] for a line or [x1, y1, x2, y2, x, y] for a curve.",
      Assert.throws(() => new NoldovaSansRounded(NoldovaSansRoundedTests.sourceOf(`"I": ${glyph}`)), BrandException).message);
  }

  private static sourceOf(glyphs: string, kerning: string = "[]"): string {
    return `{"unitsPerEm": 1000, "ascender": 969, "descender": -241, "capHeight": 700, "xHeight": 500, "glyphs": {${glyphs}}, "kerning": ${kerning}}`;
  }

  private static stemFont(contours: string): NoldovaSansRounded {
    return new NoldovaSansRounded(NoldovaSansRoundedTests.sourceOf(`"I": {"advance": 150, "contours": ${contours}}`));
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

  private static sourceGlyphsOf(text: string): Map<string, Glyph> {
    const glyphs = NoldovaSansRoundedTests.fieldsOf(NoldovaSansRoundedTests.fieldsOf(JSON.parse(text)).get("glyphs"));
    return new Map([...glyphs].map(([character, glyph]) => [character,
      new Glyph(NoldovaSansRoundedTests.listOf(NoldovaSansRoundedTests.fieldsOf(glyph).get("contours")).map(t => NoldovaSansRoundedTests.contourOf(t)))]));
  }

  private static contourOf(value: unknown): Segment[] {
    const [first = [], ...rest] = NoldovaSansRoundedTests.listOf(value).map(t => NoldovaSansRoundedTests.listOf(t).filter(number => Object.isNumber(number)));
    const [startX = 0, startY = 0] = first;
    const start = new Point(startX, startY);
    const segments: Segment[] = [];
    let current = start;
    for (const numbers of rest) {
      const [x1 = 0, y1 = 0, x2 = 0, y2 = 0, x = 0, y = 0] = numbers;
      const segment = numbers.length === 6
        ? new CurveSegment(current, new Point(x1, y1), new Point(x2, y2), new Point(x, y))
        : new LineSegment(current, new Point(x1, y1));
      if (segment instanceof CurveSegment || segment.length > 1e-6)
        segments.push(segment);
      current = segment.end;
    }

    if (start.minus(current).length > 1e-6)
      segments.push(new LineSegment(current, start));

    return segments;
  }

  private static fieldsOf(value: unknown): ReadonlyMap<string, unknown> {
    return new Map<string, unknown>(Object.isPlainObject(value) ? Object.entries(value) : []);
  }

  private static listOf(value: unknown): readonly unknown[] {
    return Array.isArray(value) ? value : [];
  }

  private static largestJointTurn(glyph: Glyph, most: number): number {
    return NoldovaSansRoundedTests.jointTurns(glyph).map(t => Math.abs(t)).filter(t => t <= most).reduce((largest, t) => Math.max(largest, t), 0);
  }

  private static sharpInnerTips(glyph: Glyph): Segment[][] {
    return glyph.contours.flatMap(contour => {
      const left = glyph.fillsLeftOf(contour);
      const drawn = contour.filter(t => t.length > 1e-6);
      return drawn.flatMap((segment, index) => {
        const after = drawn[(index + 1) % drawn.length] ?? segment;
        const turn = Math.atan2(segment.endDirection.cross(after.startDirection), segment.endDirection.dot(after.startDirection));
        return Math.abs(turn) > Math.PI / 2 && turn > 0 !== left ? [[segment, after]] : [];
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

  private static tightestInnerBend(glyph: Glyph): number {
    return Math.min(...NoldovaSansRoundedTests.innerBends(glyph).map(([, bend]) => bend));
  }

  private static tightPoints(glyph: Glyph, below: number): Point[] {
    const tips = NoldovaSansRoundedTests.sharpInnerTips(glyph).map(([segment]) => segment?.end ?? new Point(0, 0));
    return NoldovaSansRoundedTests.innerBends(glyph)
      .filter(([point, bend]) => bend < below && !tips.some(t => t.minus(point).length < 20))
      .map(([point]) => point);
  }

  private static innerBends(glyph: Glyph): (readonly [Point, number])[] {
    return glyph.contours.flatMap(contour => {
      const left = glyph.fillsLeftOf(contour);
      const points = contour.filter(t => t.length > 1e-6).flatMap(t => Array.from({ length: 32 }, (_, step) => t.at(step / 32)));
      return points.flatMap((point, index) => {
        const incoming = point.minus(points.at(index - 1) ?? point);
        const outgoing = (points[(index + 1) % points.length] ?? point).minus(point);
        const turn = Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing));
        const bend: readonly [Point, number] = [point, (incoming.length + outgoing.length) / 2 / Math.abs(turn)];
        return incoming.length > 1e-9 && outgoing.length > 1e-9 && turn !== 0 && Math.abs(turn) <= Math.PI / 2 && turn > 0 !== left ? [bend] : [];
      });
    });
  }
}
