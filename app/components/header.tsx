"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DarkThemeToggle,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  useNavbarContext,
} from "flowbite-react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/certifications", label: "Certifications" },
  { href: "/leadership", label: "Leadership" },
  { href: "/publications", label: "Publications" },
  { href: "/videos", label: "Videos" },
  { href: "/projects", label: "Projects" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

// Row shape is shared; only the ink and the active rule differ. Mobile rows read
// as a plain list under the brand, desktop links sit flush with the header
// baseline and mark the active route with a one-pixel accent rule. That rule is
// the active link's only underline, so text decoration is suppressed from `md`
// up (where the rule is drawn) with the important modifier — the global
// `a:hover` underline lives in the base layer and must never re-apply here.
const navLinkBase =
  "block border-0 px-0 py-2.5 text-sm transition-colors md:relative md:p-0";

const navLinkState = (active: boolean) =>
  active
    ? "bg-transparent font-medium text-accent md:text-accent md:no-underline! dark:text-accent md:after:absolute md:after:-bottom-1.5 md:after:inset-x-0 md:after:h-px md:after:bg-accent md:after:content-['']"
    : "border-transparent text-muted hover:bg-accent-soft hover:text-accent dark:border-transparent dark:text-muted dark:hover:bg-accent-soft dark:hover:text-accent md:hover:bg-transparent md:hover:text-accent md:dark:hover:bg-transparent md:dark:hover:text-accent";

const toggleClass =
  "rounded-sm text-muted transition-colors hover:bg-accent-soft hover:text-accent focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-paper dark:text-muted dark:hover:bg-accent-soft dark:hover:text-accent dark:focus:ring-accent dark:focus:ring-offset-paper";

// The navbar fills the header band instead of painting its own surface, and its
// inner row reuses the page container so the brand lines up with the hero.
const navbarTheme = {
  root: {
    inner: {
      base: "container-page flex flex-wrap items-center justify-between",
    },
  },
};

const collapseTheme = {
  list: "mt-2 flex flex-col border-t border-border pt-1 md:mt-0 md:flex-row md:border-0 md:pt-0 md:space-x-4 md:text-sm md:font-medium lg:space-x-8",
};

// Flowbite keeps the menu state in context but does not expose aria-expanded on
// its toggle, so read the state here and pass the accessible attributes down.
function NavbarControls() {
  const { isOpen } = useNavbarContext();
  const expanded = isOpen ?? false;

  return (
    <div className="flex items-center gap-2 md:order-2">
      <DarkThemeToggle className={toggleClass} />
      <NavbarToggle
        aria-controls="main-navigation"
        aria-expanded={expanded}
        aria-label={expanded ? "Close main menu" : "Open main menu"}
        className={toggleClass}
      />
    </div>
  );
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper">
      <Navbar
        aria-label="Main navigation"
        fluid
        theme={navbarTheme}
        className="bg-paper px-0 py-3 sm:px-0 md:py-4 dark:bg-paper"
      >
        <span className="self-center whitespace-nowrap font-mono text-base font-medium tracking-tight transition-colors md:text-lg">
          {"<^^/>"}
        </span>

        <NavbarControls />

        <NavbarCollapse id="main-navigation" theme={collapseTheme}>
          {navigation.map(({ href, label }) => {
            const active = isActive(pathname, href);

            return (
              <NavbarLink
                key={href}
                as={Link}
                href={href}
                active={active}
                aria-current={active ? "page" : undefined}
                className={`${navLinkBase} ${navLinkState(active)}`}
              >
                {label}
              </NavbarLink>
            );
          })}
        </NavbarCollapse>
      </Navbar>
    </header>
  );
}
