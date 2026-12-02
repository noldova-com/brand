/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandException } from "@noldova/brand";

@TestClass
export class BrandExceptionTests {
  @TestMethod
  public keepsItsMessageAndWritesItsClassName(): void {
    const failure = new BrandException("The icon is wrong.");

    Assert.areEqual("The icon is wrong.", failure.message);
    Assert.areEqual("BrandException", failure.name);
    Assert.isInstanceOf(failure, Error);
  }
}
