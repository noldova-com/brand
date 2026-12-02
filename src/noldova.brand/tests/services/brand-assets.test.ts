/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BrandAssets, BrandException } from "@noldova/brand";

@TestClass
export class BrandAssetsTests {
  @TestMethod
  public namesTheIconsAndTheLogosFolders(): void {
    Assert.areEqual(JSON.stringify(["icons", "logos"]), JSON.stringify(new BrandAssets().folders()));
  }

  @TestMethod
  public listsEachSourceWithTheFilesItBuilds(): void {
    const listed = new BrandAssets().sources().map(t => `${t.folder} ${t.path}: ${t.builtFiles.map(f => f.path).join(" ")}`);

    Assert.areEqual(
      JSON.stringify([
        "icons icons/teamrun.svg: icons/teamrun.svg",
        "icons icons/commitline.svg: icons/commitline.svg",
        "icons icons/desktop.svg: icons/desktop.svg",
        "icons icons/terminal.svg: icons/terminal.svg",
        "icons icons/browser.svg: icons/browser.svg",
        "icons icons/noldova.svg: icons/noldova.svg icons/noldova-16.svg icons/noldova-32.svg icons/noldova-64.svg icons/noldova-256.svg",
        "logos logos/noldova-wordmark.svg: logos/noldova-wordmark-on-dark.svg logos/noldova-wordmark-on-light.svg",
        "logos logos/teamrun-wordmark.svg: logos/teamrun-wordmark-on-dark.svg logos/teamrun-wordmark-on-light.svg",
        "logos logos/commitline-wordmark.svg: logos/commitline-wordmark-on-dark.svg logos/commitline-wordmark-on-light.svg",
        "logos logos/commander-wordmark.svg: logos/commander-wordmark-on-dark.svg logos/commander-wordmark-on-light.svg"
      ]),
      JSON.stringify(listed));
  }

  @TestMethod
  public async shipsEachBuiltFileAsItsSourceBuildsItNow(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      const source = await readFile(asset.path, "utf8");
      for (const builtFile of asset.builtFiles) {
        const shipped = await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/${builtFile.path}`)), "utf8");

        Assert.areEqual(builtFile.build(source), shipped, builtFile.path);
      }
    }
  }

  @TestMethod
  public async acceptsTheRepositorysFoldersAsTheyAre(): Promise<void> {
    const assets = new BrandAssets();
    for (const folder of assets.folders())
      assets.checkFolder(folder, await readdir(folder));
  }

  @TestMethod
  public refusesAFolderWithAFileTooManyOrTooFew(): void {
    const assets = new BrandAssets();
    const extra = Assert.throws(
      () => assets.checkFolder("logos", ["commander-wordmark.svg", "commitline-wordmark.svg", "noldova-wordmark.svg", "teamrun-wordmark.svg", "other.svg"]),
      BrandException);
    const missing = Assert.throws(() => assets.checkFolder("logos", ["noldova-wordmark.svg", "teamrun-wordmark.svg"]), BrandException);

    Assert.areEqual(
      "logos/ must hold exactly logos/commander-wordmark.svg, logos/commitline-wordmark.svg, logos/noldova-wordmark.svg, logos/teamrun-wordmark.svg, "
        + "one source for each, but holds logos/commander-wordmark.svg, logos/commitline-wordmark.svg, logos/noldova-wordmark.svg, logos/other.svg, logos/teamrun-wordmark.svg.",
      extra.message);
    Assert.areEqual(
      "logos/ must hold exactly logos/commander-wordmark.svg, logos/commitline-wordmark.svg, logos/noldova-wordmark.svg, logos/teamrun-wordmark.svg, "
        + "one source for each, but holds logos/noldova-wordmark.svg, logos/teamrun-wordmark.svg.",
      missing.message);
  }
}
