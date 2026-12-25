/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readFile } from "node:fs/promises";

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { App, AppIcons, BrandException, IconBuilder, TrayBuilder, TrayState, TrayStyle } from "@noldova/brand";

@TestClass
export class TrayBuilderTests {
  private static readonly COMMITLINE_GLYPH: string = "<circle cx=\"216\" cy=\"184\" r=\"28\"/><circle cx=\"320\" cy=\"184\" r=\"28\"/><circle cx=\"216\" cy=\"328\" r=\"28\"/>"
    + "<path d=\"M216 212V300M320 212v8c0 40-104 30-104 70\"/></g>";
  private static readonly COMMITLINE_START: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"96 96 320 320\" role=\"img\" aria-label=\"Commitline\">";
  private static readonly COMMITLINE_TILE_START: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"Commitline\">"
    + "<rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#0c8a76\"/>";
  private static readonly GAPS_END: string = "</mask></defs><g mask=\"url(#gaps)\">";
  private static readonly GLYPH_GAPS_START: string = "<defs><mask id=\"gaps\"><rect x=\"96\" y=\"96\" width=\"320\" height=\"320\" fill=\"#ffffff\"/>";
  private static readonly TILE_GAPS_START: string = "<defs><mask id=\"gaps\"><rect x=\"0\" y=\"0\" width=\"512\" height=\"512\" fill=\"#ffffff\"/>";
  private static readonly WHITE_GROUP: string = "<g fill=\"none\" stroke=\"#ffffff\" stroke-width=\"32\" stroke-linecap=\"round\" stroke-linejoin=\"round\">";

  @TestMethod
  public async drawsTheIconsGlyphWithoutItsTileInTheTilesGlyphAreaWithStrokesAQuarterWiderInBlackForATemplate(): Promise<void> {
    const built = new TrayBuilder().build(App.Commitline, await readFile(AppIcons.fileOf(App.Commitline), "utf8"), TrayState.Idle, TrayStyle.Template);

    Assert.areEqual(
      `${TrayBuilderTests.COMMITLINE_START}<g fill="none" stroke="#000000" stroke-width="40" stroke-linecap="round" stroke-linejoin="round">${TrayBuilderTests.COMMITLINE_GLYPH}</svg>`,
      built);
  }

  @TestMethod
  public async drawsTheWholeIconOnItsTileForWindowsAndLinuxWhenIdle(): Promise<void> {
    const source = await readFile(AppIcons.fileOf(App.Commitline), "utf8");

    Assert.areEqual(new IconBuilder().build(App.Commitline, source), new TrayBuilder().build(App.Commitline, source, TrayState.Idle, TrayStyle.Tile));
  }

  @TestMethod
  public async widensEachIconsOwnStrokeByAQuarterInATemplate(): Promise<void> {
    const built = new TrayBuilder().build(App.Commander, await readFile(AppIcons.fileOf(App.Commander), "utf8"), TrayState.Idle, TrayStyle.Template);

    Assert.isTrue(built.includes(" stroke-width=\"30\" "));
    Assert.isFalse(built.includes(" stroke-width=\"24\" "));
  }

  @TestMethod
  public async shrinksAGlyphWiderThanTheTemplatesAreaToFitItAndLeavesTheOthersAsTheyAre(): Promise<void> {
    const browser = new TrayBuilder().build(App.Browser, await readFile(AppIcons.fileOf(App.Browser), "utf8"), TrayState.Idle, TrayStyle.Template);

    Assert.isTrue(browser.includes("><g transform=\"translate(256 256) scale(0.9864) translate(-256 -256)\"><g fill=\"#000000\"><path "), browser);
    for (const app of Object.values(App).filter(t => t !== App.Browser)) {
      const built = new TrayBuilder().build(app, await readFile(AppIcons.fileOf(app), "utf8"), TrayState.Idle, TrayStyle.Template);

      Assert.isFalse(built.includes(" scale("), app);
    }
  }

  @TestMethod
  public async marksUnreadOnTheTileWithAWhiteDotInsideItsTopRightCornerCuttingTheGlyphButNotTheTileAwayAroundIt(): Promise<void> {
    const built = new TrayBuilder().build(App.Commitline, await readFile(AppIcons.fileOf(App.Commitline), "utf8"), TrayState.Unread, TrayStyle.Tile);

    Assert.areEqual(
      `${TrayBuilderTests.COMMITLINE_TILE_START}${TrayBuilderTests.TILE_GAPS_START}<circle cx="400" cy="112" r="112" fill="#000000"/>${TrayBuilderTests.GAPS_END}`
        + `${TrayBuilderTests.WHITE_GROUP}${TrayBuilderTests.COMMITLINE_GLYPH}</g><circle cx="400" cy="112" r="80" fill="#ffffff"/></svg>`,
      built);
  }

