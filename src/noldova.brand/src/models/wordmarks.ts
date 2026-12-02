/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Logo } from "../enums/logo.js";
import { WordmarkLayout } from "./wordmark-layout.js";

export class Wordmarks {
  private static readonly NOLDOVA: WordmarkLayout = new WordmarkLayout(
    [["N", 0], ["O", 33.463], ["L", 32.291], ["D", 25.651], ["O", 25.13], ["V", 20.182], ["A", -2.636]], 0, 197.396, 194.141);
  private static readonly TEAMRUN: WordmarkLayout = new WordmarkLayout(
    [["T", 0], ["E", 22.917], ["A", 17.058], ["M", 26.692], ["R", 39.453], ["U", 33.463], ["N", 42.318]], 56.203, 201.396, 252.344);
  private static readonly COMMITLINE: WordmarkLayout = new WordmarkLayout(
    [["C", 0], ["O", 25.911], ["M", 31.38], ["M", 38.021], ["I", 41.276], ["T", 24.74], ["L", 22.136], ["I", 26.953], ["N", 43.75], ["E", 42.318]],
    56.203, 201.396, 252.344);
  private static readonly COMMANDER: WordmarkLayout = new WordmarkLayout(
    [["C", 0], ["O", 25.911], ["M", 31.38], ["M", 38.021], ["A", 26.953], ["N", 26.953], ["D", 26.953], ["E", 26.953], ["R", 26.953]],
    56.203, 201.396, 252.344);
  public static readonly capHeight: number = 190.844;

  public static layoutOf(logo: Logo): WordmarkLayout {
    switch (logo) {
      case Logo.NoldovaWordmark:
        return Wordmarks.NOLDOVA;
      case Logo.TeamRunWordmark:
        return Wordmarks.TEAMRUN;
      case Logo.CommitlineWordmark:
        return Wordmarks.COMMITLINE;
      case Logo.CommanderWordmark:
        return Wordmarks.COMMANDER;
    }
  }
}
