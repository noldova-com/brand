/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { App } from "../enums/app.js";
import { Background } from "../enums/background.js";
import { AppIcons } from "../models/app-icons.js";
import { GlyphBounds } from "../models/glyph-bounds.js";
import { Logos } from "../models/logos.js";
import { Resources } from "../resources.js";
import { IconBuilder } from "./icon-builder.js";

export class GlyphBuilder {
  private static readonly PAINT: RegExp = /(\s(?:fill|stroke)=")([^"]*)"/gu;

  public build(app: App, background: Background, source: string): string {
    const name = AppIcons.nameOf(app);
    const glyph = new IconBuilder().build(app, source)
      .slice(Resources.formatSvgStart(name).length, -Resources.svgEnd.length)
      .replace(Resources.formatTile(AppIcons.colourOf(app)), String.empty);
    const bounds = GlyphBounds.measure(glyph, Resources.formatIconSubject(name));
    const ink = Logos.inkOn(background);

    return Resources.formatGlyphSvgStart(bounds.viewBox, name)
      + glyph.replace(GlyphBuilder.PAINT, (_: string, start: string, value: string) => Resources.formatPaint(start, value === Resources.noColour ? value : ink))
      + Resources.svgEnd;
  }
}
