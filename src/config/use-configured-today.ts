"use client";

import { useEffect, useMemo, useState } from "react";

import { useUiConfig } from "./ui-config.js";

/** "YYYY-MM-DD" for now in `timeZone` (`"local"` = the browser zone). */
function dateStringIn(timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    ...(timeZone === "local" ? {} : { timeZone }),
  }).format(new Date());
}

/**
 * Today's calendar date in the zone set on `UiConfigProvider` (`timeZone`),
 * as a LOCAL-midnight `Date` for date pickers. Refreshes on focus/visibility
 * and on a light interval, so a tab left open across midnight advances.
 */
export function useConfiguredToday(): Date {
  const { timeZone } = useUiConfig();
  const [today, setToday] = useState(() => dateStringIn(timeZone));

  useEffect(() => {
    const tick = () => setToday(dateStringIn(timeZone));
    tick();
    const onVisibility = () => {
      if (document.visibilityState === "visible") tick();
    };
    window.addEventListener("focus", tick);
    document.addEventListener("visibilitychange", onVisibility);
    const id = setInterval(tick, 60000);
    return () => {
      window.removeEventListener("focus", tick);
      document.removeEventListener("visibilitychange", onVisibility);
      clearInterval(id);
    };
  }, [timeZone]);

  return useMemo(() => {
    const [y, m, d] = today.split("-").map(Number);
    return new Date(y as number, (m as number) - 1, d);
  }, [today]);
}
