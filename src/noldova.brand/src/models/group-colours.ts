/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { AppGroup } from "../enums/app-group.js";

export class GroupColours {
  public static of(group: AppGroup): string {
    switch (group) {
      case AppGroup.Agents:
        return "#3b5bdb";
      case AppGroup.DeveloperTools:
        return "#0c8a76";
      case AppGroup.Office:
        return "#e8590c";
      case AppGroup.Communication:
        return "#2f9e44";
      case AppGroup.Creative:
        return "#c2255c";
      case AppGroup.Business:
        return "#9c36b5";
      case AppGroup.Platform:
        return "#495057";
      case AppGroup.Web:
        return "#7048e8";
    }
  }
}
