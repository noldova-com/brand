/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Resources } from "../resources.js";

export class SvgText {
  private static readonly COLOUR_ATTRIBUTE: RegExp = /\s(?:fill|stroke)="/u;
  private static readonly SPACE_BETWEEN_TAGS: RegExp = />\s+</gu;

  public static colourValues(source: string): string[] {
    return source.split(SvgText.COLOUR_ATTRIBUTE).slice(1).map(t => t.slice(0, t.indexOf(Resources.quote)));
  }

  public static minify(source: string): string {
    return source.replace(SvgText.SPACE_BETWEEN_TAGS, Resources.tagJoin).trim();
  }
}
