/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "./point.js";
import type { Segment } from "./segment.js";

export class Glyph {
  private static readonly AREA_STEPS: number = 16;
  private static readonly EXTENT_STEPS: number = 16;
  public readonly contours: readonly (readonly Segment[])[];

  public constructor(contours: readonly (readonly Segment[])[]) {
    this.contours = contours;
  }

  public static areaOf(contour: readonly Segment[]): number {
    let area = 0;
    for (const segment of contour) {
      for (let step = 0; step < Glyph.AREA_STEPS; step++)
        area += segment.at(step / Glyph.AREA_STEPS).cross(segment.at((step + 1) / Glyph.AREA_STEPS));
    }

    return area / 2;
  }

  public get left(): number {
    return Math.min(...this.inkPoints().map(t => t.x));
  }

  public get right(): number {
    return Math.max(...this.inkPoints().map(t => t.x));
  }

  public turnedOver(height: number): Glyph {
    return new Glyph(this.contours.map(contour => contour.toReversed().map(t => t.turnedOver(height))));
  }

  private inkPoints(): Point[] {
    return this.contours.flat().flatMap(t => Array.from({ length: Glyph.EXTENT_STEPS + 1 }, (_, step) => t.at(step / Glyph.EXTENT_STEPS)));
  }
}
