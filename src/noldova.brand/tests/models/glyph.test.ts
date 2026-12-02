/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Glyph, Point, Segment } from "@noldova/brand";

@TestClass
export class GlyphTests {
  @TestMethod
  public givesAContoursAreaPositiveCounterClockwiseAndNegativeClockwise(): void {
    const a = new Point(0, 0);
    const b = new Point(10, 0);
    const c = new Point(0, 10);

    Assert.areEqual(50, Glyph.areaOf([Segment.line(a, b), Segment.line(b, c), Segment.line(c, a)]));
    Assert.areEqual(-50, Glyph.areaOf([Segment.line(a, c), Segment.line(c, b), Segment.line(b, a)]));
  }

  @TestMethod
  public findsTheLeftAndRightOfItsInkAlongItsCurves(): void {
    const top = new Point(0, 100);
    const bottom = new Point(0, 0);
    const glyph = new Glyph([[Segment.curve(bottom, new Point(-40, 0), new Point(-40, 100), top), Segment.line(top, bottom)]]);

    Assert.areEqual(-30, glyph.left);
    Assert.areEqual(0, glyph.right);
  }

  @TestMethod
  public turnsOverWithinAHeightKeepingEachContoursTurn(): void {
    const glyph = new Glyph([[
      Segment.line(new Point(0, 0), new Point(10, 0)),
      Segment.curve(new Point(10, 0), new Point(10, 5), new Point(5, 10), new Point(0, 10)),
      Segment.line(new Point(0, 10), new Point(0, 0))
    ]]);

    const turned = glyph.turnedOver(100);

    Assert.areEqual(
      JSON.stringify([["line 0 100 | 0 100 | 0 90 | 0 90", "curve 0 90 | 5 90 | 10 95 | 10 100", "line 10 100 | 10 100 | 0 100 | 0 100"]]),
      JSON.stringify(turned.contours.map(t => t.map(s => GlyphTests.text(s)))));
    Assert.areEqual(Math.sign(Glyph.areaOf(glyph.contours.flat())), Math.sign(Glyph.areaOf(turned.contours.flat())));
  }

  private static text(segment: Segment): string {
    return `${segment.kind} ${[segment.start, segment.control1, segment.control2, segment.end].map(t => `${t.x} ${t.y}`).join(" | ")}`;
  }
}
