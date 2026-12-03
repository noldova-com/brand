/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { PairValue } from "./pair-value.js";

export class PairSet {
  private static readonly ENTRY: number = 6;
  private static readonly RECORD: number = 4;
  public readonly first: number;
  public readonly seconds: readonly PairValue[];

  public constructor(first: number, seconds: readonly PairValue[]) {
    this.first = first;
    this.seconds = seconds;
  }

  public get size(): number {
    return PairSet.ENTRY + PairSet.RECORD * this.seconds.length;
  }
}
