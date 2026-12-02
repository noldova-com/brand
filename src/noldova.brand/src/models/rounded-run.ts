/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { ContourRun } from "./contour-run.js";

export class RoundedRun {
  public readonly run: ContourRun;
  public readonly cutBefore: number;
  public readonly cutAfter: number;

  public constructor(run: ContourRun, cutBefore: number, cutAfter: number) {
    this.run = run;
    this.cutBefore = cutBefore;
    this.cutAfter = cutAfter;
  }
}
