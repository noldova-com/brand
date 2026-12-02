/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Background } from "../enums/background.js";
import { Logo } from "../enums/logo.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { Logos } from "../models/logos.js";
import { Resources } from "../resources.js";
import { SvgText } from "./svg-text.js";

export class LogoBuilder {
  public build(logo: Logo, background: Background, source: string): string {
    const name = Logos.nameOf(logo);
    const title = Resources.formatTitle(name);
    if (!source.startsWith(Resources.svgViewBoxStart) || !source.includes(title))
      throw new BrandException(Resources.formatNotALogo(logo, Resources.svgViewBoxStart, title));

    const subject = Resources.formatLogoSubject(logo);
    if (SvgText.setsPaintOtherwise(source))
      throw new BrandException(Resources.formatOtherPaint(subject));

    const unfilled = SvgText.unfilledShapes(source);
    if (unfilled.length > 0)
      throw new BrandException(Resources.formatUnfilledShapes(subject, unfilled.join(Resources.listJoin)));

    for (const value of SvgText.colourValues(source))
      if (value !== Resources.noColour && value !== Resources.currentColour)
        throw new BrandException(Resources.formatNotOneColour(logo, value));

    return SvgText.minify(source).replaceAll(Resources.formatColourValue(Resources.currentColour), Resources.formatColourValue(Logos.inkOn(background)));
  }
}
