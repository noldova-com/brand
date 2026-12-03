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

import "@noldova/context.core";
import opentype, { type Glyph as OpenTypeGlyph } from "opentype.js";

import type * as Brand from "../src/api/index.js";

export class FontFiles {
  public static async buildAsync(brand: typeof Brand, buildFolder: string): Promise<void> {
    const files = new brand.NoldovaSansRoundedFiles(new brand.NoldovaSansRounded(new TextDecoder().decode(await readFile(brand.NoldovaSansRounded.source))));
    const font = files.font;
    const written = new opentype.Font({
      familyName: brand.NoldovaSansRoundedFiles.familyName,
      styleName: brand.NoldovaSansRoundedFiles.styleName,
      unitsPerEm: font.unitsPerEm,
      ascender: font.ascender,
      descender: font.descender,
      glyphs: files.glyphs.map(t => FontFiles.glyphOf(brand, t)),
      copyright: brand.NoldovaSansRoundedFiles.copyright,
      license: brand.NoldovaSansRoundedFiles.licence,
      licenseURL: brand.NoldovaSansRoundedFiles.licenceUrl,
      version: brand.NoldovaSansRoundedFiles.version,
      manufacturer: brand.NoldovaSansRoundedFiles.manufacturer,
      weightClass: brand.NoldovaSansRoundedFiles.weight,
      fsSelection: brand.NoldovaSansRoundedFiles.boldSelection,
      createdTimestamp: brand.NoldovaSansRoundedFiles.created
    });
    const sfnt = files.finish(new Uint8Array(written.toArrayBuffer()));
    const woff2 = new brand.Woff2Writer(t => brotliCompressSync(t, {
      params: { [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT, [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY, [constants.BROTLI_PARAM_SIZE_HINT]: t.length }
    }));

    await mkdir(join(buildFolder, brand.NoldovaSansRoundedFiles.folder), { recursive: true });
    await writeFile(join(buildFolder, brand.NoldovaSansRoundedFiles.otfFile), sfnt.toBytes());
    await writeFile(join(buildFolder, brand.NoldovaSansRoundedFiles.woff2File), woff2.write(sfnt));
    await copyFile(brand.NoldovaSansRoundedFiles.licenceSource, join(buildFolder, brand.NoldovaSansRoundedFiles.licenceFile));
  }

  private static glyphOf(brand: typeof Brand, glyph: Brand.FontFileGlyph): OpenTypeGlyph {
    const path = new opentype.Path();
    for (const contour of glyph.glyph.contours) {
      const [first] = contour;
      if (Object.isUndefined(first))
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

    const [unicode] = glyph.codePoints;
    return new opentype.Glyph({ name: glyph.name, unicode, advanceWidth: glyph.advance, path });
  }
}
