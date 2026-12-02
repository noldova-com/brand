/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { SegmentKind } from "../enums/segment-kind.js";
import type { Logo } from "../enums/logo.js";
import { Logos } from "../models/logos.js";
import { Point } from "../models/point.js";
import { Wordmarks } from "../models/wordmarks.js";
import { Resources } from "../resources.js";
import type { NoldovaSansRounded } from "./noldova-sans-rounded.js";

export class WordmarkSetter {
  private static readonly DECIMALS: number = 3;
  private readonly font: NoldovaSansRounded;

  public constructor(font: NoldovaSansRounded) {
    this.font = font;
  }

  public build(logo: Logo): string {
    const layout = Wordmarks.layoutOf(logo);
    const scale = Wordmarks.capHeight / this.font.capHeight;
    const parts: string[] = [];
    let x = 0;
    for (const [letter, gap] of layout.letters) {
      const glyph = this.font.glyphOf(letter);
      const left = glyph.left;
      const right = glyph.right;
      x += gap;
      const shift = x - left * scale;
      const place = (point: Point): string =>
        Resources.formatPoint(WordmarkSetter.number(shift + point.x * scale), WordmarkSetter.number(layout.baseline - point.y * scale));
      for (const contour of glyph.contours) {
        contour.forEach((segment, index) => {
          if (index === 0)
            parts.push(Resources.formatMove(place(segment.start)));
          parts.push(segment.kind === SegmentKind.Line
            ? Resources.formatLine(place(segment.end))
            : Resources.formatCurve(place(segment.control1), place(segment.control2), place(segment.end)));
        });
        parts.push(Resources.closePath);
      }

      x += (right - left) * scale;
    }

    const viewBox = [0, layout.top, x, layout.height].map(t => WordmarkSetter.number(t)).join(Resources.space);
    return Resources.formatWordmark(viewBox, Logos.nameOf(logo), parts.join(Resources.emptyText));
  }

  private static number(value: number): string {
    return Number(value.toFixed(WordmarkSetter.DECIMALS)).toString();
  }
}
