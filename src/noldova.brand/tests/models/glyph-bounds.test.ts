/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */


import "@noldova/context.core";
import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, GlyphBounds } from "@noldova/brand";

@TestClass
export class GlyphBoundsTests {
  private static readonly ROUND: string = "<g fill=\"none\" stroke=\"#ffffff\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\">";
  private static readonly SUBJECT: string = "The Sample icon";

  @TestMethod
  public widensACircleByHalfItsInheritedStroke(): void {
    const bounds = GlyphBoundsTests.measure("<circle cx=\"100\" cy=\"50\" r=\"30\"/>");

    Assert.areEqual(JSON.stringify([60, 10, 140, 90]), JSON.stringify([bounds.left, bounds.top, bounds.right, bounds.bottom]));
  }

  @TestMethod
  public measuresAnUnstrokedFilledShapeWithoutAStrokeOrRoundEnds(): void {
    const bounds = GlyphBounds.measure("<circle cx=\"100\" cy=\"50\" r=\"30\" fill=\"#ffffff\"/>", GlyphBoundsTests.SUBJECT);

    Assert.areEqual("70 20 60 60", bounds.viewBox);
  }

  @TestMethod
  public measuresAnEllipseAndATranslatedOneByItsTwoRadii(): void {
    Assert.areEqual("90 -10 120 220", GlyphBoundsTests.measure("<ellipse cx=\"150\" cy=\"100\" rx=\"50\" ry=\"100\"/>").viewBox);
    Assert.areEqual("100 0 120 220", GlyphBoundsTests.measure("<ellipse cx=\"150\" cy=\"100\" rx=\"50\" ry=\"100\" transform=\"translate(10 10)\"/>").viewBox);
  }

  @TestMethod
  public refusesARotatedEllipseNamingItsTransform(): void {
    const failure = Assert.throws(() => GlyphBoundsTests.measure("<ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"9\" transform=\"rotate(30)\"/>"), BrandException);

    Assert.isTrue(failure.message.includes("transforms <ellipse> by \"rotate(30)\""));
  }

  @TestMethod
  public measuresARoundedRectByItsCornersArcsAndOneWithOnlyRyOrATooLargeRadius(): void {
    Assert.areEqual("90 90 120 70", GlyphBoundsTests.measure("<rect x=\"100\" y=\"100\" width=\"100\" height=\"50\" rx=\"10\"/>").viewBox);
    Assert.areEqual("90 90 120 70", GlyphBoundsTests.measure("<rect x=\"100\" y=\"100\" width=\"100\" height=\"50\" ry=\"10\"/>").viewBox);
    Assert.areEqual("90 90 120 70", GlyphBoundsTests.measure("<rect x=\"100\" y=\"100\" width=\"100\" height=\"50\" rx=\"80\"/>").viewBox);
  }

  @TestMethod
  public measuresARotatedRoundedSquareByItsCornerArcsNotItsBox(): void {
    const bounds = GlyphBoundsTests.measure("<rect x=\"-70\" y=\"-70\" width=\"140\" height=\"140\" rx=\"26\" transform=\"translate(210 256) rotate(45)\"/>");
    const reach = 44 * Math.SQRT2 + 26 + 10;

    Assert.areEqual(JSON.stringify([210 - reach, 256 - reach, 210 + reach, 256 + reach].map(t => t.toFixed(6))), JSON.stringify([bounds.left, bounds.top, bounds.right, bounds.bottom].map(t => t.toFixed(6))));
  }

  @TestMethod
  public measuresAPathsLinesAbsoluteAndRelativeAndReturnsToItsStartOnZ(): void {
    Assert.areEqual("90 90 120 70", GlyphBoundsTests.measure("<path d=\"M100 100H200V150L100 150Z\"/>").viewBox);
    Assert.areEqual("90 90 120 70", GlyphBoundsTests.measure("<path d=\"m100 100h100v50l-100 0z\"/>").viewBox);
    Assert.areEqual("90 90 20 120", GlyphBoundsTests.measure("<path d=\"M100 100 100 200\"/>").viewBox);
    Assert.areEqual("40 90 100 20", GlyphBoundsTests.measure("<path d=\"M100 100H130Zl-50 0\"/>").viewBox);
  }

