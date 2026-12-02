/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { SegmentKind } from "../enums/segment-kind.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { Glyph } from "../models/glyph.js";
import { Point } from "../models/point.js";
import { Segment } from "../models/segment.js";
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
    const font = NoldovaSansRounded.isRecord(value) ? value : {};
    const capHeight = font["capHeight"];
    const glyphs = font["glyphs"];
    if (typeof capHeight !== "number" || !NoldovaSansRounded.isRecord(glyphs))
      throw new BrandException(Resources.formatNotAFontSource(NoldovaSansRounded.source));

    this.capHeight = capHeight;
    this.glyphs = new Map(Object.entries(glyphs).map(([letter, contours]) => [letter, NoldovaSansRounded.glyphFrom(letter, contours)]));
  }

  public get letters(): string[] {
    return [...this.glyphs.keys(), ...this.glyphs.has(Resources.turnedFromLetter) ? [Resources.turnedLetter] : []].sort();
  }

  public glyphOf(letter: string): Glyph {
    const turned = letter === Resources.turnedLetter;
    const glyph = this.glyphs.get(turned ? Resources.turnedFromLetter : letter);
    if (glyph === undefined)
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
        ? Segment.curve(current, new Point(x1, y1), new Point(x2, y2), new Point(x, y))
        : Segment.line(current, new Point(x1, y1));
      if (segment.kind === SegmentKind.Curve || segment.end.minus(segment.start).length > NoldovaSansRounded.SAME_POINT)
        segments.push(segment);
      current = segment.end;
    }

    if (start.minus(current).length > NoldovaSansRounded.SAME_POINT)
      segments.push(Segment.line(current, start));

    return segments;
  }

  private static isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  private static isList(value: unknown): value is readonly unknown[] {
    return Array.isArray(value);
  }

  private static isStep(value: unknown): value is readonly number[] {
    return NoldovaSansRounded.isPoint(value, NoldovaSansRounded.LINE_NUMBERS) || NoldovaSansRounded.isPoint(value, NoldovaSansRounded.CURVE_NUMBERS);
  }

  private static isPoint(value: unknown, count: number): value is readonly number[] {
    return NoldovaSansRounded.isList(value) && value.length === count && value.every(t => typeof t === "number" && Number.isFinite(t));
  }
}
