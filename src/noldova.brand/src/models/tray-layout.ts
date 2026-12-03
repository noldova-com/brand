/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Resources } from "../resources.js";
import { Point } from "./point.js";

export class TrayLayout {
  public static readonly glyph: TrayLayout = new TrayLayout(96, 320, 20, new Point(356, 156), 60, new Point(346, 346), 50, 40);
  public static readonly tile: TrayLayout = new TrayLayout(0, 512, 32, new Point(400, 112), 80, new Point(400, 400), 56, 48);
  private readonly dotCentre: Point;
  private readonly dotRadius: number;
  public readonly extent: number;
  private readonly gap: number;
  private readonly ringCentre: Point;
  private readonly ringRadius: number;
  private readonly ringWidth: number;
  public readonly start: number;

  private constructor(start: number, extent: number, gap: number, dotCentre: Point, dotRadius: number, ringCentre: Point, ringRadius: number, ringWidth: number) {
    this.dotCentre = dotCentre;
    this.dotRadius = dotRadius;
    this.extent = extent;
    this.gap = gap;
    this.ringCentre = ringCentre;
    this.ringRadius = ringRadius;
    this.ringWidth = ringWidth;
    this.start = start;
  }

  public gapsOf(hasDot: boolean, hasRing: boolean): string {
    return Resources.formatTrayGapsStart(this.start, this.extent)
      + (hasDot ? Resources.formatTrayGap(this.dotCentre.x, this.dotCentre.y, this.dotRadius + this.gap) : String.empty)
      + (hasRing ? Resources.formatTrayGap(this.ringCentre.x, this.ringCentre.y, this.ringRadius + this.ringWidth / 2 + this.gap) : String.empty)
      + Resources.trayGapsEnd;
  }

  public marksOf(hasDot: boolean, hasRing: boolean, colour: string): string {
    return (hasDot ? Resources.formatTrayDot(this.dotCentre.x, this.dotCentre.y, this.dotRadius, colour) : String.empty)
      + (hasRing ? Resources.formatTrayRing(this.ringCentre.x, this.ringCentre.y, this.ringRadius, this.ringWidth, colour) : String.empty);
  }
}
