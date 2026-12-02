/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Logo } from "../enums/logo.js";
import { WordmarkLayout } from "./wordmark-layout.js";
import { WordmarkLetter } from "./wordmark-letter.js";

export class Wordmarks {
  private static readonly NOLDOVA: WordmarkLayout = new WordmarkLayout(
    [
      new WordmarkLetter("N", 0), new WordmarkLetter("O", 33.463), new WordmarkLetter("L", 32.291), new WordmarkLetter("D", 25.651),
      new WordmarkLetter("O", 25.13), new WordmarkLetter("V", 20.182), new WordmarkLetter("A", -2.636)],
    0, 197.396, 194.141);
  private static readonly TEAMRUN: WordmarkLayout = new WordmarkLayout(
    [
      new WordmarkLetter("T", 0), new WordmarkLetter("E", 22.917), new WordmarkLetter("A", 17.058), new WordmarkLetter("M", 26.692),
      new WordmarkLetter("R", 39.453), new WordmarkLetter("U", 33.463), new WordmarkLetter("N", 42.318)],
    56.203, 201.396, 252.344);
  private static readonly COMMITLINE: WordmarkLayout = new WordmarkLayout(
    [
      new WordmarkLetter("C", 0), new WordmarkLetter("O", 25.911), new WordmarkLetter("M", 31.38), new WordmarkLetter("M", 38.021),
      new WordmarkLetter("I", 41.276), new WordmarkLetter("T", 24.74), new WordmarkLetter("L", 22.136), new WordmarkLetter("I", 26.953),
      new WordmarkLetter("N", 43.75), new WordmarkLetter("E", 42.318)],
    56.203, 201.396, 252.344);
  private static readonly COMMANDER: WordmarkLayout = new WordmarkLayout(
    [
      new WordmarkLetter("C", 0), new WordmarkLetter("O", 25.911), new WordmarkLetter("M", 31.38), new WordmarkLetter("M", 38.021),
      new WordmarkLetter("A", 26.953), new WordmarkLetter("N", 26.953), new WordmarkLetter("D", 26.953), new WordmarkLetter("E", 26.953),
      new WordmarkLetter("R", 26.953)],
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
