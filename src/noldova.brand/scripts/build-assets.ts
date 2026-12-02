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

import { chromium } from "playwright";

import type * as Brand from "../src/api/index.js";

const buildFolder = process.argv[3] ?? "";
const brand: typeof Brand = await import(pathToFileURL(join(buildFolder, "api", "index.js")).href);
const assets = new brand.BrandAssets();
const largest = 1024;
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: largest, height: largest } });

async function renderAsync(svg: string, size: number): Promise<Uint8Array> {
  await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent"><img width="${size}" height="${size}" src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}"></body></html>`);
  await page.evaluate("Promise.all([...document.images].map(t => t.decode()))");

  return await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}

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
        rendered.push(new brand.RenderedImage(image.size, await renderAsync(image.build(text), image.size)));

      await writeFile(join(buildFolder, rasterFile.path), rasterFile.write(rendered));
    }
  }
}
catch (exception) {
  if (!(exception instanceof brand.BrandException))
    throw exception;

  console.error(exception.message);
  process.exitCode = 1;
}
finally {
  await browser.close();
}
