/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Corner } from "./corner.js";
import { RunEnd } from "./run-end.js";
import type { Segment } from "./segment.js";

export class ContourRun {
  private static readonly SAME_POINT: number = 1e-6;
  public readonly segments: readonly Segment[];
  public readonly first: Segment;
  public readonly last: Segment;
  public readonly corner: Corner;
  public readonly length: number;

  public constructor(leading: readonly Segment[], last: Segment, corner: Corner) {
    const [first = last] = leading;
    this.segments = [...leading, last];
    this.first = first;
    this.last = last;
    this.corner = corner;
    this.length = this.segments.reduce((sum, t) => sum + t.length, 0);
  }

  public trimmed(fromStart: number, fromEnd: number): Segment[] {
    const pieces: Segment[] = [];
    let offset = 0;
    for (const segment of this.segments) {
      const length = segment.length;
      const keepStart = Math.max(0, fromStart - offset);
      const keepEnd = Math.min(length, this.length - fromEnd - offset);
      offset += length;
      if (keepEnd - keepStart > ContourRun.SAME_POINT) {
        const endShare = keepEnd < length ? segment.shareAt(length - keepEnd, true) : 1;
        const startShare = keepStart > 0 ? segment.shareAt(keepStart, false) : 0;
        const shortened = endShare < 1 ? segment.split(endShare).before : segment;
        pieces.push(startShare > 0 ? shortened.split(startShare / endShare).after : shortened);
      }
    }

    return pieces;
  }

  public startAt(distance: number): RunEnd {
    let offset = 0;
    let found = this.first;
    for (const segment of this.segments) {
      found = segment;
      if (offset + segment.length >= distance)
        break;

      offset += segment.length;
    }

    const share = found.shareAt(distance - offset, false);
    return new RunEnd(found.at(share), found.directionAt(share));
  }

  public endAt(distance: number): RunEnd {
    let offset = 0;
    let found = this.last;
    for (const segment of this.segments.toReversed()) {
      found = segment;
      if (offset + segment.length >= distance)
        break;

      offset += segment.length;
    }

    const share = found.shareAt(distance - offset, true);
    return new RunEnd(found.at(share), found.directionAt(share));
  }
}
