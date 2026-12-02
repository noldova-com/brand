/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Segment } from "./segment.js";

export class SplitSegment {
  public readonly before: Segment;
  public readonly after: Segment;

  public constructor(before: Segment, after: Segment) {
    this.before = before;
    this.after = after;
  }
}