  @TestMethod
  public measuresACurveByWhereItTurnsNotOnlyItsEnds(): void {
    const bounds = GlyphBoundsTests.measure("<path d=\"M0 0C0 100 100 100 100 0\"/>");

    Assert.areEqual(JSON.stringify([-10, -10, 110, 85]), JSON.stringify([bounds.left, bounds.top, bounds.right, bounds.bottom]));
  }

  @TestMethod
  public measuresAStraightCurveAndOneWithNoTurnOnAnAxis(): void {
    const straight = GlyphBoundsTests.measure("<path d=\"M0 0C10 0 20 0 30 0\"/>");
    const turnless = GlyphBoundsTests.measure("<path d=\"M0 0C0 60 30 90 90 90\"/>");

    Assert.areEqual("-10 -10 50 20", straight.viewBox);
    Assert.areEqual("-10 -10 110 110", turnless.viewBox);
  }

  @TestMethod
  public measuresACurveThatNeverStopsOnAnAxis(): void {
    const bounds = GlyphBoundsTests.measure("<path d=\"M0 0C10 0 20 0 100 0\"/>");

    Assert.areEqual("-10 -10 120 20", bounds.viewBox);
  }

  @TestMethod
  public roundsAFractionalExtentOutward(): void {
    Assert.areEqual("-1 -1 4 4", GlyphBounds.measure("<circle cx=\"1.25\" cy=\"1.25\" r=\"1.5\" fill=\"#ffffff\"/>", GlyphBoundsTests.SUBJECT).viewBox);
  }

  @TestMethod
  public keepsTheGroupsStrokeAfterAShapeWrittenWithAClosingTag(): void {
    Assert.areEqual("-10 -10 120 20", GlyphBoundsTests.measure("<path d=\"M0 0H10\"></path><path d=\"M0 0H100\"/>").viewBox);
  }

  @TestMethod
  public refusesAShapeItCannotMeasureNamingIt(): void {
    const failure = Assert.throws(() => GlyphBoundsTests.measure("<polygon points=\"0 0 10 0 0 10\"/>"), BrandException);

    Assert.areEqual(
      "The Sample icon's glyph draws <polygon>, whose extent its glyph file can't measure; draw the glyph with <g>, <circle>, <ellipse>, <rect> and <path> alone.",
      failure.message);
  }

