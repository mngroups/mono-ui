"use client";

import { createContext, type ReactNode, useContext } from "react";

export type UiConfig = {
  /**
   * Modern mobile chrome: DynamicModal pins its header/footer on phones and
   * StickyFormFooter pins form actions above the bottom navigation.
   */
  mobileNavV2: boolean;
  /**
   * Zone that decides "today" in date pickers: `"local"` (the viewer's browser
   * zone) or an IANA name such as `"Asia/Makassar"` (the default).
   */
  timeZone: "local" | (string & {});
};

const DEFAULT_UI_CONFIG: UiConfig = { mobileNavV2: false, timeZone: "Asia/Makassar" };

const UiConfigContext = createContext<UiConfig>(DEFAULT_UI_CONFIG);

/** App-wide switches for @mono/ui components (e.g. wire `mobileNavV2` to a feature flag). */
export function UiConfigProvider({
  children,
  ...config
}: Partial<UiConfig> & { children: ReactNode }) {
  // An explicit `undefined` (e.g. `timeZone={process.env.X}` unset) keeps the default
  // instead of overriding it: an undefined `timeZone` would fall back to the machine's zone.
  const set = Object.fromEntries(
    Object.entries(config).filter(([, value]) => value !== undefined)
  ) as Partial<UiConfig>;
  return (
    <UiConfigContext.Provider value={{ ...DEFAULT_UI_CONFIG, ...set }}>
      {children}
    </UiConfigContext.Provider>
  );
}

export function useUiConfig(): UiConfig {
  return useContext(UiConfigContext);
}
