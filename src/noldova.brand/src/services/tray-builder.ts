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
import { TrayState } from "../enums/tray-state.js";
import { TrayStyle } from "../enums/tray-style.js";
import { AppIcons } from "../models/app-icons.js";
import { Logos } from "../models/logos.js";
import { Resources } from "../resources.js";
import { IconBuilder } from "./icon-builder.js";

export class TrayBuilder {
  private static readonly PAINT: RegExp = /(\s(?:fill|stroke)=")([^"]*)"/gu;
  private static readonly STROKE_SCALE: number = 1.25;
  private static readonly STROKE_WIDTH: RegExp = /\sstroke-width="([\d.]+)"/gu;

  public build(app: App, source: string, state: TrayState, style: TrayStyle): string {
    const name = AppIcons.nameOf(app);
    const accent = AppIcons.colourOf(app);
    const glyphColour = TrayBuilder.glyphColourOf(style);
    const markColour = style === TrayStyle.Template ? Resources.templateColour : accent;
    const glyph = new IconBuilder().build(app, source)
      .slice(Resources.formatSvgStart(name).length, -Resources.svgEnd.length)
      .replace(Resources.formatTile(accent), String.empty)
      .replace(TrayBuilder.STROKE_WIDTH, (_: string, width: string) => Resources.formatTrayStrokeWidth(String(Number(width) * TrayBuilder.STROKE_SCALE)))
      .replace(TrayBuilder.PAINT, (_: string, start: string, value: string) => Resources.formatTrayPaint(start, value === Resources.noColour ? value : glyphColour));
    const hasDot = state === TrayState.Unread || state === TrayState.Both;
    const hasRing = state === TrayState.Running || state === TrayState.Both;
    const start = Resources.formatTraySvgStart(name);
    if (!hasDot && !hasRing)
      return start + glyph + Resources.svgEnd;

    const gaps = (hasDot ? Resources.trayDotGap : String.empty) + (hasRing ? Resources.trayRingGap : String.empty);
    const marks = (hasDot ? Resources.formatTrayDot(markColour) : String.empty) + (hasRing ? Resources.formatTrayRing(markColour) : String.empty);

    return start + Resources.trayGapsStart + gaps + Resources.trayGapsEnd + glyph + Resources.trayGroupEnd + marks + Resources.svgEnd;
  }

  private static glyphColourOf(style: TrayStyle): string {
    switch (style) {
      case TrayStyle.Template:
        return Resources.templateColour;
      case TrayStyle.OnDark:
        return Logos.inkOn(Background.Dark);
      case TrayStyle.OnLight:
        return Logos.inkOn(Background.Light);
    }
  }
}
