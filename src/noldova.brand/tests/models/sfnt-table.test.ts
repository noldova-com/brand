/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { SfntTable } from "@noldova/brand";

@TestClass
export class SfntTableTests {
  @TestMethod
  public keepsItsTagAndBytes(): void {
    const data = new Uint8Array([1, 2, 3]);
    const table = new SfntTable("GPOS", data);

    Assert.areEqual("GPOS", table.tag);
    Assert.areEqual(data, table.data);
  }
}