  @TestMethod
  public refusesAPathCommandItCannotMeasureAndANumberBeforeAnyCommand(): void {
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<path d=\"M0 0Q10 10 20 0\"/>"), BrandException).message.includes("a path command Q,"));
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<path d=\"10 10L20 20\"/>"), BrandException).message.includes("a path command 10,"));
  }

  @TestMethod
  public refusesAPathThatEndsBeforeItsCommandsNumbers(): void {
    const failure = Assert.throws(() => GlyphBoundsTests.measure("<path d=\"M10 10L20\"/>"), BrandException);

    Assert.areEqual("The Sample icon's glyph gives <path> d=\"M10 10L20\", which is not a number.", failure.message);
  }

  @TestMethod
  public refusesAMissingOrNonNumericSize(): void {
    Assert.areEqual(
      "The Sample icon's glyph gives <circle> r=\"\", which is not a number.",
      Assert.throws(() => GlyphBoundsTests.measure("<circle cx=\"0\" cy=\"0\"/>"), BrandException).message);
    Assert.areEqual(
      "The Sample icon's glyph gives <rect> width=\"wide\", which is not a number.",
      Assert.throws(() => GlyphBoundsTests.measure("<rect width=\"wide\" height=\"10\"/>"), BrandException).message);
  }

  @TestMethod
  public refusesATransformOtherThanTranslateAndOneAngleRotateAndAnyOnAGroup(): void {
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<circle r=\"5\" transform=\"scale(2)\"/>"), BrandException).message.includes("by \"scale(2)\""));
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<circle r=\"5\" transform=\"rotate(45 10 10)\"/>"), BrandException).message.includes("by \"rotate(45 10 10)\""));
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<circle r=\"5\" transform=\"translate(1 2 3)\"/>"), BrandException).message.includes("by \"translate(1 2 3)\""));
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<circle r=\"5\" transform=\"translate(a)\"/>"), BrandException).message.includes("by \"translate(a)\""));
    Assert.isTrue(Assert.throws(() => GlyphBoundsTests.measure("<g transform=\"translate(5)\"><circle r=\"5\"/></g>"), BrandException).message.includes("transforms <g> by"));
  }

  @TestMethod
  public appliesATransformsStepsFromTheRight(): void {
    Assert.areEqual("0 0 20 20", GlyphBoundsTests.measure("<circle cx=\"10\" r=\"0\" transform=\"translate(10) rotate(90)\"/>").viewBox);
    Assert.areEqual("10 0 20 20", GlyphBoundsTests.measure("<circle cx=\"10\" r=\"0\" transform=\"translate(10 10)\"/>").viewBox);
  }

  @TestMethod
  public refusesAStrokeWithoutRoundCapsAndJoins(): void {
    const failure = Assert.throws(() => GlyphBounds.measure("<g stroke=\"#ffffff\" stroke-width=\"4\"><path d=\"M0 0H10\"/></g>", GlyphBoundsTests.SUBJECT), BrandException);

    Assert.areEqual(
      "The Sample icon's glyph strokes <path> without round caps and joins, whose extent its glyph file can't measure; give the glyph stroke-linecap=\"round\" and stroke-linejoin=\"round\".",
      failure.message);
  }

  @TestMethod
  public refusesAGlyphWithNoShape(): void {
    Assert.areEqual("The Sample icon's glyph draws no shape, so its glyph file has nothing to show.", Assert.throws(() => GlyphBoundsTests.measure(String.empty), BrandException).message);
  }

  @TestMethod
  public refusesASingleQuotedAttribute(): void {
    Assert.areEqual(
      "The Sample icon's glyph gives <path> \"d='M100 100H400'\", which its glyph file can't read; write each attribute as name=\"value\", in double quotes with no space around =.",
      Assert.throws(() => GlyphBoundsTests.measure("<path d='M100 100H400'/>"), BrandException).message);
  }

  @TestMethod
  public refusesSpacesAroundAnAttributesEqualsSign(): void {
    Assert.areEqual(
      "The Sample icon's glyph gives <circle> \"stroke-width = \"4\"\", which its glyph file can't read; write each attribute as name=\"value\", in double quotes with no space around =.",
      Assert.throws(() => GlyphBoundsTests.measure("<circle r=\"5\" stroke-width = \"4\"/>"), BrandException).message);
  }

  @TestMethod
  public refusesUnreadTextInAGroupsTag(): void {
    Assert.isTrue(Assert.throws(() => GlyphBounds.measure("<g transform='rotate(30)'><circle r=\"5\" fill=\"#ffffff\"/></g>", GlyphBoundsTests.SUBJECT), BrandException).message.includes("gives <g> \"transform='rotate(30)'\""));
  }

  @TestMethod
  public refusesAClosingTagThatClosesNothing(): void {
    Assert.areEqual(
      "The Sample icon's glyph closes <g> before opening it, so its glyph file can't tell which attributes its shapes inherit.",
      Assert.throws(() => GlyphBounds.measure("</g><circle r=\"5\" fill=\"#ffffff\"/>", GlyphBoundsTests.SUBJECT), BrandException).message);
  }

  @TestMethod
  public measuresAPathWithoutDataAsNothing(): void {
    Assert.areEqual("60 10 80 80", GlyphBoundsTests.measure("<circle cx=\"100\" cy=\"50\" r=\"30\"/><path/><path d=\"\"/>").viewBox);
  }

  private static measure(shapes: string): GlyphBounds {
    return GlyphBounds.measure(`${GlyphBoundsTests.ROUND}${shapes}</g>`, GlyphBoundsTests.SUBJECT);
  }
}
