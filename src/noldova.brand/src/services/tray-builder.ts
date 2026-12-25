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
import { GlyphBounds } from "../models/glyph-bounds.js";
import { Logos } from "../models/logos.js";
import { TrayLayout } from "../models/tray-layout.js";
import { Resources } from "../resources.js";
import { IconBuilder } from "./icon-builder.js";

export class TrayBuilder {
  private static readonly PAINT: RegExp = /(\s(?:fill|stroke)=")([^"]*)"/gu;
  private static readonly SCALE_DIGITS: number = 4;
  private static readonly STROKE_SCALE: number = 1.25;
  private static readonly STROKE_WIDTH: RegExp = /\sstroke-width="([\d.]+)"/gu;

  public build(app: App, source: string, state: TrayState, style: TrayStyle): string {
    const name = AppIcons.nameOf(app);
    const tile = Resources.formatTile(AppIcons.colourOf(app));
    const isTile = style === TrayStyle.Tile;
    const body = new IconBuilder().build(app, source).slice(Resources.formatSvgStart(name).length, -Resources.svgEnd.length).replace(tile, String.empty);
    const glyph = isTile ? body : TrayBuilder.templateOf(body, Resources.formatIconSubject(name));
    const start = isTile ? Resources.formatSvgStart(name) + tile : Resources.formatTraySvgStart(name);
    const hasDot = state === TrayState.Unread || state === TrayState.Both;
    const hasRing = state === TrayState.Running || state === TrayState.Both;
    if (!hasDot && !hasRing)
      return start + glyph + Resources.svgEnd;

    const layout = isTile ? TrayLayout.tile : TrayLayout.glyph;
    const markColour = isTile ? Logos.inkOn(Background.Dark) : Resources.templateColour;

    return start + layout.gapsOf(hasDot, hasRing) + glyph + Resources.trayGroupEnd + layout.marksOf(hasDot, hasRing, markColour) + Resources.svgEnd;
  }

  private static templateOf(body: string, subject: string): string {
    const glyph = body
      .replace(TrayBuilder.STROKE_WIDTH, (_: string, width: string) => Resources.formatTrayStrokeWidth(String(Number(width) * TrayBuilder.STROKE_SCALE)))
      .replace(TrayBuilder.PAINT, (_: string, start: string, value: string) => Resources.formatPaint(start, value === Resources.noColour ? value : Resources.templateColour));
    const { bottom, left, right, top } = GlyphBounds.measure(glyph, subject);
    const half = TrayLayout.glyph.extent / 2;
    const centre = TrayLayout.glyph.start + half;
    const reach = Math.max(centre - left, right - centre, centre - top, bottom - centre);

    return reach <= half ? glyph : Resources.formatTrayFit(centre, (half / reach).toFixed(TrayBuilder.SCALE_DIGITS), glyph);
  }
}
