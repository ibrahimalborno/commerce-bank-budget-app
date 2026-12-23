import type { Preferences } from "./budgetContext";
import { getUser } from "./session";
import { load, save } from "./storage";

const defaults: Preferences = {
  theme: "green",
  name: "",
  billReminders: true,
  limitWarnings: true,
};

// Kept apart for each person who signs in on this browser.
const key = () => `preferences-${getUser()?.user_id ?? "visitor"}`;

export const loadPreferences = () => load(key(), defaults);
export const savePreferences = (prefs: Preferences) => save(key(), prefs);

export function applyTheme({ theme }: Preferences) {
  document.documentElement.dataset.theme = theme;
}
