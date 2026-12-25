/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { App, AppGroup, AppIcons, Background } from "@noldova/brand";

@TestClass
export class AppIconsTests {
  @TestMethod
  public namesEachApp(): void {
    Assert.areEqual("TeamRun", AppIcons.nameOf(App.TeamRun));
    Assert.areEqual("Commitline", AppIcons.nameOf(App.Commitline));
    Assert.areEqual("Desktop", AppIcons.nameOf(App.Desktop));
    Assert.areEqual("Terminal", AppIcons.nameOf(App.Terminal));
    Assert.areEqual("Commander", AppIcons.nameOf(App.Commander));
    Assert.areEqual("Browser", AppIcons.nameOf(App.Browser));
  }

  @TestMethod
  public placesEachAppInItsGroupAndGivesItTheGroupsColour(): void {
    Assert.areEqual(AppGroup.Agents, AppIcons.groupOf(App.TeamRun));
    Assert.areEqual(AppGroup.DeveloperTools, AppIcons.groupOf(App.Commitline));
    Assert.areEqual(AppGroup.Platform, AppIcons.groupOf(App.Desktop));
    Assert.areEqual(AppGroup.DeveloperTools, AppIcons.groupOf(App.Terminal));
    Assert.areEqual(AppGroup.DeveloperTools, AppIcons.groupOf(App.Commander));
    Assert.areEqual(AppGroup.Web, AppIcons.groupOf(App.Browser));
    Assert.areEqual("#3b5bdb", AppIcons.colourOf(App.TeamRun));
    Assert.areEqual("#0c8a76", AppIcons.colourOf(App.Terminal));
    Assert.areEqual("#495057", AppIcons.colourOf(App.Desktop));
    Assert.areEqual("#7048e8", AppIcons.colourOf(App.Browser));
  }

  @TestMethod
  public givesEachBuiltIconsPathInThePackage(): void {
    Assert.areEqual("icons/teamrun.svg", AppIcons.fileOf(App.TeamRun));
    Assert.areEqual("icons/browser.svg", AppIcons.fileOf(App.Browser));
  }

  @TestMethod
  public namesTheSmallVersionOfAnIconThatBringsOneAndNoneForTheOthers(): void {
    Assert.areEqual("icons/browser-small.svg", AppIcons.smallFileOf(App.Browser));
    for (const app of Object.values(App).filter(t => t !== App.Browser))
      Assert.isNull(AppIcons.smallFileOf(app), app);
  }

  @TestMethod
  public givesEachGlyphFilesPathInThePackageForItsBackground(): void {
    Assert.areEqual("icons/commitline-glyph-on-light.svg", AppIcons.glyphFileOf(App.Commitline, Background.Light));
    Assert.areEqual("icons/teamrun-glyph-on-dark.svg", AppIcons.glyphFileOf(App.TeamRun, Background.Dark));
  }
}
