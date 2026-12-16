"use client";

import { cn } from "@mono/utils";
import { ChevronsLeft } from "lucide-react";
import type { ReactNode } from "react";

import { PlainButton } from "../ui/plain-button.js";
import { Sidebar, SidebarContent, SidebarHeader, useSidebar } from "../ui/sidebar.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip.js";
import {
  appShellEntryHref,
  appShellEntryMatches,
  findActiveAppShellEntry,
  findActiveMenuHref,
  isAppShellGroup,
  isRouteActive,
} from "./menu.js";
import type {
  AppShellEntry,
  AppShellLink,
  AppShellLinkComponent,
  AppShellUser,
  AppShellUserMenuItem,
} from "./types.js";
import { UserFooter } from "./user-footer.js";

const LINK_BASE =
  "relative flex w-full items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors";
const LINK_ACTIVE =
  "bg-primary/10 text-primary before:absolute before:inset-y-1.5 before:left-0 before:w-1 before:rounded-r-full before:bg-primary";
const LINK_IDLE = "text-sidebar-foreground hover:bg-sidebar-foreground/10";

/** `modern`: a filled pill for the active page and roomier rows. */
const MODERN_LINK_BASE =
  "relative flex w-full items-center gap-3 rounded-xl px-3.5 text-left text-sm transition-all";
const MODERN_LINK_ACTIVE =
  "bg-primary text-primary-foreground shadow-md shadow-primary/25 [&_svg]:text-primary-foreground";
const MODERN_LINK_IDLE =
  "text-sidebar-foreground/80 hover:bg-primary/10 hover:text-primary [&_svg]:text-sidebar-foreground/60 hover:[&_svg]:text-primary";

/**
 * `modern`: rounded right corners, a soft shadow instead of the border, a faint brand wash.
 * The dark sidebar color is translucent, so the page color sits behind it and hides the top
 * bar that runs under the corner.
 */
const MODERN_SIDEBAR =
  "bg-background md:rounded-r-[28px] group-data-[side=left]:border-r-0 shadow-[6px_0_28px_rgba(15,23,42,0.08)] dark:shadow-[6px_0_28px_rgba(0,0,0,0.45)] [&>[data-slot=sidebar-inner]]:overflow-hidden [&>[data-slot=sidebar-inner]]:rounded-r-[28px] [&>[data-slot=sidebar-inner]]:bg-gradient-to-b [&>[data-slot=sidebar-inner]]:from-primary/[0.07] [&>[data-slot=sidebar-inner]]:via-sidebar [&>[data-slot=sidebar-inner]]:to-sidebar";

export type AppShellAppearance = "default" | "modern";

export type AppSidebarProps = {
  menu: AppShellEntry[];
  pathname: string;
  linkComponent: AppShellLinkComponent;
  brand: ReactNode;
  brandMark?: ReactNode;
  user?: AppShellUser | null;
  userLoading: boolean;
  userMenu: AppShellUserMenuItem[];
  onLogout?: () => void;
  appVersion?: string;
  /** Visual style of the desktop sidebar. Default `modern`. */
  appearance?: AppShellAppearance;
};

/**
 * The shell's desktop sidebar, in one of three layouts:
 * - wide (expanded): logo, labelled menu, user footer;
 * - nested (expanded, on a group's route): icon rail + a panel listing the group;
 * - collapsed: icon rail only.
 *
 * Nothing renders on mobile: there the bottom nav and its Pengaturan screen take over.
 */
