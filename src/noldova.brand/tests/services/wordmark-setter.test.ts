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
import { BrandException, Logo, Logos, NoldovaIcon, NoldovaSansRounded, WordmarkSetter, Wordmarks } from "@noldova/brand";

@TestClass
export class WordmarkSetterTests {
  @TestMethod
  public async holdsEachWordmarkSourceAsTheFontSetsIt(): Promise<void> {
    const setter = new WordmarkSetter(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
    for (const logo of Object.values(Logo))
      Assert.areEqual(setter.build(logo), await readFile(Logos.sourceOf(logo), "utf8"), Logos.sourceOf(logo));
  }

  @TestMethod
  public async holdsTheNoldovaIconSourceAsTheFontSetsIt(): Promise<void> {
    const setter = new WordmarkSetter(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));

    Assert.areEqual(setter.buildNoldovaIcon(), await readFile(NoldovaIcon.file, "utf8"));
  }

  @TestMethod
  public setsTheNoldovaIconsN216UnitsTallCentredOnItsTileInsideItsEdge(): void {
    const setter = new WordmarkSetter(WordmarkSetterTests.blocks());

    const source = setter.buildNoldovaIcon();

    Assert.isTrue(source.startsWith([
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"Noldova\">",
      "  <rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#ffffff\"/>",
      `  ${NoldovaIcon.edgeAt(512)}`,
      "  <path fill=\"#3b3b3b\" d=\"M"].join("\n")));
    Assert.isTrue(source.endsWith("Z\"/>\n</svg>\n"));
    const numbers = (/ d="([^"]*)"/u.exec(source)?.[1] ?? String.empty).split(/[A-Z ]/u).filter(t => t.length > 0).map(Number);
    const xs = numbers.filter((_, index) => index % 2 === 0);
    const ys = numbers.filter((_, index) => index % 2 === 1);
    Assert.areEqual("241.165 270.835 148 364", [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)].join(" "));
  }

  @TestMethod
  public refusesTheNoldovaIconWhenTheFontDrawsNoN(): void {
    const setter = new WordmarkSetter(WordmarkSetterTests.fontOf(["I"]));

    Assert.areEqual(
      "Noldova Sans Rounded has no \"N\"; it draws I.",
      Assert.throws(() => setter.buildNoldovaIcon(), BrandException).message);
  }

  @TestMethod
  public drawsOneCurrentColourPathTitledWithTheName(): void {
    const setter = new WordmarkSetter(WordmarkSetterTests.blocks());

    const source = setter.build(Logo.TeamRunWordmark);

    Assert.isTrue(source.startsWith("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 56.203 "));
    Assert.isTrue(source.includes(" 201.396\" role=\"img\" aria-label=\"TeamRun\"><title>TeamRun</title><path fill=\"currentColor\" d=\"M"));
    Assert.isTrue(source.endsWith("Z\"/></svg>\n"));
    Assert.areEqual(7, source.split("M").length - 1);
  }

  @TestMethod
  public placesEachLetterItsGapAfterTheInkBeforeItAndEndsTheViewBoxAtTheLastInk(): void {
    const setter = new WordmarkSetter(WordmarkSetterTests.blocks());
    const scale = Wordmarks.capHeight / 728;
    const gaps = Wordmarks.layoutOf(Logo.NoldovaWordmark).letters.reduce((sum, letter) => sum + letter.gap, 0);

    const source = setter.build(Logo.NoldovaWordmark);

    Assert.isTrue(source.includes(`viewBox="0 0 ${Number((7 * 100 * scale + gaps).toFixed(3))} 197.396"`));
  }

  @TestMethod
  public refusesAWordmarkWhoseLetterTheFontDoesNotDraw(): void {
    const setter = new WordmarkSetter(WordmarkSetterTests.fontOf(["I"]));

    Assert.areEqual(
      "Noldova Sans Rounded has no \"N\"; it draws I.",
      Assert.throws(() => setter.build(Logo.NoldovaWordmark), BrandException).message);
  }

  private static blocks(): NoldovaSansRounded {
    return WordmarkSetterTests.fontOf(["C", "D", "E", "I", "L", "M", "N", "O", "R", "T", "U", "V"]);
  }

  private static fontOf(letters: readonly string[]): NoldovaSansRounded {
    const glyphs = letters.map(t => `"${t}": {"advance": 100, "contours": [[[0, 0], [100, 0], [100, 728], [0, 728]]]}`).join(", ");
    return new NoldovaSansRounded(`{"unitsPerEm": 1000, "ascender": 969, "descender": -241, "capHeight": 728, "xHeight": 546, "glyphs": {${glyphs}}, "kerning": []}`);
  }
}
