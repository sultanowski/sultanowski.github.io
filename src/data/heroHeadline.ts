import { t, type Locale } from "./i18n";

export type HeroKey = "A1" | "A2" | "A3" | "A4" | "A5" | "A6" | "O1" | "O2" | "O3" | "O4" | "O5" | "O6" | "E1" | "E2" | "E3" | "E4" | "E5" | "E6";

const loopSequence: [string, string, string][] = [
  ["A1", "O1", "E1"],
  ["A1", "O1", "E2"],
  ["A2", "O1", "E2"],
  ["A2", "O1", "E3"],
  ["A2", "O6", "E3"],
  ["A6", "O6", "E3"],
  ["A6", "O5", "E3"],
  ["A4", "O5", "E3"],
  ["A4", "O5", "E5"],
  ["A4", "O4", "E5"],
  ["A2", "O4", "E5"],
  ["A2", "O4", "E4"],
  ["A2", "O3", "E4"],
  ["A3", "O3", "E4"],
  ["A3", "O3", "E6"],
  ["A3", "O2", "E6"],
  ["A1", "O2", "E6"],
  ["A1", "O2", "E1"],
];

const actionKeys = ["A1", "A2", "A3", "A4", "A5", "A6"] as const;
const objectKeys = ["O1", "O2", "O3", "O4", "O5", "O6"] as const;
const effectKeys = ["E1", "E2", "E3", "E4", "E5", "E6"] as const;

function getDictionary(locale: Locale) {
  return {
    actions: Object.fromEntries(actionKeys.map(k => [k, t(`hero.actions.${k}`, locale)])),
    objects: Object.fromEntries(objectKeys.map(k => [k, t(`hero.objects.${k}`, locale)])),
    effects: Object.fromEntries(effectKeys.map(k => [k, t(`hero.effects.${k}`, locale)])),
  };
}

export function getHeroHeadline(locale: Locale = "pl") {
  const dictionary = getDictionary(locale);
  const initialStep = loopSequence[0];
  const initialAction = dictionary.actions[initialStep[0] as keyof typeof dictionary.actions];
  const initialObject = dictionary.objects[initialStep[1] as keyof typeof dictionary.objects];
  const initialEffect = dictionary.effects[initialStep[2] as keyof typeof dictionary.effects];
  return { dictionary, loopSequence, initialAction, initialObject, initialEffect };
}

// Default export for backward compatibility (PL)
const heroHeadline = getHeroHeadline("pl");
export default heroHeadline;
