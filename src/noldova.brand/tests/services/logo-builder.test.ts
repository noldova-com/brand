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
import { Background, BrandException, Logo, LogoBuilder, Logos } from "@noldova/brand";

@TestClass
export class LogoBuilderTests {
  @TestMethod
  public async holdsOneSourceForEachLogoInLogos(): Promise<void> {
    const sources = (await readdir("logos")).sort();

    Assert.areEqual(
      JSON.stringify(["commitline-wordmark.svg", "noldova-wordmark.svg", "teamrun-wordmark.svg"]),
      JSON.stringify(sources));
  }

  @TestMethod
  public async shipsEachLogoOnEachBackgroundAsItsSourceBuilds(): Promise<void> {
    for (const logo of Object.values(Logo)) {
      const source = await readFile(Logos.sourceOf(logo), "utf8");
      for (const background of Object.values(Background)) {
        const file = Logos.fileOf(logo, background);
        const shipped = await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/${file}`)), "utf8");

        Assert.areEqual(new LogoBuilder().build(logo, background, source), shipped, file);
        Assert.isTrue(shipped.includes(`"${Logos.inkOn(background)}"`), file);
        Assert.isFalse(shipped.includes("currentColor"), file);
      }
    }
  }

  @TestMethod
  public drawsTheLogoInEachBackgroundsInkAndRemovesTheSpaceBetweenTags(): void {
    const source = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\" fill=\"none\">\n  <title>TeamRun</title>\n  <path fill=\"currentColor\" d=\"M1 2\"/>\n</svg>\n";
    const builder = new LogoBuilder();

    Assert.areEqual(
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\" fill=\"none\"><title>TeamRun</title><path fill=\"#ffffff\" d=\"M1 2\"/></svg>",
      builder.build(Logo.TeamRunWordmark, Background.Dark, source));
    Assert.areEqual(
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\" fill=\"none\"><title>TeamRun</title><path fill=\"#3b3b3b\" d=\"M1 2\"/></svg>",
      builder.build(Logo.TeamRunWordmark, Background.Light, source));
  }

  @TestMethod
  public refusesASourceThatIsNotAnSvgWithAViewBox(): void {
    const failure = Assert.throws(
      () => new LogoBuilder().build(Logo.NoldovaWordmark, Background.Dark, "<svg width=\"10\"><title>Noldova</title></svg>"),
      BrandException);

    Assert.areEqual(
      "The noldova-wordmark logo's source must start with <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\" and hold <title>Noldova</title>.",
      failure.message);
  }

  @TestMethod
  public refusesASourceWithoutItsTitle(): void {
    const failure = Assert.throws(
      () => new LogoBuilder().build(Logo.CommitlineWordmark, Background.Light, "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><title>TeamRun</title></svg>"),
      BrandException);

    Assert.areEqual(
      "The commitline-wordmark logo's source must start with <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\" and hold <title>Commitline</title>.",
      failure.message);
  }

  @TestMethod
  public refusesASourceDrawnInAColourOfItsOwn(): void {
    const failure = Assert.throws(
      () => new LogoBuilder().build(
        Logo.NoldovaWordmark,
        Background.Dark,
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><title>Noldova</title><path stroke=\"#404040\" d=\"M1 2\"/></svg>"),
      BrandException);

    Assert.areEqual(
      "The noldova-wordmark logo's source uses \"#404040\": a logo is drawn in currentColor alone, or none, so the build gives each background its colour.",
      failure.message);
  }
}
