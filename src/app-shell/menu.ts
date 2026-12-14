import type { AppShellEntry, AppShellGroup } from "./types.js";

export function isAppShellGroup(entry: AppShellEntry): entry is AppShellGroup {
  return entry.kind === "group";
}

/** Whether `pathname` is `href` or a page below it. */
export function isRouteActive(href: string, pathname: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The menu page the route belongs to: the longest matching href, so a page below another
 * (`/pengaturan/tagihan` under `/pengaturan`) marks only itself.
 */
export function findActiveMenuHref(entries: AppShellEntry[], pathname: string): string | undefined {
  let best: string | undefined;
  for (const entry of entries) {
    for (const link of isAppShellGroup(entry) ? entry.children : [entry]) {
      if (isRouteActive(link.href, pathname) && link.href.length > (best?.length ?? -1)) {
        best = link.href;
      }
    }
  }
  return best;
}

/** Where the entry links to: a group opens its first child. */
export function appShellEntryHref(entry: AppShellEntry): string {
  return isAppShellGroup(entry) ? entry.children[0].href : entry.href;
}

/** Whether `pathname` belongs to the entry (for a group: any of its children). */
export function appShellEntryMatches(entry: AppShellEntry, pathname: string): boolean {
  return isAppShellGroup(entry)
    ? entry.children.some((child) => isRouteActive(child.href, pathname))
    : isRouteActive(entry.href, pathname);
}

/** The entry the current route belongs to, if any. */
export function findActiveAppShellEntry(
  entries: AppShellEntry[],
  pathname: string
): AppShellEntry | undefined {
  return entries.find((entry) => appShellEntryMatches(entry, pathname));
}

/**
 * The entries a user may see: inaccessible pages go; a group keeps only its
 * accessible children and goes when none are left.
 */
export function filterAppShellMenu(
  entries: AppShellEntry[],
  canAccess: (href: string) => boolean
): AppShellEntry[] {
  return entries.flatMap((entry): AppShellEntry[] => {
    if (!isAppShellGroup(entry)) return canAccess(entry.href) ? [entry] : [];
    const children = entry.children.filter((child) => canAccess(child.href));
    return children.length ? [{ ...entry, children }] : [];
  });
}

/** Tabs the mobile bottom nav takes from `bottomNav`; Pengaturan is the sixth. */
export const MAX_BOTTOM_NAV_TABS = 5;

/** Whether `pathname` is exactly one of the menu's pages (a top-level item or a group's page). */
export function isAppShellMenuPage(entries: AppShellEntry[], pathname: string): boolean {
  return entries.some((entry) =>
    isAppShellGroup(entry)
      ? entry.children.some((child) => child.href === pathname)
      : entry.href === pathname
  );
}

/**
 * The menu minus the pages the bottom nav already has: what the mobile
 * Pengaturan screen lists. A group keeps its other pages and goes when none are left.
 */
export function appShellMenuWithout(
  entries: AppShellEntry[],
  hrefs: readonly string[]
): AppShellEntry[] {
  const taken = new Set(hrefs);
  return filterAppShellMenu(entries, (href) => !taken.has(href));
}
