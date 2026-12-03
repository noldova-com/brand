/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { brotliCompressSync, brotliDecompressSync } from "node:zlib";

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { SfntFile, SfntTable, Woff2Writer } from "@noldova/brand";

@TestClass
export class Woff2WriterTests {
  private static readonly OTTO: number = 0x4f54544f;

  @TestMethod
  public writesTheHeaderWithTheFontsFlavourSizesAndNoMetadata(): void {
    const font = Woff2WriterTests.font();

    const woff2 = new Woff2Writer(t => brotliCompressSync(t)).write(font);
    const view = new DataView(woff2.buffer);

    Assert.areEqual("wOF2", String.fromCharCode(...woff2.subarray(0, 4)));
    Assert.areEqual(Woff2WriterTests.OTTO, view.getUint32(4));
    Assert.areEqual(woff2.length, view.getUint32(8));
    Assert.areEqual(0, woff2.length % 4);
    Assert.areEqual("3 0", [view.getUint16(12), view.getUint16(14)].join(" "));
    Assert.areEqual(font.toBytes().length, view.getUint32(16));
    Assert.areEqual("1 0 0 0 0 0 0", [view.getUint16(24), view.getUint16(26), view.getUint32(28), view.getUint32(32), view.getUint32(36), view.getUint32(40), view.getUint32(44)].join(" "));
  }

  @TestMethod
  public marksGlyfAndLocaWithTheNullTransformVersionThreeAndEveryOtherTableWithVersionZero(): void {
    const font = new SfntFile(0x00010000, [
      new SfntTable("glyf", new Uint8Array(8)),
      new SfntTable("loca", new Uint8Array(4)),
      new SfntTable("cmap", new Uint8Array(8))
    ]);

    const woff2 = new Woff2Writer(t => brotliCompressSync(t)).write(font);

    Assert.areEqual("0,8,202,8,203,4", [...woff2.subarray(48, 54)].join(","));
  }

  @TestMethod
  public padsTheFileAfterItsCompressedDataToFourBytes(): void {
    const font = Woff2WriterTests.font();

    const lengths = [3, 5].map(length => new Woff2Writer(() => new Uint8Array(length)).write(font).length);

    Assert.areEqual("64 68", lengths.join(" "));
  }

  @TestMethod
  public listsEachTableByItsKnownIndexOrItsTagWithItsLengthInBase128AndNoTransform(): void {
    const woff2 = new Woff2Writer(t => brotliCompressSync(t)).write(Woff2WriterTests.font());

    Assert.areEqual("0,129,72,1,54,63,122,122,122,122,129,128,0", [...woff2.subarray(48, 61)].join(","));
  }

  @TestMethod
  public compressesTheTablesOfTheFontItWritesAsOneStreamWithNoPaddingBetweenThem(): void {
    const font = Woff2WriterTests.font();
    let input: Uint8Array = new Uint8Array(0);

    const woff2 = new Woff2Writer(t => {
      input = t;
      return brotliCompressSync(t);
    }).write(font);
    const compressed = new DataView(woff2.buffer).getUint32(20);
    const tables = SfntFile.read(font.toBytes()).tables;

    Assert.areEqual(200 + 54 + 16384, input.length);
    Assert.areEqual(JSON.stringify([...tables.flatMap(t => [...t.data])]), JSON.stringify([...input]));
    Assert.areEqual(JSON.stringify([...input]), JSON.stringify([...brotliDecompressSync(woff2.subarray(61, 61 + compressed))]));
    Assert.areEqual(0xb1b0afba, SfntFile.checksumOf(font.toBytes()));
    Assert.isTrue(tables.some(t => t.tag === "head" && t.data.subarray(8, 12).some(byte => byte !== 0)));
  }

  private static font(): SfntFile {
    return new SfntFile(Woff2WriterTests.OTTO, [
      new SfntTable("zzzz", new Uint8Array(16384).fill(3)),
      new SfntTable("head", new Uint8Array(54).fill(1)),
      new SfntTable("cmap", new Uint8Array(200).fill(2))
    ]);
  }
}
