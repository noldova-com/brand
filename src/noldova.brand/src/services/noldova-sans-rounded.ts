/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { BrandException } from "../exceptions/brand.exception.js";
import { CurveSegment } from "../models/curve-segment.js";
import { FontGlyph } from "../models/font-glyph.js";
import { Glyph } from "../models/glyph.js";
import { KerningPair } from "../models/kerning-pair.js";
import { LineSegment } from "../models/line-segment.js";
import { Point } from "../models/point.js";
import type { Segment } from "../models/segment.js";
import { Resources } from "../resources.js";
import { GlyphRounder } from "./glyph-rounder.js";

export class NoldovaSansRounded {
  private static readonly CURVE_NUMBERS: number = 6;
  private static readonly LINE_NUMBERS: number = 2;
  private static readonly PAIR_FIELDS: number = 3;
  private static readonly SAME_POINT: number = 1e-6;
  public static readonly innerRadius: number = 18;
  public static readonly outerRadius: number = 75;
  public static readonly source: string = Resources.fontSource;
  private readonly glyphs: ReadonlyMap<string, FontGlyph>;
  private readonly rounder: GlyphRounder = new GlyphRounder(NoldovaSansRounded.outerRadius, NoldovaSansRounded.innerRadius);
  public readonly unitsPerEm: number;
  public readonly ascender: number;
  public readonly descender: number;
  public readonly capHeight: number;
  public readonly xHeight: number;
  public readonly kerning: readonly KerningPair[];

  public constructor(source: string) {
    const value: unknown = JSON.parse(source);
    const font = NoldovaSansRounded.fieldsOf(value);
    const metrics = Resources.fontMetrics.map(t => font.get(t));
    const glyphs = font.get("glyphs");
    const kerning = font.get("kerning");
    const [unitsPerEm, ascender, descender, capHeight, xHeight] = metrics;
    if (!Object.isNumber(unitsPerEm) || !Object.isNumber(ascender) || !Object.isNumber(descender) || !Object.isNumber(capHeight)
      || !Object.isNumber(xHeight) || !Object.isPlainObject(glyphs) || !NoldovaSansRounded.isList(kerning)
      || !kerning.every(t => NoldovaSansRounded.isPair(t)))
      throw new BrandException(Resources.formatNotAFontSource(NoldovaSansRounded.source));

    this.unitsPerEm = unitsPerEm;
    this.ascender = ascender;
    this.descender = descender;
    this.capHeight = capHeight;
    this.xHeight = xHeight;
    this.glyphs = new Map([...NoldovaSansRounded.fieldsOf(glyphs)].map(([character, glyph]) => [character, NoldovaSansRounded.glyphFrom(character, glyph)]));
    this.kerning = kerning.map(([left, right, amount]) => new KerningPair(left, right, amount));
  }

  public get characters(): string[] {
    return [...this.glyphs.keys()].sort((first, second) => first < second ? -1 : 1);
  }

  public glyphOf(letter: string): Glyph {
    const turned = letter === Resources.turnedLetter;
    const glyph = this.unroundedOf(turned ? Resources.turnedFromLetter : letter, letter);
    return this.rounder.round(turned ? glyph.glyph.turnedOver(this.capHeight) : glyph.glyph);
  }

  public fontGlyphOf(character: string): FontGlyph {
    const glyph = this.unroundedOf(character, character);
    return new FontGlyph(character, glyph.advance, this.rounder.round(glyph.glyph));
  }

  private unroundedOf(character: string, asked: string): FontGlyph {
    const glyph = this.glyphs.get(character);
    if (Object.isUndefined(glyph))
      throw new BrandException(Resources.formatNoGlyph(asked, this.characters.join(Resources.listJoin)));

    return glyph;
  }

  private static glyphFrom(character: string, value: unknown): FontGlyph {
    const glyph = NoldovaSansRounded.fieldsOf(value);
    const advance = glyph.get("advance");
    const contours = glyph.get("contours");
    if (!Object.isNumber(advance) || !NoldovaSansRounded.isList(contours))
      throw new BrandException(Resources.formatNotAGlyph(character));

    return new FontGlyph(character, advance, new Glyph(contours.map(t => NoldovaSansRounded.contourFrom(character, t))));
  }

  private static contourFrom(letter: string, value: unknown): Segment[] {
    const [first, ...rest] = NoldovaSansRounded.isList(value) ? value : [];
    if (!NoldovaSansRounded.isPoint(first, NoldovaSansRounded.LINE_NUMBERS)
      || !rest.every(t => NoldovaSansRounded.isStep(t)))
      throw new BrandException(Resources.formatNotAGlyph(letter));

    const [startX = 0, startY = 0] = first;
    const start = new Point(startX, startY);
    const segments: Segment[] = [];
    let current = start;
    for (const numbers of rest) {
      const [x1 = 0, y1 = 0, x2 = 0, y2 = 0, x = 0, y = 0] = numbers;
      const segment = numbers.length === NoldovaSansRounded.CURVE_NUMBERS
        ? new CurveSegment(current, new Point(x1, y1), new Point(x2, y2), new Point(x, y))
        : new LineSegment(current, new Point(x1, y1));
      if (segment instanceof CurveSegment || segment.end.minus(segment.start).length > NoldovaSansRounded.SAME_POINT)
        segments.push(segment);
      current = segment.end;
    }

    if (start.minus(current).length > NoldovaSansRounded.SAME_POINT)
      segments.push(new LineSegment(current, start));

    return segments;
  }

  private static fieldsOf(value: unknown): ReadonlyMap<string, unknown> {
    return new Map<string, unknown>(Object.isPlainObject(value) ? Object.entries(value) : []);
  }

  private static isList(value: unknown): value is readonly unknown[] {
    return Array.isArray(value);
  }

  private static isPair(value: unknown): value is readonly [string, string, number] {
    return NoldovaSansRounded.isList(value) && value.length === NoldovaSansRounded.PAIR_FIELDS && Object.isString(value[0])
      && Object.isString(value[1]) && Object.isNumber(value[2]);
  }

  private static isStep(value: unknown): value is readonly number[] {
    return NoldovaSansRounded.isPoint(value, NoldovaSansRounded.LINE_NUMBERS) || NoldovaSansRounded.isPoint(value, NoldovaSansRounded.CURVE_NUMBERS);
  }

  private static isPoint(value: unknown, count: number): value is readonly number[] {
    return NoldovaSansRounded.isList(value) && value.length === count && value.every(t => Object.isNumber(t) && Number.isFinite(t));
  }
}
