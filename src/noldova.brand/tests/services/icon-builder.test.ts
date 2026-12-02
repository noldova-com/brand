/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { App, AppIcons, BrandException, IconBuilder, NoldovaIcon } from "@noldova/brand";

@TestClass
export class IconBuilderTests {
  private static readonly TEAMRUN_START: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"TeamRun\">";
  private static readonly EDGE: RegExp =
    /<rect x="([\d.]+)" y="\1" width="([\d.]+)" height="\2" rx="[\d.]+" fill="none" stroke="#e0e0e0" stroke-width="([\d.]+)"\/>/u;
  private static readonly NOLDOVA_EDGE: string =
    "<rect x=\"0.5\" y=\"0.5\" width=\"511\" height=\"511\" rx=\"111.5\" fill=\"none\" stroke=\"#e0e0e0\" stroke-width=\"1\"/>";
  private static readonly NOLDOVA_START: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"Noldova\">";
  private static readonly NOLDOVA_TILE: string = "<rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#ffffff\"/>";
  private static readonly TEAMRUN_TILE: string = "<rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#3b5bdb\"/>";

  @TestMethod
  public async holdsOneSourceForEachAppAndNoldovaInIcons(): Promise<void> {
    const sources = (await readdir("icons")).sort();

    Assert.areEqual(JSON.stringify(["browser.svg", "commitline.svg", "desktop.svg", "noldova.svg", "teamrun.svg", "terminal.svg"]), JSON.stringify(sources));
  }

