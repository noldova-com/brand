/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Background } from "../enums/background.js";
import { Logo } from "../enums/logo.js";
import { Resources } from "../resources.js";

export class Logos {
  public static nameOf(logo: Logo): string {
    switch (logo) {
      case Logo.NoldovaWordmark:
        return Resources.noldovaName;
      case Logo.TeamRunWordmark:
        return Resources.teamRunName;
      case Logo.CommitlineWordmark:
        return Resources.commitlineName;
      case Logo.CommanderWordmark:
        return Resources.commanderName;
    }
  }

  public static inkOn(background: Background): string {
    switch (background) {
      case Background.Dark:
        return "#ffffff";
      case Background.Light:
        return "#3b3b3b";
    }
  }

  public static sourceOf(logo: Logo): string {
    return Resources.formatLogoSource(logo);
  }

  public static fileOf(logo: Logo, background: Background): string {
    return Resources.formatLogoFile(logo, background);
  }
}
