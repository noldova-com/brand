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

import type * as Brand from "../src/api/index.js";

const buildFolder = process.argv[3] ?? "";
const brand: typeof Brand = await import(pathToFileURL(join(buildFolder, "api", "index.js")).href);
const assets = new brand.BrandAssets();

try {
  for (const folder of assets.folders()) {
    assets.checkFolder(folder, await readdir(folder));
    await mkdir(join(buildFolder, folder), { recursive: true });
  }

  for (const source of assets.sources()) {
    const text = await readFile(source.path, "utf8");
    for (const builtFile of source.builtFiles)
      await writeFile(join(buildFolder, builtFile.path), builtFile.build(text));
  }
}
catch (exception) {
  if (!(exception instanceof brand.BrandException))
    throw exception;

  console.error(exception.message);
  process.exitCode = 1;
}