  @TestMethod
  public async shipsEachIconAsItsSourceBuilds(): Promise<void> {
    for (const app of Object.values(App)) {
      const source = await readFile(AppIcons.fileOf(app), "utf8");
      const shipped = await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/${AppIcons.fileOf(app)}`)), "utf8");

      Assert.areEqual(new IconBuilder().build(app, source), shipped, app);
      Assert.areNotEqual(source, shipped, app);
    }

    const noldova = await readFile(NoldovaIcon.file, "utf8");
    const shippedNoldova = await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/${NoldovaIcon.file}`)), "utf8");
    Assert.areEqual(new IconBuilder().buildNoldova(noldova), shippedNoldova);
    Assert.isTrue(shippedNoldova.includes(`fill="${NoldovaIcon.glyphColour}"`));
  }

  @TestMethod
  public async shipsTheNoldovaIconAtEachSizeWithItsWholeEdgeOneDevicePixelInsideTheTile(): Promise<void> {
    for (const size of [16, 32, 64, 256]) {
      const shipped = await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/icons/noldova-${size}.svg`)), "utf8");
      const edge = IconBuilderTests.EDGE.exec(shipped);
      Assert.isNotNull(edge, `${size}`);

      const x = IconBuilderTests.numberAt(edge, 1);
      const width = IconBuilderTests.numberAt(edge, 2);
      const stroke = IconBuilderTests.numberAt(edge, 3);
      Assert.areEqual(1, stroke * size / 512, `${size}: the edge is 1 device pixel wide`);
      Assert.areEqual(0, x - stroke / 2, `${size}: the edge's outer bound starts at the tile's edge, inside it`);
      Assert.areEqual(512, x + width + stroke / 2, `${size}: the edge's outer bound ends at the tile's edge, inside it`);
    }
  }

  @TestMethod
  public drawsTheNoldovaEdgeOneDevicePixelWideInsideTheTileForTheSizeItIsBuiltFor(): void {
    const source = `${IconBuilderTests.NOLDOVA_START}${IconBuilderTests.NOLDOVA_TILE}${IconBuilderTests.NOLDOVA_EDGE}<path fill="#3b3b3b" d="M1 2"/></svg>`;
    const builder = new IconBuilder();

    Assert.isTrue(builder.buildNoldova(source, 16).includes(
      "<rect x=\"16\" y=\"16\" width=\"480\" height=\"480\" rx=\"96\" fill=\"none\" stroke=\"#e0e0e0\" stroke-width=\"32\"/>"));
    Assert.isTrue(builder.buildNoldova(source, 48).includes(
      "<rect x=\"5.333\" y=\"5.333\" width=\"501.333\" height=\"501.333\" rx=\"106.667\" fill=\"none\" stroke=\"#e0e0e0\" stroke-width=\"10.667\"/>"));
    Assert.areEqual(builder.buildNoldova(source), builder.buildNoldova(source, 512));
  }

  @TestMethod
  public refusesANoldovaSizeThatIsNotAWholeNumberOfPixelsFromOne(): void {
    const source = `${IconBuilderTests.NOLDOVA_START}${IconBuilderTests.NOLDOVA_TILE}${IconBuilderTests.NOLDOVA_EDGE}</svg>`;

    Assert.areEqual(
      "An icon's size is a whole number of pixels from 1, not 0.",
      Assert.throws(() => new IconBuilder().buildNoldova(source, 0), BrandException).message);
    Assert.areEqual(
      "An icon's size is a whole number of pixels from 1, not 1.5.",
      Assert.throws(() => new IconBuilder().buildNoldova(source, 1.5), BrandException).message);
  }

  @TestMethod
  public buildsTheNoldovaIconOnItsEdgedWhiteTile(): void {
    const source = `${IconBuilderTests.NOLDOVA_START}
  ${IconBuilderTests.NOLDOVA_TILE}
  ${IconBuilderTests.NOLDOVA_EDGE}
  <path fill="#3b3b3b" d="M1 2"/>
</svg>
`;

    Assert.areEqual(
      `${IconBuilderTests.NOLDOVA_START}${IconBuilderTests.NOLDOVA_TILE}${IconBuilderTests.NOLDOVA_EDGE}<path fill="#3b3b3b" d="M1 2"/></svg>`,
      new IconBuilder().buildNoldova(source));
  }

  @TestMethod
  public refusesANoldovaIconWithoutItsEdge(): void {
    const failure = Assert.throws(
      () => new IconBuilder().buildNoldova(`${IconBuilderTests.NOLDOVA_START}${IconBuilderTests.NOLDOVA_TILE}<path fill="#3b3b3b" d="M1 2"/></svg>`),
      BrandException);

    Assert.areEqual(`The Noldova icon's source must draw its tile as ${IconBuilderTests.NOLDOVA_EDGE}.`, failure.message);
  }

  @TestMethod
  public refusesANoldovaGlyphUnderThreeToOneOnWhite(): void {
    const failure = Assert.throws(
      () => new IconBuilder().buildNoldova(`${IconBuilderTests.NOLDOVA_START}${IconBuilderTests.NOLDOVA_TILE}${IconBuilderTests.NOLDOVA_EDGE}<path fill="#e0e0e0" d="M1 2"/></svg>`),
      BrandException);

    Assert.areEqual("The Noldova icon's glyph colour #e0e0e0 has a contrast of 1.32:1 on its tile #ffffff; it must be at least 3:1.", failure.message);
  }

  @TestMethod
  public removesTheSpaceBetweenTagsAndAtTheEnds(): void {
    const source = `${IconBuilderTests.TEAMRUN_START}\n  ${IconBuilderTests.TEAMRUN_TILE}\n  <g fill="none" stroke="#ffffff" stroke-width="32">\n    <path d="M1 2 L3 4"/>\n  </g>\n</svg>\n`;

    Assert.areEqual(
      `${IconBuilderTests.TEAMRUN_START}${IconBuilderTests.TEAMRUN_TILE}<g fill="none" stroke="#ffffff" stroke-width="32"><path d="M1 2 L3 4"/></g></svg>`,
      new IconBuilder().build(App.TeamRun, source));
  }

  @TestMethod
  public acceptsADarkGlyphThatKeepsThreeToOneOnItsTile(): void {
    const source = `${IconBuilderTests.TEAMRUN_START}${IconBuilderTests.TEAMRUN_TILE}<path stroke="#000000" d="M1 2"/></svg>`;

    Assert.areEqual(source, new IconBuilder().build(App.TeamRun, source));
  }

  @TestMethod
  public refusesASourceThatStartsWithAnotherTagOrLabel(): void {
    const failure = Assert.throws(
      () => new IconBuilder().build(App.Desktop, `${IconBuilderTests.TEAMRUN_START}<rect width="512" height="512" rx="112" fill="#495057"/></svg>`),
      BrandException);

    Assert.areEqual(
      "The Desktop icon's source must start with <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"Desktop\">, the 512 by 512 view box that every icon shares, labelled with the app's name.",
      failure.message);
  }

  @TestMethod
  public refusesATileInAnotherColourThanItsGroups(): void {
    const failure = Assert.throws(
      () => new IconBuilder().build(App.TeamRun, `${IconBuilderTests.TEAMRUN_START}<rect width="512" height="512" rx="112" fill="#0c8a76"/></svg>`),
      BrandException);

    Assert.areEqual(
      "The TeamRun icon's source must draw its tile as <rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#3b5bdb\"/>.",
      failure.message);
  }

  @TestMethod
  public refusesAGlyphValueThatIsNotAColour(): void {
    const failure = Assert.throws(
      () => new IconBuilder().build(App.TeamRun, `${IconBuilderTests.TEAMRUN_START}${IconBuilderTests.TEAMRUN_TILE}<path fill="currentColor" d="M1 2"/></svg>`),
      BrandException);

    Assert.areEqual(
      "The TeamRun icon's glyph uses \"currentColor\", which is not a colour: a colour is # and six lowercase hexadecimal digits, such as #ffffff, or none.",
      failure.message);
  }

  @TestMethod
  public refusesAGlyphColourUnderThreeToOneOnItsTile(): void {
    const failure = Assert.throws(
      () => new IconBuilder().build(App.TeamRun, `${IconBuilderTests.TEAMRUN_START}${IconBuilderTests.TEAMRUN_TILE}<g stroke="#ffffff"><path stroke="#4060e0" d="M1 2"/></g></svg>`),
      BrandException);

    Assert.areEqual("The TeamRun icon's glyph colour #4060e0 has a contrast of 1.07:1 on its tile #3b5bdb; it must be at least 3:1.", failure.message);
  }

  private static numberAt(match: RegExpExecArray, group: number): number {
    const text = match[group];
    Assert.isDefined(text);

    return Number(text);
  }
}
