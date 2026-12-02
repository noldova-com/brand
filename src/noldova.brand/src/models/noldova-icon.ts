/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Background } from "../enums/background.js";
import { Resources } from "../resources.js";
import { Logos } from "./logos.js";

export class NoldovaIcon {
  private static readonly EDGE_DIGITS: number = 3;
  private static readonly TILE_RADIUS: number = 112;
  public static readonly edgeColour: string = "#e0e0e0";
  public static readonly file: string = Resources.formatIconFile(Resources.noldovaFileName);
  public static readonly glyphColour: string = Logos.inkOn(Background.Light);
  public static readonly glyphHeight: number = 216;
  public static readonly label: string = Resources.noldovaName;
  public static readonly sizes: readonly number[] = [16, 32, 64, 256];
  public static readonly sourceSize: number = 512;
  public static readonly tileColour: string = "#ffffff";

  public static fileAt(size: number): string {
    return Resources.formatSizedIconFile(Resources.noldovaFileName, size);
  }

  public static edgeAt(size: number): string {
    const width = NoldovaIcon.sourceSize / size;
    const inset = width / 2;
    return Resources.formatEdge(
      NoldovaIcon.edgeColour,
      NoldovaIcon.formatNumber(inset),
      NoldovaIcon.formatNumber(NoldovaIcon.sourceSize - width),
      NoldovaIcon.formatNumber(NoldovaIcon.TILE_RADIUS - inset),
      NoldovaIcon.formatNumber(width));
  }

  private static formatNumber(value: number): string {
    return String(Number(value.toFixed(NoldovaIcon.EDGE_DIGITS)));
  }
}
