/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */


import { readFile } from "node:fs/promises";

import "@noldova/context.core";
import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { App, AppIcons, Background, BrandException, GlyphBuilder, IconBuilder } from "@noldova/brand";

@TestClass
export class GlyphBuilderTests {
  private static readonly COMMITLINE_SHAPES: string = "<circle cx=\"216\" cy=\"184\" r=\"28\"/><circle cx=\"320\" cy=\"184\" r=\"28\"/><circle cx=\"216\" cy=\"328\" r=\"28\"/>"
    + "<path d=\"M216 212V300M320 212v8c0 40-104 30-104 70\"/></g></svg>";
  private static readonly PAINT: RegExp = /\s(?:fill|stroke)="[^"]*"/gu;

  @TestMethod
  public async drawsCommitlinesGlyphAloneInTheDarkInkForALightBackgroundInABoxAroundItsStrokes(): Promise<void> {
    const built = new GlyphBuilder().build(App.Commitline, Background.Light, await readFile(AppIcons.fileOf(App.Commitline), "utf8"));

    Assert.areEqual(
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"172 140 192 232\" role=\"img\" aria-label=\"Commitline\">"
        + `<g fill="none" stroke="#3b3b3b" stroke-width="32" stroke-linecap="round" stroke-linejoin="round">${GlyphBuilderTests.COMMITLINE_SHAPES}`,
      built);
  }

  @TestMethod
  public async drawsItInWhiteForADarkBackground(): Promise<void> {
    const built = new GlyphBuilder().build(App.Commitline, Background.Dark, await readFile(AppIcons.fileOf(App.Commitline), "utf8"));

    Assert.areEqual(
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"172 140 192 232\" role=\"img\" aria-label=\"Commitline\">"
        + `<g fill="none" stroke="#ffffff" stroke-width="32" stroke-linecap="round" stroke-linejoin="round">${GlyphBuilderTests.COMMITLINE_SHAPES}`,
      built);
  }

  @TestMethod
  public async boxesEachAppsGlyphAtTheEdgesOfItsStrokes(): Promise<void> {
    const boxes = new Map<App, string>([
      [App.TeamRun, "105 151 302 210"],
      [App.Commitline, "172 140 192 232"],
      [App.Desktop, "124 148 264 216"],
      [App.Terminal, "140 168 232 176"],
      [App.Commander, "128 134 256 244"],
      [App.Browser, "128 128 256 256"]
    ]);
    Assert.areEqual(Object.values(App).length, boxes.size);
    for (const [app, box] of boxes) {
      const built = new GlyphBuilder().build(app, Background.Light, await readFile(AppIcons.fileOf(app), "utf8"));

      Assert.isTrue(built.includes(` viewBox="${box}" `), app);
    }
  }

  @TestMethod
  public async drawsEachAppsGlyphWithItsTileIconsOwnShapesAndNoTile(): Promise<void> {
    for (const app of Object.values(App)) {
      const source = await readFile(AppIcons.fileOf(app), "utf8");
      const icon = new IconBuilder().build(app, source).replace(/^<svg[^>]*><rect[^>]*>/u, String.empty);
      for (const background of Object.values(Background)) {
        const glyph = new GlyphBuilder().build(app, background, source).replace(/^<svg[^>]*>/u, String.empty);

        Assert.areEqual(icon.replace(GlyphBuilderTests.PAINT, String.empty), glyph.replace(GlyphBuilderTests.PAINT, String.empty), `${app} ${background}`);
      }
    }
  }

  @TestMethod
  public async refusesASourceTheIconBuilderRefuses(): Promise<void> {
    const source = (await readFile(AppIcons.fileOf(App.Commitline), "utf8")).replace("#0c8a76", "#3b5bdb");

    Assert.throws(() => new GlyphBuilder().build(App.Commitline, Background.Light, source), BrandException);
  }

  @TestMethod
  public async refusesAGlyphWhoseExtentItCannotMeasure(): Promise<void> {
    const source = (await readFile(AppIcons.fileOf(App.Terminal), "utf8")).replace("M276 328H356", "M276 328Q300 300 356 328");
    const failure = Assert.throws(() => new GlyphBuilder().build(App.Terminal, Background.Dark, source), BrandException);

    Assert.isTrue(failure.message.startsWith("The Terminal icon's glyph has a path command Q,"));
  }
}
