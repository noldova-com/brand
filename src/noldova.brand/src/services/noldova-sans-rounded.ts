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
import { Glyph } from "../models/glyph.js";
import { LineSegment } from "../models/line-segment.js";
import { Point } from "../models/point.js";
import type { Segment } from "../models/segment.js";
import { Resources } from "../resources.js";
import { GlyphRounder } from "./glyph-rounder.js";

export class NoldovaSansRounded {
  private static readonly CURVE_NUMBERS: number = 6;
  private static readonly LINE_NUMBERS: number = 2;
  private static readonly SAME_POINT: number = 1e-6;
  public static readonly innerRadius: number = 18;
  public static readonly outerRadius: number = 75;
  public static readonly source: string = Resources.fontSource;
  private readonly glyphs: ReadonlyMap<string, Glyph>;
  private readonly rounder: GlyphRounder = new GlyphRounder(NoldovaSansRounded.outerRadius, NoldovaSansRounded.innerRadius);
  public readonly capHeight: number;

  public constructor(source: string) {
    const value: unknown = JSON.parse(source);
    const font = NoldovaSansRounded.fieldsOf(value);
    const capHeight = font.get("capHeight");
    const glyphs = font.get("glyphs");
    if (!Object.isNumber(capHeight) || !Object.isPlainObject(glyphs))
      throw new BrandException(Resources.formatNotAFontSource(NoldovaSansRounded.source));

    this.capHeight = capHeight;
    this.glyphs = new Map([...NoldovaSansRounded.fieldsOf(glyphs)].map(([letter, contours]) => [letter, NoldovaSansRounded.glyphFrom(letter, contours)]));
  }

  public get letters(): string[] {
    return [...this.glyphs.keys(), ...this.glyphs.has(Resources.turnedFromLetter) ? [Resources.turnedLetter] : []].sort();
  }

  public glyphOf(letter: string): Glyph {
    const turned = letter === Resources.turnedLetter;
    const glyph = this.glyphs.get(turned ? Resources.turnedFromLetter : letter);
    if (Object.isUndefined(glyph))
      throw new BrandException(Resources.formatNoGlyph(letter, this.letters.join(Resources.listJoin)));

    return this.rounder.round(turned ? glyph.turnedOver(this.capHeight) : glyph);
  }

  private static glyphFrom(letter: string, value: unknown): Glyph {
    const contours = NoldovaSansRounded.isList(value) ? value : [];
    if (contours.length === 0)
      throw new BrandException(Resources.formatNotAGlyph(letter));

    return new Glyph(contours.map(t => NoldovaSansRounded.contourFrom(letter, t)));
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

  private static isStep(value: unknown): value is readonly number[] {
    return NoldovaSansRounded.isPoint(value, NoldovaSansRounded.LINE_NUMBERS) || NoldovaSansRounded.isPoint(value, NoldovaSansRounded.CURVE_NUMBERS);
  }

  private static isPoint(value: unknown, count: number): value is readonly number[] {
    return NoldovaSansRounded.isList(value) && value.length === count && value.every(t => Object.isNumber(t) && Number.isFinite(t));
  }
}
