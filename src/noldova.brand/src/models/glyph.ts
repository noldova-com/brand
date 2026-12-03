/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Neighbours } from "./neighbours.js";
import { Point } from "./point.js";
import type { Segment } from "./segment.js";

export class Glyph {
  private static readonly AREA_STEPS: number = 16;
  private static readonly EXTENT_STEPS: number = 16;
  private static readonly MIDDLE: number = 0.5;
  private static readonly SIDE_STEP: number = 0.5;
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

  public fillsLeftOf(contour: readonly Segment[]): boolean {
    for (const segment of contour) {
      const point = segment.at(Glyph.MIDDLE);
      const direction = segment.directionAt(Glyph.MIDDLE);
      const across = new Point(-direction.y, direction.x).times(Glyph.SIDE_STEP);
      const left = this.windingAt(point.plus(across)) !== 0;
      if (left !== (this.windingAt(point.minus(across)) !== 0))
        return left;
    }

    return Glyph.areaOf(contour) > 0;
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

  private windingAt(point: Point): number {
    let winding = 0;
    for (const contour of this.contours) {
      const outline = contour.flatMap(segment => Array.from({ length: Glyph.AREA_STEPS }, (_, step) => segment.at(step / Glyph.AREA_STEPS)));
      for (const { item: corner, after: next } of Neighbours.around(outline)) {
        const side = next.minus(corner).cross(point.minus(corner));
        if (corner.y <= point.y && next.y > point.y && side > 0)
          winding++;
        else if (next.y <= point.y && corner.y > point.y && side < 0)
          winding--;
      }
    }

    return winding;
  }

  private inkPoints(): Point[] {
    return this.contours.flat().flatMap(t => Array.from({ length: Glyph.EXTENT_STEPS + 1 }, (_, step) => t.at(step / Glyph.EXTENT_STEPS)));
  }
}
