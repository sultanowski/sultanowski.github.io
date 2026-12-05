export interface ConsentPreferences {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredConsent {
  version: 1;
  timestamp: string;
  preferences: ConsentPreferences;
}

export type ConsentSignals = {
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  analytics_storage: "granted" | "denied";
  functionality_storage: "granted" | "denied";
  personalization_storage: "granted" | "denied";
  security_storage: "granted";
};

const STORAGE_KEY = "sultanowski-cookie-consent-v1";

const deniedPreferences: ConsentPreferences = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

let memoryPreferences: ConsentPreferences | null = null;

function toSignals(preferences: ConsentPreferences): ConsentSignals {
  const marketing = preferences.marketing ? "granted" : "denied";
  const analytics = preferences.analytics ? "granted" : "denied";
  const preferencesEnabled = preferences.preferences ? "granted" : "denied";

  return {
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    analytics_storage: analytics,
    functionality_storage: preferencesEnabled,
    personalization_storage: preferencesEnabled,
    security_storage: "granted",
  };
}

function isValidConsent(value: unknown): value is StoredConsent {
  if (!value || typeof value !== "object") return false;

  const record = value as Partial<StoredConsent>;
  const preferences = record.preferences as Partial<ConsentPreferences> | undefined;

  return record.version === 1
    && typeof record.timestamp === "string"
    && !!preferences
    && preferences.necessary === true
    && typeof preferences.preferences === "boolean"
    && typeof preferences.analytics === "boolean"
    && typeof preferences.marketing === "boolean";
}

function readConsent(): StoredConsent | null {
  if (memoryPreferences) {
    return {
      version: 1,
      timestamp: "",
      preferences: memoryPreferences,
    };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    return isValidConsent(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeConsent(preferences: ConsentPreferences): boolean {
  memoryPreferences = preferences;

  const record: StoredConsent = {
    version: 1,
    timestamp: new Date().toISOString(),
    preferences,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

function ensureDataLayer() {
  const browserWindow = window as typeof window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };

  browserWindow.dataLayer ??= [];
  browserWindow.gtag ??= (...args: unknown[]) => {
    browserWindow.dataLayer?.push(args);
  };

  return browserWindow;
}

function sendConsentUpdate(preferences: ConsentPreferences) {
  const browserWindow = ensureDataLayer();
  browserWindow.gtag?.("consent", "update", toSignals(preferences));
}

function dispatchConsentChange(preferences: ConsentPreferences) {
  window.dispatchEvent(new CustomEvent("cookieconsent:change", {
    detail: { preferences, signals: toSignals(preferences) },
  }));
}

export function getConsentPreferences(): ConsentPreferences {
  const stored = readConsent();
  return stored?.preferences
    ? { ...stored.preferences }
    : { ...deniedPreferences };
}

export function hasConsentChoice(): boolean {
  return readConsent() !== null;
}

export function acceptAll(): void {
  const preferences: ConsentPreferences = {
    necessary: true,
    preferences: true,
    analytics: true,
    marketing: true,
  };

  writeConsent(preferences);
  sendConsentUpdate(preferences);
  dispatchConsentChange(preferences);
}

export function rejectAll(): void {
  const preferences = { ...deniedPreferences };

  writeConsent(preferences);
  sendConsentUpdate(preferences);
  dispatchConsentChange(preferences);
}

export function savePreferences(preferences: Pick<ConsentPreferences, "preferences" | "analytics" | "marketing">): void {
  const nextPreferences: ConsentPreferences = {
    necessary: true,
    preferences: preferences.preferences,
    analytics: preferences.analytics,
    marketing: preferences.marketing,
  };

  writeConsent(nextPreferences);
  sendConsentUpdate(nextPreferences);
  dispatchConsentChange(nextPreferences);
}

export function openCookieManager(): void {
  window.dispatchEvent(new CustomEvent("cookieconsent:open"));
}

export function closeCookieManager(): void {
  window.dispatchEvent(new CustomEvent("cookieconsent:close"));
}

const browserWindow = ensureDataLayer();

browserWindow.CookieConsent = {
  getPreferences: getConsentPreferences,
  hasChoice: hasConsentChoice,
  acceptAll,
  rejectAll,
  savePreferences,
  openManager: openCookieManager,
  closeManager: closeCookieManager,
};

const storedConsent = readConsent();
if (storedConsent) {
  sendConsentUpdate(storedConsent.preferences);
}

declare global {
  interface Window {
    CookieConsent: {
      getPreferences(): ConsentPreferences;
      hasChoice(): boolean;
      acceptAll(): void;
      rejectAll(): void;
      savePreferences(preferences: Pick<ConsentPreferences, "preferences" | "analytics" | "marketing">): void;
      openManager(): void;
      closeManager(): void;
    };
  }
}
