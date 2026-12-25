/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { App } from "../enums/app.js";
import { AppGroup } from "../enums/app-group.js";
import { Background } from "../enums/background.js";
import { Resources } from "../resources.js";
import { GroupColours } from "./group-colours.js";

export class AppIcons {
  public static nameOf(app: App): string {
    switch (app) {
      case App.TeamRun:
        return Resources.teamRunName;
      case App.Commitline:
        return Resources.commitlineName;
      case App.Desktop:
        return Resources.desktopName;
      case App.Terminal:
        return Resources.terminalName;
      case App.Commander:
        return Resources.commanderName;
      case App.Browser:
        return Resources.browserName;
    }
  }

  public static groupOf(app: App): AppGroup {
    switch (app) {
      case App.TeamRun:
        return AppGroup.Agents;
      case App.Commitline:
      case App.Terminal:
      case App.Commander:
        return AppGroup.DeveloperTools;
      case App.Desktop:
        return AppGroup.Platform;
      case App.Browser:
        return AppGroup.Web;
    }
  }

  public static colourOf(app: App): string {
    return GroupColours.of(AppIcons.groupOf(app));
  }

  public static fileOf(app: App): string {
    return Resources.formatIconFile(app);
  }

  public static smallFileOf(app: App): string | null {
    return app === App.Browser ? Resources.formatSmallIconFile(app) : null;
  }

  public static glyphFileOf(app: App, background: Background): string {
    return Resources.formatGlyphFile(app, background);
  }
}
