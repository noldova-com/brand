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
  private static readonly FILL_ATTRIBUTE: RegExp = /\sfill="/u;
  private static readonly OTHER_PAINT: RegExp = /\sstyle\s*=|<style[\s>/]|\s(?:fill|stroke)\s*=\s*[^"\s]|\s(?:fill|stroke)(?:\s+=|=\s)|\s(?:stop-)?color\s*=/u;
  private static readonly PAINTED_SHAPES: ReadonlySet<string> = new Set(["circle", "ellipse", "path", "polygon", "polyline", "rect", "text"]);
  private static readonly SPACE_BETWEEN_TAGS: RegExp = />\s+</gu;
  private static readonly TAG: RegExp = /<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/gu;

  public static colourValues(source: string): string[] {
    return source.split(SvgText.COLOUR_ATTRIBUTE).slice(1).map(t => t.slice(0, t.indexOf(Resources.quote)));
  }

  public static setsPaintOtherwise(source: string): boolean {
    return SvgText.OTHER_PAINT.test(source);
  }

  public static unfilledShapes(source: string): string[] {
    const shapes: string[] = [];
    const filled: boolean[] = [false];
    for (const [, closing = "", name = "", attributes = "", selfClosing = ""] of source.matchAll(SvgText.TAG)) {
      if (closing === Resources.slash) {
        filled.pop();
        continue;
      }

      const isFilled = filled[filled.length - 1] === true || SvgText.FILL_ATTRIBUTE.test(attributes);
      if (SvgText.PAINTED_SHAPES.has(name) && !isFilled)
        shapes.push(Resources.formatTag(name));

      if (selfClosing !== Resources.slash)
        filled.push(isFilled);
    }

    return shapes;
  }

  public static minify(source: string): string {
    return source.replace(SvgText.SPACE_BETWEEN_TAGS, Resources.tagJoin).trim();
  }
}
