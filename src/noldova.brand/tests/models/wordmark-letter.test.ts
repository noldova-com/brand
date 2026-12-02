/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { WordmarkLetter } from "@noldova/brand";

@TestClass
export class WordmarkLetterTests {
  @TestMethod
  public keepsItsLetterAndTheGapBeforeIt(): void {
    const letter = new WordmarkLetter("A", -2.636);

    Assert.areEqual("A", letter.letter);
    Assert.areEqual(-2.636, letter.gap);
  }
}
