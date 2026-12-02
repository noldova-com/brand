/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "./point.js";
import type { Segment } from "./segment.js";

export class Corner {
  public readonly segment: Segment;
  public readonly distance: number;
  public readonly turn: number;
  public readonly incoming: Point;
  public readonly outgoing: Point;

  public constructor(segment: Segment, distance: number, turn: number, incoming: Point, outgoing: Point) {
    this.segment = segment;
    this.distance = distance;
    this.turn = turn;
    this.incoming = incoming;
    this.outgoing = outgoing;
  }

  public along(segment: Segment): Corner {
    return new Corner(segment, this.distance, this.turn, this.incoming, this.outgoing);
  }
}
