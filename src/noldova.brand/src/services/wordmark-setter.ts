/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";

import type { Logo } from "../enums/logo.js";
import type { Glyph } from "../models/glyph.js";
import { Logos } from "../models/logos.js";
import { NoldovaIcon } from "../models/noldova-icon.js";
import type { Point } from "../models/point.js";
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
    for (const letter of layout.letters) {
      const glyph = this.font.glyphOf(letter.letter);
      x += letter.gap;
      parts.push(WordmarkSetter.pathOf(glyph, x - glyph.left * scale, layout.baseline, scale));
      x += (glyph.right - glyph.left) * scale;
    }

    const viewBox = [0, layout.top, x, layout.height].map(t => WordmarkSetter.number(t)).join(Resources.space);
    return Resources.formatWordmark(viewBox, Logos.nameOf(logo), parts.join(String.empty));
  }

  public buildNoldovaIcon(): string {
    const glyph = this.font.glyphOf(Resources.noldovaIconLetter);
    const scale = NoldovaIcon.glyphHeight / this.font.capHeight;
    const middle = NoldovaIcon.sourceSize / 2;
    const path = WordmarkSetter.pathOf(glyph, middle - (glyph.left + glyph.right) / 2 * scale, middle + NoldovaIcon.glyphHeight / 2, scale);
    return Resources.formatNoldovaIcon(
      Resources.formatSvgStart(NoldovaIcon.label),
      Resources.formatTile(NoldovaIcon.tileColour),
      NoldovaIcon.edgeAt(NoldovaIcon.sourceSize),
      Resources.formatGlyphPath(NoldovaIcon.glyphColour, path));
  }

  private static pathOf(glyph: Glyph, shift: number, baseline: number, scale: number): string {
    const place = (point: Point): string =>
      Resources.formatPoint(WordmarkSetter.number(shift + point.x * scale), WordmarkSetter.number(baseline - point.y * scale));
    return glyph.contours.map(contour => [
      ...contour.slice(0, 1).map(t => Resources.formatMove(place(t.start))),
      ...contour.map(t => t.pathCommand(place)),
      Resources.closePath,
    ].join(String.empty)).join(String.empty);
  }

  private static number(value: number): string {
    return Number(value.toFixed(WordmarkSetter.DECIMALS)).toString();
  }
}
