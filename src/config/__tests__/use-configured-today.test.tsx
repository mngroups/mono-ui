import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { UiConfigProvider } from "../ui-config.js";
import { useConfiguredToday } from "../use-configured-today.js";

const wrap =
  (timeZone?: string) =>
  ({ children }: { children: ReactNode }) => (
    <UiConfigProvider timeZone={timeZone}>{children}</UiConfigProvider>
  );

const ymd = (d: Date) => [d.getFullYear(), d.getMonth() + 1, d.getDate()];

describe("useConfiguredToday", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // 2026-05-15 23:30 UTC: already May 16 in Asia/Makassar (UTC+8), May 15 in UTC.
    vi.setSystemTime(new Date("2026-05-15T23:30:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("defaults to the WITA day", () => {
    const { result } = renderHook(() => useConfiguredToday());
    expect(ymd(result.current)).toEqual([2026, 5, 16]);
  });

  it("uses the given IANA zone", () => {
    const { result } = renderHook(() => useConfiguredToday(), { wrapper: wrap("UTC") });
    expect(ymd(result.current)).toEqual([2026, 5, 15]);
  });

  it("uses the browser's local day for 'local'", () => {
    const now = new Date();
    const { result } = renderHook(() => useConfiguredToday(), { wrapper: wrap("local") });
    expect(ymd(result.current)).toEqual(ymd(now));
  });

  it("follows a zone change", () => {
    let tz = "UTC";
    const { result, rerender } = renderHook(() => useConfiguredToday(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <UiConfigProvider timeZone={tz}>{children}</UiConfigProvider>
      ),
    });
    expect(ymd(result.current)).toEqual([2026, 5, 15]);
    tz = "Asia/Makassar";
    rerender();
    expect(ymd(result.current)).toEqual([2026, 5, 16]);
  });

  it("advances on interval, focus and visibility", () => {
    const { result } = renderHook(() => useConfiguredToday(), { wrapper: wrap("UTC") });
    vi.setSystemTime(new Date("2026-05-16T00:30:00Z"));
    act(() => {
      vi.advanceTimersByTime(60000);
    });
    expect(ymd(result.current)).toEqual([2026, 5, 16]);

    vi.setSystemTime(new Date("2026-05-17T00:30:00Z"));
    act(() => {
      window.dispatchEvent(new Event("focus"));
    });
    expect(ymd(result.current)).toEqual([2026, 5, 17]);

    vi.setSystemTime(new Date("2026-05-18T00:30:00Z"));
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(ymd(result.current)).toEqual([2026, 5, 18]);

    vi.setSystemTime(new Date("2026-05-19T00:30:00Z"));
    const spy = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(ymd(result.current)).toEqual([2026, 5, 18]);
    spy.mockRestore();
  });

  it("stops listening on unmount", () => {
    const { unmount } = renderHook(() => useConfiguredToday());
    const remove = vi.spyOn(window, "removeEventListener");
    unmount();
    expect(remove).toHaveBeenCalledWith("focus", expect.any(Function));
  });
});
