/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import "@noldova/context.core";
import { type Browser, chromium, type Page } from "playwright";

import type * as Brand from "../src/api/index.js";

import { FontFiles } from "./font-files.ts";

const buildFolder = process.argv[3] ?? String.empty;
const brand: typeof Brand = await import(pathToFileURL(join(buildFolder, "api", "index.js")).href);
const assets = new brand.BrandAssets();

class SvgRenderer {
  private static readonly LARGEST: number = 1024;

  private readonly browser: Browser;
  private readonly page: Page;

  private constructor(browser: Browser, page: Page) {
    this.browser = browser;
    this.page = page;
  }

  public static async launchAsync(): Promise<SvgRenderer> {
    const browser = await chromium.launch();
    const page = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: SvgRenderer.LARGEST, height: SvgRenderer.LARGEST } });

    return new SvgRenderer(browser, page);
  }

  public async renderAsync(svg: string, size: number): Promise<Uint8Array> {
    await this.page.setContent(`<!doctype html><html><body style="margin:0;background:transparent"><img width="${size}" height="${size}" src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}"></body></html>`);
    await this.page.evaluate("Promise.all([...document.images].map(t => t.decode()))");

    return await this.page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }

  public async closeAsync(): Promise<void> {
    await this.browser.close();
  }
}

const renderer = await SvgRenderer.launchAsync();

try {
  for (const folder of assets.folders()) {
    assets.checkFolder(folder, await readdir(folder));
    await mkdir(join(buildFolder, folder), { recursive: true });
  }

  for (const source of assets.sources()) {
    const text = await readFile(source.path, "utf8");
    for (const builtFile of source.builtFiles)
      await writeFile(join(buildFolder, builtFile.path), builtFile.build(text));

    for (const rasterFile of source.rasterFiles) {
      const rendered: Brand.RenderedImage[] = [];
      for (const image of rasterFile.images)
        rendered.push(new brand.RenderedImage(image.size, await renderer.renderAsync(image.build(text), image.size)));

      await writeFile(join(buildFolder, rasterFile.path), rasterFile.write(rendered));
    }
  }

  await FontFiles.buildAsync(brand, buildFolder);
}
catch (exception) {
  if (!(exception instanceof brand.BrandException))
    throw exception;

  console.error(exception.message);
  process.exitCode = 1;
}
finally {
  await renderer.closeAsync();
}
