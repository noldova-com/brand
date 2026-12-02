/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Background, Logo, Logos } from "@noldova/brand";

@TestClass
export class LogosTests {
  @TestMethod
  public namesWhatEachLogoReads(): void {
    Assert.areEqual("Noldova", Logos.nameOf(Logo.NoldovaWordmark));
    Assert.areEqual("TeamRun", Logos.nameOf(Logo.TeamRunWordmark));
    Assert.areEqual("Commitline", Logos.nameOf(Logo.CommitlineWordmark));
    Assert.areEqual("Commander", Logos.nameOf(Logo.CommanderWordmark));
  }

  @TestMethod
  public givesWhiteInkOnDarkAndTheTextGreyOnLight(): void {
    Assert.areEqual("#ffffff", Logos.inkOn(Background.Dark));
    Assert.areEqual("#3b3b3b", Logos.inkOn(Background.Light));
  }

  @TestMethod
  public givesEachLogosSourceAndItsBuiltFileForEachBackground(): void {
    Assert.areEqual("logos/noldova-wordmark.svg", Logos.sourceOf(Logo.NoldovaWordmark));
    Assert.areEqual("logos/teamrun-wordmark-on-dark.svg", Logos.fileOf(Logo.TeamRunWordmark, Background.Dark));
    Assert.areEqual("logos/commitline-wordmark-on-light.svg", Logos.fileOf(Logo.CommitlineWordmark, Background.Light));
  }
}
