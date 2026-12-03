/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { BrandException } from "../exceptions/brand.exception.js";
import { FontFileGlyph } from "../models/font-file-glyph.js";
import type { FontGlyph } from "../models/font-glyph.js";
import { Glyph } from "../models/glyph.js";
import { LineSegment } from "../models/line-segment.js";
import { Neighbours } from "../models/neighbours.js";
import { Point } from "../models/point.js";
import { SfntFile } from "../models/sfnt-file.js";
import { Resources } from "../resources.js";
import { GposWriter } from "./gpos-writer.js";
import type { NoldovaSansRounded } from "./noldova-sans-rounded.js";

export class NoldovaSansRoundedFiles {
  private static readonly BOLD_STYLE: number = 0x0001;
  private static readonly CREATED_AT: number = 20;
  private static readonly MAC_STYLE_AT: number = 44;
  private static readonly MODIFIED_AT: number = 28;
  private static readonly NOTDEF_INSET: number = 80;
  private static readonly NOTDEF_MARGIN: number = 50;
  private static readonly NOTDEF_WIDTH: number = 600;
  public static readonly boldSelection: number = 0x20;
  public static readonly copyright: string = Resources.fontCopyright;
  public static readonly created: number = Date.UTC(2026, 11, 2) / 1000;
  public static readonly familyName: string = Resources.fontFamilyName;
  public static readonly folder: string = Resources.fontFolder;
  public static readonly licence: string = Resources.fontLicence;
  public static readonly licenceFile: string = Resources.fontLicenceFile;
  public static readonly licenceSource: string = Resources.fontLicenceSource;
  public static readonly licenceUrl: string = Resources.fontLicenceUrl;
  public static readonly manufacturer: string = Resources.fontManufacturer;
  public static readonly otfFile: string = Resources.fontOtfFile;
  public static readonly styleName: string = Resources.fontStyleName;
  public static readonly version: string = Resources.fontVersion;
  public static readonly weight: number = 700;
  public static readonly woff2File: string = Resources.fontWoff2File;
  public readonly font: NoldovaSansRounded;

  public constructor(font: NoldovaSansRounded) {
    this.font = font;
  }

  public get glyphs(): FontFileGlyph[] {
    return [this.notdef(), ...this.font.characters.map(t => NoldovaSansRoundedFiles.fileGlyphOf(this.font.fontGlyphOf(t)))];
  }

  public finish(written: Uint8Array): SfntFile {
    const file = SfntFile.read(written);
    const created = [...file.tableOf(Resources.headTag).data.subarray(NoldovaSansRoundedFiles.CREATED_AT, NoldovaSansRoundedFiles.MODIFIED_AT)];
    const glyphIds = new Map(this.font.characters.map((character, index) => [character, index + 1]));
    return file
      .patched(Resources.headTag, NoldovaSansRoundedFiles.MAC_STYLE_AT, [0, NoldovaSansRoundedFiles.BOLD_STYLE])
      .patched(Resources.headTag, NoldovaSansRoundedFiles.MODIFIED_AT, created)
      .withTable(new GposWriter().write(this.font.kerning, glyphIds));
  }

  private notdef(): FontFileGlyph {
    const left = NoldovaSansRoundedFiles.NOTDEF_MARGIN;
    const right = NoldovaSansRoundedFiles.NOTDEF_WIDTH - NoldovaSansRoundedFiles.NOTDEF_MARGIN;
    const top = this.font.capHeight;
    const inset = NoldovaSansRoundedFiles.NOTDEF_INSET;
    return new FontFileGlyph(Resources.notdefName, [], NoldovaSansRoundedFiles.NOTDEF_WIDTH, new Glyph([
      NoldovaSansRoundedFiles.polygon([new Point(left, 0), new Point(right, 0), new Point(right, top), new Point(left, top)]),
      NoldovaSansRoundedFiles.polygon([new Point(left + inset, inset), new Point(left + inset, top - inset), new Point(right - inset, top - inset), new Point(right - inset, inset)])]));
  }

  private static fileGlyphOf(glyph: FontGlyph): FontFileGlyph {
    const codePoint = glyph.character.codePointAt(0);
    if (Object.isUndefined(codePoint) || [...glyph.character].length > 1)
      throw new BrandException(Resources.formatNotOneCodePoint(glyph.character));

    return new FontFileGlyph(Resources.formatGlyphName(codePoint), [codePoint], glyph.advance, glyph.glyph);
  }

  private static polygon(corners: readonly Point[]): LineSegment[] {
    return [...Neighbours.around(corners)].map(t => new LineSegment(t.item, t.after));
  }
}
