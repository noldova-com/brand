/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

import opentype, { type Glyph as OpenTypeGlyph, type Path as OpenTypePath } from "opentype.js";

import type * as Brand from "../src/api/index.js";

export class FontFiles {
  private static readonly BOLD_STYLE: number = 0x0001;
  private static readonly BOLD_WEIGHT: number = 700;
  private static readonly CREATED: number = Date.UTC(2026, 11, 2) / 1000;
  private static readonly CREATED_AT: number = 20;
  private static readonly FOLDER: string = "fonts";
  private static readonly FS_SELECTION_BOLD: number = 0x20;
  private static readonly LICENCE: string = "fonts/noldova-sans-rounded/OFL.txt";
  private static readonly MAC_STYLE: number = 44;
  private static readonly MODIFIED_AT: number = 28;
  private static readonly NAME: string = "noldova-sans-rounded-bold";
  private static readonly NOTDEF_INSET: number = 80;
  private static readonly NOTDEF_MARGIN: number = 50;
  private static readonly NOTDEF_WIDTH: number = 600;

  public static async buildAsync(brand: typeof Brand, buildFolder: string): Promise<void> {
    const font = new brand.NoldovaSansRounded(await readFile(brand.NoldovaSansRounded.source, "utf8"));
    const glyphs = [FontFiles.notdef(font), ...font.characters.map(t => FontFiles.glyphOf(brand, font.fontGlyphOf(t)))];
    const glyphIds = new Map(font.characters.map((character, index) => [character, index + 1]));
    const file = new opentype.Font({
      familyName: "Noldova Sans Rounded",
      styleName: "Bold",
      unitsPerEm: font.unitsPerEm,
      ascender: font.ascender,
      descender: font.descender,
      glyphs,
      copyright: "Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter). Copyright (c) 2026 Noldova, for Noldova Sans Rounded, derived from Inter through Noldova Sans.",
      license: "This Font Software is licensed under the SIL Open Font License, Version 1.1.",
      licenseURL: "https://openfontlicense.org",
      version: "Version 1.000",
      manufacturer: "Noldova",
      weightClass: FontFiles.BOLD_WEIGHT,
      fsSelection: FontFiles.FS_SELECTION_BOLD,
      createdTimestamp: FontFiles.CREATED
    });
    const written = brand.SfntFile.read(new Uint8Array(file.toArrayBuffer()));
    const created = [...written.tableOf("head").data.subarray(FontFiles.CREATED_AT, FontFiles.MODIFIED_AT)];
    const sfnt = written
      .patched("head", FontFiles.MAC_STYLE, [0, FontFiles.BOLD_STYLE])
      .patched("head", FontFiles.MODIFIED_AT, created)
      .withTable(new brand.GposWriter().write(font.kerning, glyphIds));
    const woff2 = new brand.Woff2Writer(t => brotliCompressSync(t, {
      params: { [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT, [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY, [constants.BROTLI_PARAM_SIZE_HINT]: t.length }
    }));

    const folder = join(buildFolder, FontFiles.FOLDER);
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, `${FontFiles.NAME}.otf`), sfnt.toBytes());
    await writeFile(join(folder, `${FontFiles.NAME}.woff2`), woff2.write(sfnt));
    await copyFile(FontFiles.LICENCE, join(folder, "OFL.txt"));
  }

  private static glyphOf(brand: typeof Brand, glyph: Brand.FontGlyph): OpenTypeGlyph {
    const path = new opentype.Path();
    for (const contour of glyph.glyph.contours) {
      const [first] = contour;
      if (first === undefined)
        continue;

      path.moveTo(Math.round(first.start.x), Math.round(first.start.y));
      for (const segment of contour)
        if (segment instanceof brand.CurveSegment)
          path.curveTo(Math.round(segment.control1.x), Math.round(segment.control1.y), Math.round(segment.control2.x), Math.round(segment.control2.y),
            Math.round(segment.end.x), Math.round(segment.end.y));
        else
          path.lineTo(Math.round(segment.end.x), Math.round(segment.end.y));
      path.close();
    }

    const code = glyph.character.codePointAt(0) ?? 0;
    return new opentype.Glyph({ name: `uni${code.toString(16).toUpperCase().padStart(4, "0")}`, unicode: code, advanceWidth: glyph.advance, path });
  }

  private static notdef(font: Brand.NoldovaSansRounded): OpenTypeGlyph {
    const path = new opentype.Path();
    const left = FontFiles.NOTDEF_MARGIN;
    const right = FontFiles.NOTDEF_WIDTH - FontFiles.NOTDEF_MARGIN;
    const top = font.capHeight;
    const inset = FontFiles.NOTDEF_INSET;
    FontFiles.polygon(path, [[left, 0], [right, 0], [right, top], [left, top]]);
    FontFiles.polygon(path, [[left + inset, inset], [left + inset, top - inset], [right - inset, top - inset], [right - inset, inset]]);
    return new opentype.Glyph({ name: ".notdef", advanceWidth: FontFiles.NOTDEF_WIDTH, path });
  }

  private static polygon(path: OpenTypePath, corners: readonly (readonly [number, number])[]): void {
    corners.forEach(([x, y], index) => index === 0 ? path.moveTo(x, y) : path.lineTo(x, y));
    path.close();
  }
}
