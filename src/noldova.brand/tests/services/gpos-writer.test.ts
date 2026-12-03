/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, GposWriter, KerningPair } from "@noldova/brand";

@TestClass
export class GposWriterTests {
  @TestMethod
  public writesOneKernFeatureForTheDefaultAndLatinScripts(): void {
    const table = new GposWriter().write([new KerningPair("T", "o", -61)], new Map([["T", 1], ["o", 2]]));
    const view = new DataView(table.data.buffer);
    const scripts = view.getUint16(4);
    const features = view.getUint16(6);

    Assert.areEqual("GPOS", table.tag);
    Assert.areEqual("1 0 10", [view.getUint16(0), view.getUint16(2), scripts].join(" "));
    Assert.areEqual("2 DFLT latn", [view.getUint16(scripts), GposWriterTests.tagAt(table.data, scripts + 2), GposWriterTests.tagAt(table.data, scripts + 8)].join(" "));
    for (const record of [0, 1]) {
      const script = scripts + view.getUint16(scripts + 6 + 6 * record);
      const langSys = script + view.getUint16(script);
      Assert.areEqual("0 65535 1 0", [view.getUint16(langSys), view.getUint16(langSys + 2), view.getUint16(langSys + 4), view.getUint16(langSys + 6)].join(" "));
    }
    const feature = features + view.getUint16(features + 6);
    Assert.areEqual("1 kern 0 1 0", [view.getUint16(features), GposWriterTests.tagAt(table.data, features + 2), view.getUint16(feature), view.getUint16(feature + 2), view.getUint16(feature + 4)].join(" "));
  }

  @TestMethod
  public writesEachPairAsAnAdjustmentOfTheFirstGlyphsAdvanceSortedByGlyph(): void {
    const kerning = [new KerningPair("V", "o", -40), new KerningPair("T", "o", -61), new KerningPair("T", "a", -55), new KerningPair("L", "T", -98)];
    const ids = new Map([["L", 7], ["T", 3], ["V", 5], ["a", 9], ["o", 8]]);

    const table = new GposWriter().write(kerning, ids);

    Assert.areEqual(JSON.stringify(["3 8 -61", "3 9 -55", "5 8 -40", "7 3 -98"]), JSON.stringify(GposWriterTests.pairsOf(table.data).flat()));
  }

  @TestMethod
  public splitsThePairsIntoSubtablesUnderTheBudgetEachReachedThroughAnExtension(): void {
    const kerning: KerningPair[] = [];
    const ids = new Map<string, number>();
    for (let first = 0; first < 200; first++)
      for (let second = 0; second < 80; second++) {
        ids.set(`l${first}`, first);
        ids.set(`r${second}`, 1000 + second);
        kerning.push(new KerningPair(`l${first}`, `r${second}`, second - 40));
      }

    const table = new GposWriter().write(kerning, ids);
    const subtables = GposWriterTests.pairsOf(table.data);

    Assert.areEqual(60000, GposWriter.subtableBudget);
    Assert.areEqual(2, subtables.length);
    Assert.isTrue(GposWriterTests.subtableSizes(table.data).every(t => t <= 60000));
    Assert.areEqual(16000, subtables.flat().length);
    Assert.areEqual("0 1000 -40", subtables.flat()[0]);
    Assert.areEqual("199 1079 39", subtables.flat().at(-1));
  }

  @TestMethod
  public refusesNoPairsAPairWithoutAGlyphAndAValueBeyondSixteenBits(): void {
    const ids = new Map([["T", 1], ["o", 2]]);
    const writer = new GposWriter();

    Assert.areEqual("A GPOS table needs at least one kerning pair.", Assert.throws(() => writer.write([], ids), BrandException).message);
    Assert.areEqual(
      "The font kerns \"T\" and \"a\", but it has no glyph for one of them.",
      Assert.throws(() => writer.write([new KerningPair("T", "a", -55)], ids), BrandException).message);
    Assert.areEqual("40000 doesn't fit a font file's int16.", Assert.throws(() => writer.write([new KerningPair("T", "o", 40000)], ids), BrandException).message);
    Assert.areEqual("-0.5 doesn't fit a font file's int16.", Assert.throws(() => writer.write([new KerningPair("T", "o", -0.5)], ids), BrandException).message);
    Assert.areEqual("70000 doesn't fit a font file's uint16.", Assert.throws(() => writer.write([new KerningPair("T", "o", -1)], new Map([["T", 70000], ["o", 2]])), BrandException).message);
  }

  @TestMethod
  public refusesAGlyphThatKernsAgainstMoreGlyphsThanOneSubtableHolds(): void {
    const ids = new Map<string, number>([["T", 1]]);
    const kerning = Array.from({ length: 15000 }, (_, index) => {
      ids.set(`r${index}`, 2 + index);
      return new KerningPair("T", `r${index}`, -1);
    });

    Assert.areEqual(
      "Glyph 1 kerns against 15000 glyphs, more than one GPOS subtable holds.",
      Assert.throws(() => new GposWriter().write(kerning, ids), BrandException).message);
  }

  private static tagAt(data: Uint8Array, at: number): string {
    return String.fromCharCode(...data.subarray(at, at + 4));
  }

  private static subtableStarts(data: Uint8Array): number[] {
    const view = new DataView(data.buffer);
    const lookupList = view.getUint16(8);
    const lookup = lookupList + view.getUint16(lookupList + 2);
    Assert.areEqual("1 9 0", [view.getUint16(lookupList), view.getUint16(lookup), view.getUint16(lookup + 2)].join(" "));
    return Array.from({ length: view.getUint16(lookup + 4) }, (_, index) => {
      const extension = lookup + view.getUint16(lookup + 6 + 2 * index);
      Assert.areEqual("1 2", [view.getUint16(extension), view.getUint16(extension + 2)].join(" "));
      return extension + view.getUint32(extension + 4);
    });
  }

  private static subtableSizes(data: Uint8Array): number[] {
    const starts = GposWriterTests.subtableStarts(data);
    return starts.map((start, index) => (starts[index + 1] ?? data.length) - start);
  }

  private static pairsOf(data: Uint8Array): string[][] {
    const view = new DataView(data.buffer);
    return GposWriterTests.subtableStarts(data).map(start => {
      const coverage = start + view.getUint16(start + 2);
      Assert.areEqual("1 4 0 1", [view.getUint16(start), view.getUint16(start + 4), view.getUint16(start + 6), view.getUint16(coverage)].join(" "));
      return Array.from({ length: view.getUint16(start + 8) }, (_, set) => {
        const first = view.getUint16(coverage + 4 + 2 * set);
        const pairSet = start + view.getUint16(start + 10 + 2 * set);
        return Array.from({ length: view.getUint16(pairSet) }, (_, pair) =>
          `${first} ${view.getUint16(pairSet + 2 + 4 * pair)} ${view.getInt16(pairSet + 4 + 4 * pair)}`);
      }).flat();
    });
  }
}
