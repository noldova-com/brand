/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Resources } from "../resources.js";

export class TrayLayout {
  public static readonly glyph: TrayLayout = new TrayLayout(96, 320, 20, [356, 156, 60], [346, 346, 50, 40]);
  public static readonly tile: TrayLayout = new TrayLayout(0, 512, 32, [400, 112, 80], [400, 400, 56, 48]);
  private readonly dot: readonly [number, number, number];
  public readonly extent: number;
  private readonly gap: number;
  private readonly ring: readonly [number, number, number, number];
  public readonly start: number;

  private constructor(start: number, extent: number, gap: number, dot: readonly [number, number, number], ring: readonly [number, number, number, number]) {
    this.dot = dot;
    this.extent = extent;
    this.gap = gap;
    this.ring = ring;
    this.start = start;
  }

  public gapsOf(hasDot: boolean, hasRing: boolean): string {
    const [dotX, dotY, dotRadius] = this.dot;
    const [ringX, ringY, ringRadius, ringWidth] = this.ring;

    return Resources.formatTrayGapsStart(this.start, this.extent)
      + (hasDot ? Resources.formatTrayGap(dotX, dotY, dotRadius + this.gap) : String.empty)
      + (hasRing ? Resources.formatTrayGap(ringX, ringY, ringRadius + ringWidth / 2 + this.gap) : String.empty)
      + Resources.trayGapsEnd;
  }

  public marksOf(hasDot: boolean, hasRing: boolean, colour: string): string {
    const [dotX, dotY, dotRadius] = this.dot;
    const [ringX, ringY, ringRadius, ringWidth] = this.ring;

    return (hasDot ? Resources.formatTrayDot(dotX, dotY, dotRadius, colour) : String.empty)
      + (hasRing ? Resources.formatTrayRing(ringX, ringY, ringRadius, ringWidth, colour) : String.empty);
  }
}
