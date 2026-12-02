/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { WordmarkLetter } from "./wordmark-letter.js";

export class WordmarkLayout {
  public readonly letters: readonly WordmarkLetter[];
  public readonly top: number;
  public readonly height: number;
  public readonly baseline: number;

  public constructor(letters: readonly WordmarkLetter[], top: number, height: number, baseline: number) {
    this.letters = letters;
    this.top = top;
    this.height = height;
    this.baseline = baseline;
  }
}
