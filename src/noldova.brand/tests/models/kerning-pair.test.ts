/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { KerningPair } from "@noldova/brand";

@TestClass
export class KerningPairTests {
  @TestMethod
  public keepsItsTwoCharactersAndTheirKerning(): void {
    const pair = new KerningPair("T", "o", -61);

    Assert.areEqual("T", pair.left);
    Assert.areEqual("o", pair.right);
    Assert.areEqual(-61, pair.value);
  }
}
