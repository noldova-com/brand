/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, Glyph, NoldovaSansRounded, NoldovaSansRoundedFiles, SfntFile, SfntTable } from "@noldova/brand";

@TestClass
export class NoldovaSansRoundedFilesTests {
  private static readonly STEM: string = "{\"advance\": 150, \"contours\": [[[0, 0], [150, 0], [150, 700], [0, 700]]]}";

  @TestMethod
  public namesTheFontAndItsFilesAsThePackageShipsThem(): void {
    Assert.areEqual(
      "Noldova Sans Rounded|Bold|Version 1.000|Noldova|700|32|1796169600|https://openfontlicense.org",
      [NoldovaSansRoundedFiles.familyName, NoldovaSansRoundedFiles.styleName, NoldovaSansRoundedFiles.version, NoldovaSansRoundedFiles.manufacturer,
        NoldovaSansRoundedFiles.weight, NoldovaSansRoundedFiles.boldSelection, NoldovaSansRoundedFiles.created, NoldovaSansRoundedFiles.licenceUrl].join("|"));
    Assert.areEqual(
      "fonts|fonts/noldova-sans-rounded-bold.otf|fonts/noldova-sans-rounded-bold.woff2|fonts/OFL.txt|fonts/noldova-sans-rounded/OFL.txt",
      [NoldovaSansRoundedFiles.folder, NoldovaSansRoundedFiles.otfFile, NoldovaSansRoundedFiles.woff2File, NoldovaSansRoundedFiles.licenceFile,
        NoldovaSansRoundedFiles.licenceSource].join("|"));
    Assert.isTrue(NoldovaSansRoundedFiles.copyright.includes("The Inter Project Authors") && NoldovaSansRoundedFiles.copyright.includes("Noldova"));
    Assert.isTrue(NoldovaSansRoundedFiles.licence.includes("SIL Open Font License, Version 1.1"));
  }

  @TestMethod
  public holdsNotdefFirstThenEachCharacterInCodePointOrderNamedAfterItsCodePoint(): void {
    const files = NoldovaSansRoundedFilesTests.files(`"\u20ac": ${NoldovaSansRoundedFilesTests.STEM}, "A": ${NoldovaSansRoundedFilesTests.STEM}`);

    const glyphs = files.glyphs;

    Assert.areEqual(".notdef uni0041 uni20AC", glyphs.map(t => t.name).join(" "));
    Assert.areEqual("|65|8364", glyphs.map(t => t.codePoints.join(",")).join("|"));
    Assert.areEqual("600 150 150", glyphs.map(t => t.advance).join(" "));
  }

  @TestMethod
  public drawsNotdefAsABoxAsTallAsTheCapitalsWithAHollowInside(): void {
    const [notdef] = NoldovaSansRoundedFilesTests.files(`"A": ${NoldovaSansRoundedFilesTests.STEM}`).glyphs;

    const contours = notdef?.glyph.contours ?? [];

    Assert.areEqual("350000 -183600", contours.map(t => Glyph.areaOf(t)).join(" "));
    Assert.areEqual("50 550", [notdef?.glyph.left, notdef?.glyph.right].join(" "));
  }

  @TestMethod
  public refusesACharacterThatIsNotOneCodePoint(): void {
    for (const character of ["", "AB"]) {
      const files = NoldovaSansRoundedFilesTests.files(`"${character}": ${NoldovaSansRoundedFilesTests.STEM}`);

      Assert.areEqual(`A glyph in a font file is named after one character of one code point, not "${character}".`,
        Assert.throws(() => files.glyphs, BrandException).message, character);
    }
  }

  @TestMethod
  public marksTheFileBoldGivesItItsCreatedDateAsModifiedAndAddsItsKerning(): void {
    const files = NoldovaSansRoundedFilesTests.files(`"A": ${NoldovaSansRoundedFilesTests.STEM}, "V": ${NoldovaSansRoundedFilesTests.STEM}`, "[[\"A\", \"V\", -50]]");
    const head = Uint8Array.from({ length: 54 }, (_, index) => index);
    const written = new SfntFile(0x4f54544f, [new SfntTable("head", head), new SfntTable("cmap", new Uint8Array(8).fill(7))]).toBytes();

    const finished = files.finish(written);

    const finishedHead = finished.tableOf("head").data;
    Assert.areEqual("0,1", [...finishedHead.subarray(44, 46)].join(","));
    Assert.areEqual([...head.subarray(20, 28)].join(","), [...finishedHead.subarray(28, 36)].join(","));
    Assert.areEqual("7,7,7,7,7,7,7,7", [...finished.tableOf("cmap").data].join(","));
    Assert.areEqual("GPOS cmap head", finished.tables.map(t => t.tag).join(" "));
  }

  @TestMethod
  public refusesBytesWithNoHeadTable(): void {
    const files = NoldovaSansRoundedFilesTests.files(`"A": ${NoldovaSansRoundedFilesTests.STEM}`);
    const written = new SfntFile(0x4f54544f, [new SfntTable("cmap", new Uint8Array(8))]).toBytes();

    Assert.throws(() => files.finish(written), BrandException);
  }

  private static files(glyphs: string, kerning: string = "[[\"A\", \"A\", -10]]"): NoldovaSansRoundedFiles {
    return new NoldovaSansRoundedFiles(new NoldovaSansRounded(
      `{"unitsPerEm": 1000, "ascender": 969, "descender": -241, "capHeight": 700, "xHeight": 500, "glyphs": {${glyphs}}, "kerning": ${kerning}}`));
  }
}