  @TestMethod
  public async marksRunningOnTheTileWithAWhiteRingInsideItsBottomRightCorner(): Promise<void> {
    const built = new TrayBuilder().build(App.Commitline, await readFile(AppIcons.fileOf(App.Commitline), "utf8"), TrayState.Running, TrayStyle.Tile);

    Assert.areEqual(
      `${TrayBuilderTests.COMMITLINE_TILE_START}${TrayBuilderTests.TILE_GAPS_START}<circle cx="400" cy="400" r="112" fill="#000000"/>${TrayBuilderTests.GAPS_END}`
        + `${TrayBuilderTests.WHITE_GROUP}${TrayBuilderTests.COMMITLINE_GLYPH}</g><circle cx="400" cy="400" r="56" fill="none" stroke="#ffffff" stroke-width="48"/></svg>`,
      built);
  }

  @TestMethod
  public async marksUnreadInATemplateWithABlackDotAtTheTopRightCuttingTheGlyphAwayAroundIt(): Promise<void> {
    const built = new TrayBuilder().build(App.Commitline, await readFile(AppIcons.fileOf(App.Commitline), "utf8"), TrayState.Unread, TrayStyle.Template);

    Assert.areEqual(
      `${TrayBuilderTests.COMMITLINE_START}${TrayBuilderTests.GLYPH_GAPS_START}<circle cx="356" cy="156" r="80" fill="#000000"/>${TrayBuilderTests.GAPS_END}`
        + `<g fill="none" stroke="#000000" stroke-width="40" stroke-linecap="round" stroke-linejoin="round">${TrayBuilderTests.COMMITLINE_GLYPH}</g>`
        + "<circle cx=\"356\" cy=\"156\" r=\"60\" fill=\"#000000\"/></svg>",
      built);
  }

  @TestMethod
  public async marksRunningInATemplateWithABlackRingAtTheBottomRight(): Promise<void> {
    const built = new TrayBuilder().build(App.Commitline, await readFile(AppIcons.fileOf(App.Commitline), "utf8"), TrayState.Running, TrayStyle.Template);

    Assert.areEqual(
      `${TrayBuilderTests.COMMITLINE_START}${TrayBuilderTests.GLYPH_GAPS_START}<circle cx="346" cy="346" r="90" fill="#000000"/>${TrayBuilderTests.GAPS_END}`
        + `<g fill="none" stroke="#000000" stroke-width="40" stroke-linecap="round" stroke-linejoin="round">${TrayBuilderTests.COMMITLINE_GLYPH}</g>`
        + "<circle cx=\"346\" cy=\"346\" r=\"50\" fill=\"none\" stroke=\"#000000\" stroke-width=\"40\"/></svg>",
      built);
  }

  @TestMethod
  public async marksBothWithTheDotAndTheRing(): Promise<void> {
    const source = await readFile(AppIcons.fileOf(App.TeamRun), "utf8");
    const tile = new TrayBuilder().build(App.TeamRun, source, TrayState.Both, TrayStyle.Tile);
    const template = new TrayBuilder().build(App.TeamRun, source, TrayState.Both, TrayStyle.Template);

    Assert.isTrue(tile.includes(`${TrayBuilderTests.TILE_GAPS_START}<circle cx="400" cy="112" r="112" fill="#000000"/>`
      + `<circle cx="400" cy="400" r="112" fill="#000000"/>${TrayBuilderTests.GAPS_END}`));
    Assert.isTrue(tile.endsWith("</g><circle cx=\"400\" cy=\"112\" r=\"80\" fill=\"#ffffff\"/>"
      + "<circle cx=\"400\" cy=\"400\" r=\"56\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"48\"/></svg>"));
    Assert.isTrue(template.includes(`${TrayBuilderTests.GLYPH_GAPS_START}<circle cx="356" cy="156" r="80" fill="#000000"/>`
      + `<circle cx="346" cy="346" r="90" fill="#000000"/>${TrayBuilderTests.GAPS_END}`));
  }

  @TestMethod
  public async buildsEveryAppsTemplateWithNoTileAndOnlyBlack(): Promise<void> {
    for (const app of Object.values(App)) {
      const built = new TrayBuilder().build(app, await readFile(AppIcons.fileOf(app), "utf8"), TrayState.Idle, TrayStyle.Template);

      Assert.isFalse(built.includes(AppIcons.colourOf(app)), app);
      Assert.isFalse(built.includes("#ffffff"), app);
      Assert.isTrue(built.includes("=\"#000000\""), app);
    }
  }

  @TestMethod
  public refusesASourceTheIconBuilderRefuses(): void {
    const failure = Assert.throws(() => new TrayBuilder().build(App.TeamRun, "<svg/>", TrayState.Idle, TrayStyle.Tile), BrandException);

    Assert.isTrue(failure.message.startsWith("The TeamRun icon's source must start with"));
  }
}