export function AppSidebar({
  menu,
  pathname,
  linkComponent: Link,
  brand,
  brandMark,
  user,
  userLoading,
  userMenu,
  onLogout,
  appVersion,
  appearance = "modern",
}: AppSidebarProps) {
  const modern = appearance === "modern";
  const { state, isMobile, toggleSidebar } = useSidebar();
  if (isMobile) return null;

  const collapsed = state === "collapsed";
  const active = findActiveAppShellEntry(menu, pathname);
  const nestedGroup = active && isAppShellGroup(active) ? active : null;

  const isActive = (href: string) => isRouteActive(href, pathname);
  const activeHref = findActiveMenuHref(menu, pathname);

  const collapseToggle = (
    <PlainButton
      type="button"
      onClick={toggleSidebar}
      aria-label={collapsed ? "Buka sidebar" : "Ciutkan sidebar"}
      className="rounded-md p-1 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
    >
      <ChevronsLeft className={cn("size-6 transition-transform", collapsed && "rotate-180")} />
    </PlainButton>
  );

  const rail = (
    <nav aria-label="Menu" className="flex flex-col items-center gap-2">
      {menu.map((entry) => {
        const Icon = entry.icon;
        const current = appShellEntryMatches(entry, pathname);
        return (
          <Tooltip key={entry.label}>
            <TooltipTrigger asChild>
              <span className="inline-flex">
                <Link
                  href={appShellEntryHref(entry)}
                  aria-label={entry.label}
                  aria-current={current ? "page" : undefined}
                  data-testid={entry.testId}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl transition-colors",
                    current
                      ? "bg-primary/10 text-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
                  )}
                >
                  <Icon className="size-5" />
                </Link>
              </span>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={20} showArrow={false}>
              {entry.label}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );

  /** A menu row. `groupRow` marks a group's own row: it links to the first page, never current. */
  const pageLink = (
    link: AppShellLink,
    { child = false, groupRow = false }: { child?: boolean; groupRow?: boolean } = {}
  ) => {
    const Icon = link.icon;
    const current = !groupRow && link.href === activeHref;
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={current ? "page" : undefined}
        data-testid={link.testId}
        className={cn(
          modern ? MODERN_LINK_BASE : LINK_BASE,
          modern ? "py-3" : "py-2.5",
          child ? "font-medium" : "font-semibold",
          modern
            ? current
              ? MODERN_LINK_ACTIVE
              : MODERN_LINK_IDLE
            : current
              ? LINK_ACTIVE
              : LINK_IDLE
        )}
      >
        {Icon && <Icon className={cn("shrink-0", modern ? "size-[18px]" : "size-4")} />}
        <span className="min-w-0 truncate">{link.label}</span>
      </Link>
    );
  };

  const footer = (
    <UserFooter
      user={user}
      loading={userLoading}
      collapsed={collapsed || nestedGroup !== null}
      menu={userMenu}
      onLogout={onLogout}
      appVersion={appVersion}
      isActive={isActive}
      linkComponent={Link}
      appearance={appearance}
    />
  );

  let body: ReactNode;
  if (collapsed) {
    body = (
      <>
        <SidebarHeader className="flex flex-row items-center justify-center px-4 pt-3">
          {collapseToggle}
        </SidebarHeader>
        <SidebarContent className="overflow-x-hidden p-1">{rail}</SidebarContent>
        {footer}
      </>
    );
  } else if (nestedGroup) {
    body = (
      <div className="flex h-full w-full">
        <div className="flex w-16 shrink-0 flex-col items-center gap-2 border-r border-border pt-3">
          {collapseToggle}
          <div className="mt-1">{rail}</div>
          <div className="mt-auto w-full">{footer}</div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="flex items-center gap-2 px-4 pt-4 pb-2">
            <div className="shrink-0">{brandMark ?? brand}</div>
            <span aria-hidden className="h-5 w-px shrink-0 bg-border" />
            <h2 className="min-w-0 truncate text-base font-semibold" title={nestedGroup.label}>
              {nestedGroup.label}
            </h2>
          </div>
          <hr className="mx-2 mb-1 shrink-0 border-sidebar-foreground/10" />
          <nav
            aria-label={nestedGroup.label}
            className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-3 pt-1"
          >
            {nestedGroup.children.map((child) => pageLink(child, { child: true }))}
          </nav>
        </div>
      </div>
    );
  } else {
    body = (
      <>
        <SidebarHeader
          className={cn(
            // items-start: a tall brand (logo, caption, org chip) keeps the toggle on its top row.
            "flex flex-row items-start justify-between gap-2",
            modern ? "px-5 pt-6 pb-2" : "px-4 pt-3"
          )}
        >
          <div className="min-w-0">{brand}</div>
          {collapseToggle}
        </SidebarHeader>
        <SidebarContent className="overflow-x-hidden">
          <nav
            aria-label="Menu"
            className={cn("flex flex-col", modern ? "gap-1.5 px-4 pt-5" : "gap-0.5 px-3 pt-3")}
          >
            {/* A group's routes open the nested layout, so here a group is one row. */}
            {menu.map((entry) =>
              isAppShellGroup(entry)
                ? pageLink({ ...entry, href: appShellEntryHref(entry) }, { groupRow: true })
                : pageLink(entry)
            )}
          </nav>
        </SidebarContent>
        {footer}
      </>
    );
  }

  return (
    <Sidebar
      collapsible="icon"
      className={cn(
        "overflow-x-hidden text-sidebar-foreground transition-[width] duration-300 ease-in-out",
        modern
          ? MODERN_SIDEBAR
          : "rounded-none shadow-[2px_0_8px_rgba(0,0,0,0.04)] dark:shadow-[2px_0_8px_rgba(0,0,0,0.4)]"
      )}
    >
      {body}
    </Sidebar>
  );
}
