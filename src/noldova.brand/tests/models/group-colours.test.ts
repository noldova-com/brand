/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { AppGroup, GroupColours } from "@noldova/brand";

@TestClass
export class GroupColoursTests {
  @TestMethod
  public givesEachGroupItsColour(): void {
    Assert.areEqual("#3b5bdb", GroupColours.of(AppGroup.Agents));
    Assert.areEqual("#0c8a76", GroupColours.of(AppGroup.DeveloperTools));
    Assert.areEqual("#e8590c", GroupColours.of(AppGroup.Office));
    Assert.areEqual("#2f9e44", GroupColours.of(AppGroup.Communication));
    Assert.areEqual("#c2255c", GroupColours.of(AppGroup.Creative));
    Assert.areEqual("#9c36b5", GroupColours.of(AppGroup.Business));
    Assert.areEqual("#495057", GroupColours.of(AppGroup.Platform));
    Assert.areEqual("#7048e8", GroupColours.of(AppGroup.Web));
  }
}
