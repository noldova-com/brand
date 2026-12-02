/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { App } from "../enums/app.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { AppIcons } from "../models/app-icons.js";
import { NoldovaIcon } from "../models/noldova-icon.js";
import { Resources } from "../resources.js";
import { SvgText } from "./svg-text.js";

export class IconBuilder {
  private static readonly BLUE_START: number = 5;
  private static readonly BLUE_WEIGHT: number = 0.0722;
  private static readonly CHANNEL_DIGITS: number = 2;
  private static readonly CHANNEL_MAXIMUM: number = 255;
  private static readonly CONTRAST_DIGITS: number = 2;
  private static readonly CONTRAST_OFFSET: number = 0.05;
  private static readonly GAMMA: number = 2.4;
  private static readonly GAMMA_OFFSET: number = 0.055;
  private static readonly GAMMA_SCALE: number = 1.055;
  private static readonly GREEN_START: number = 3;
  private static readonly GREEN_WEIGHT: number = 0.7152;
  private static readonly HEX_COLOUR: RegExp = /^#[0-9a-f]{6}$/u;
  private static readonly HEX_RADIX: number = 16;
  private static readonly LINEAR_LIMIT: number = 0.04045;
  private static readonly LINEAR_SCALE: number = 12.92;
  private static readonly MINIMUM_CONTRAST: number = 3;
  private static readonly RED_START: number = 1;
  private static readonly RED_WEIGHT: number = 0.2126;

  public build(app: App, source: string): string {
    const colour = AppIcons.colourOf(app);

    return IconBuilder.buildIcon(AppIcons.nameOf(app), colour, [Resources.formatTile(colour)], source);
  }

  public buildNoldova(source: string, size: number = NoldovaIcon.sourceSize): string {
    if (!Number.isInteger(size) || size < 1)
      throw new BrandException(Resources.formatNotASize(String(size)));

    const sourceEdge = NoldovaIcon.edgeAt(NoldovaIcon.sourceSize);
    const built = IconBuilder.buildIcon(NoldovaIcon.label, NoldovaIcon.tileColour, [Resources.formatTile(NoldovaIcon.tileColour), sourceEdge], source);

    return built.replace(sourceEdge, NoldovaIcon.edgeAt(size));
  }

  private static buildIcon(name: string, colour: string, tileParts: readonly string[], source: string): string {
    const start = Resources.formatSvgStart(name);
    if (!source.startsWith(start))
      throw new BrandException(Resources.formatNotAnIcon(name, start));

    const subject = Resources.formatIconSubject(name);
    if (SvgText.setsPaintOtherwise(source))
      throw new BrandException(Resources.formatOtherPaint(subject));

    let glyph = source;
    for (const part of tileParts) {
      if (!glyph.includes(part))
        throw new BrandException(Resources.formatTileMissing(name, part));

      glyph = glyph.replace(part, "");
    }

    const unfilled = SvgText.unfilledShapes(glyph);
    if (unfilled.length > 0)
      throw new BrandException(Resources.formatUnfilledShapes(subject, unfilled.join(Resources.listJoin)));

    for (const value of SvgText.colourValues(glyph)) {
      if (value === Resources.noColour)
        continue;

      if (!IconBuilder.HEX_COLOUR.test(value))
        throw new BrandException(Resources.formatNotAColour(name, value));

      const contrast = IconBuilder.contrast(value, colour);
      if (contrast < IconBuilder.MINIMUM_CONTRAST)
        throw new BrandException(Resources.formatLowContrast(name, value, colour, contrast.toFixed(IconBuilder.CONTRAST_DIGITS)));
    }

    return SvgText.minify(source);
  }

  private static contrast(first: string, second: string): number {
    const firstLuminance = IconBuilder.luminance(first);
    const secondLuminance = IconBuilder.luminance(second);

    return (Math.max(firstLuminance, secondLuminance) + IconBuilder.CONTRAST_OFFSET) / (Math.min(firstLuminance, secondLuminance) + IconBuilder.CONTRAST_OFFSET);
  }

  private static luminance(colour: string): number {
    return IconBuilder.RED_WEIGHT * IconBuilder.channel(colour, IconBuilder.RED_START)
      + IconBuilder.GREEN_WEIGHT * IconBuilder.channel(colour, IconBuilder.GREEN_START)
      + IconBuilder.BLUE_WEIGHT * IconBuilder.channel(colour, IconBuilder.BLUE_START);
  }

  private static channel(colour: string, start: number): number {
    const value = Number.parseInt(colour.slice(start, start + IconBuilder.CHANNEL_DIGITS), IconBuilder.HEX_RADIX) / IconBuilder.CHANNEL_MAXIMUM;

    return value <= IconBuilder.LINEAR_LIMIT
      ? value / IconBuilder.LINEAR_SCALE
      : ((value + IconBuilder.GAMMA_OFFSET) / IconBuilder.GAMMA_SCALE) ** IconBuilder.GAMMA;
  }
}
