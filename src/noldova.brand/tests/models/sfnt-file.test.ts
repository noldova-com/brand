/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException, SfntFile, SfntTable } from "@noldova/brand";

@TestClass
export class SfntFileTests {
  private static readonly OTTO: number = 0x4f54544f;

  @TestMethod
  public sumsBigEndianWordsPaddingTheLastWithZerosModuloTwoToThe32(): void {
    Assert.areEqual(0x02000001, SfntFile.checksumOf(new Uint8Array([0, 0, 0, 1, 2])));
    Assert.areEqual(0xfffffffe, SfntFile.checksumOf(new Uint8Array(8).fill(0xff)));
    Assert.areEqual(0, SfntFile.checksumOf(new Uint8Array(0)));
  }

  @TestMethod
  public writesItsTablesSortedByTagEachPaddedToFourBytesWithItsChecksumAndOffset(): void {
    const cmap = new Uint8Array([1, 2, 3]);
    const name = new Uint8Array([4, 5, 6, 7, 8]);
    const bytes = new SfntFile(SfntFileTests.OTTO, [new SfntTable("name", name), new SfntTable("cmap", cmap)]).toBytes();
    const view = new DataView(bytes.buffer);

    Assert.areEqual("1330926671 2 32 1 0", [view.getUint32(0), view.getUint16(4), view.getUint16(6), view.getUint16(8), view.getUint16(10)].join(" "));
    Assert.areEqual(SfntFileTests.record("cmap", SfntFile.checksumOf(cmap), 44, 3), SfntFileTests.recordAt(bytes, 0));
    Assert.areEqual(SfntFileTests.record("name", SfntFile.checksumOf(name), 48, 5), SfntFileTests.recordAt(bytes, 1));
    Assert.areEqual(56, bytes.length);
    Assert.areEqual("1,2,3,0,4,5,6,7,8,0,0,0", [...bytes.subarray(44)].join(","));
  }

  @TestMethod
  public writesAFileWithNoTablesAsItsHeaderAlone(): void {
    const bytes = new SfntFile(SfntFileTests.OTTO, []).toBytes();

    Assert.areEqual("79,84,84,79,0,0,0,0,0,0,0,0", [...bytes].join(","));
  }

  @TestMethod
  public setsTheSearchFieldsOfAFileWhoseTableCountIsNoPowerOfTwo(): void {
    const tables = ["cmap", "head", "name"].map(t => new SfntTable(t, new Uint8Array(54)));
    const view = new DataView(new SfntFile(SfntFileTests.OTTO, tables).toBytes().buffer);

    Assert.areEqual("3 32 1 16", [view.getUint16(4), view.getUint16(6), view.getUint16(8), view.getUint16(10)].join(" "));
  }

  @TestMethod
  public setsTheHeadsChecksumAdjustmentSoTheWholeFileSumsToTheMagicNumberAndChecksumsTheHeadWithoutIt(): void {
    const head = new Uint8Array(54).fill(7);
    const bytes = new SfntFile(SfntFileTests.OTTO, [new SfntTable("head", head), new SfntTable("cmap", new Uint8Array([9]))]).toBytes();
    const zeroed = head.slice();
    zeroed.fill(0, 8, 12);

    Assert.areEqual(0xb1b0afba, SfntFile.checksumOf(bytes));
    Assert.areEqual(SfntFile.checksumOf(zeroed), new DataView(bytes.buffer).getUint32(12 + 16 + 4));
    Assert.areEqual(7, head[8]);
  }

  @TestMethod
  public readsBackTheTablesItWrote(): void {
    const font = new SfntFile(SfntFileTests.OTTO, [new SfntTable("name", new Uint8Array([4, 5])), new SfntTable("cmap", new Uint8Array([1, 2, 3]))]);

    const read = SfntFile.read(font.toBytes());

    Assert.areEqual(SfntFileTests.OTTO, read.version);
    Assert.areEqual("cmap 1,2,3; name 4,5", read.tables.map(t => `${t.tag} ${[...t.data].join(",")}`).join("; "));
  }

  @TestMethod
  public addsATableOrReplacesTheOneOfItsTag(): void {
    const font = new SfntFile(SfntFileTests.OTTO, [new SfntTable("name", new Uint8Array([1]))]);

    const added = font.withTable(new SfntTable("GPOS", new Uint8Array([2])));
    const replaced = added.withTable(new SfntTable("name", new Uint8Array([3])));

    Assert.areEqual("GPOS 2; name 3", replaced.tables.map(t => `${t.tag} ${[...t.data].join(",")}`).join("; "));
    Assert.areEqual(1, font.tables.length);
  }

  @TestMethod
  public patchesBytesInsideATableAndLeavesTheOriginalAsItWas(): void {
    const head = new Uint8Array(54);
    const font = new SfntFile(SfntFileTests.OTTO, [new SfntTable("head", head)]);

    const bold = font.patched("head", 44, [0, 1]);

    Assert.areEqual("0,1", [...bold.tableOf("head").data.subarray(44, 46)].join(","));
    Assert.areEqual(0, head[45]);
  }

  @TestMethod
  public refusesAPatchPastTheTablesEndOrOfATableItLacks(): void {
    const font = new SfntFile(SfntFileTests.OTTO, [new SfntTable("head", new Uint8Array(54))]);

    Assert.areEqual(
      "A patch at 53 runs past the end of the \"head\" table, 54 bytes long.",
      Assert.throws(() => font.patched("head", 53, [0, 1]), BrandException).message);
    Assert.areEqual(
      "A patch at -1 runs past the end of the \"head\" table, 54 bytes long.",
      Assert.throws(() => font.patched("head", -1, [0]), BrandException).message);
    Assert.areEqual("The font has no \"post\" table.", Assert.throws(() => font.patched("post", 0, [0]), BrandException).message);
  }

  @TestMethod
  public refusesBytesWhoseHeaderDirectoryOrTableRunsPastTheirEnd(): void {
    const bytes = new SfntFile(SfntFileTests.OTTO, [new SfntTable("cmap", new Uint8Array(8))]).toBytes();

    for (const cut of [bytes.subarray(0, 8), bytes.subarray(0, 20), bytes.subarray(0, 32)])
      Assert.areEqual(
        `The ${cut.length} bytes are not an OpenType font: its table directory or a table runs past the end.`,
        Assert.throws(() => SfntFile.read(cut), BrandException).message);
  }

  @TestMethod
  public refusesATagThatIsNotFourOneByteCharacters(): void {
    for (const tag of ["CFF", "GPOS2", "\u4e00abc"])
      Assert.areEqual(
        `"${tag}" is not a table tag: a tag is four characters of one byte each.`,
        Assert.throws(() => new SfntFile(SfntFileTests.OTTO, [new SfntTable(tag, new Uint8Array(4))]).toBytes(), BrandException).message);
  }

  private static record(tag: string, checksum: number, offset: number, length: number): string {
    return `${tag} ${checksum} ${offset} ${length}`;
  }

  private static recordAt(bytes: Uint8Array, index: number): string {
    const view = new DataView(bytes.buffer);
    const at = 12 + 16 * index;
    return SfntFileTests.record(String.fromCharCode(...bytes.subarray(at, at + 4)), view.getUint32(at + 4), view.getUint32(at + 8), view.getUint32(at + 12));
  }
}
