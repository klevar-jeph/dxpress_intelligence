"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Brand } from "@/components/ui/brand";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const desktopButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverMenuRef = useRef<string | null>(null);
  const instanceId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      hoverMenuRef.current = null;
      setOpenMenu(null);
      setMobileOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (openMenu && headerRef.current && !headerRef.current.contains(event.target as Node)) {
        hoverMenuRef.current = null;
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => mobileCloseRef.current?.focus(), 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab" || !mobilePanelRef.current) return;
      const focusable = Array.from(
        mobilePanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuButton?.focus();
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/platform") return pathname === "/platform" || pathname === "/integrations";
    if (href.startsWith("/solutions")) return pathname.startsWith("/solutions");
    if (href.startsWith("/industries")) return pathname.startsWith("/industries");
    if (href === "/about") return ["/about", "/trust-security", "/partnerships"].includes(pathname);
    return false;
  };

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          scrolled || openMenu
            ? "border-white/10 bg-navy-deep/95 shadow-[0_12px_40px_rgba(2,12,24,0.18)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
        onKeyDown={(event) => {
          if (event.key === "Escape" && openMenu) {
            const label = openMenu;
            hoverMenuRef.current = null;
            setOpenMenu(null);
            desktopButtonRefs.current[label]?.focus();
          }
        }}
      >
        <Container className="flex h-[5.25rem] items-center justify-between gap-5">
          <Brand />

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {navigation.map((item) => {
                const expanded = openMenu === item.label;
                const menuId = `${instanceId}-${item.label}`;
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (item.children) {
                        hoverMenuRef.current = item.label;
                        setOpenMenu(item.label);
                      }
                    }}
                    onMouseLeave={(event) => {
                      if (
                        item.children &&
                        hoverMenuRef.current === item.label &&
                        !event.currentTarget.contains(document.activeElement)
                      ) {
                        hoverMenuRef.current = null;
                        setOpenMenu(null);
                      }
                    }}
                  >
                    {item.children ? (
                      <button
                        ref={(element) => {
                          desktopButtonRefs.current[item.label] = element;
                        }}
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={menuId}
                        onClick={() => {
                          if (expanded && hoverMenuRef.current !== item.label) {
                            setOpenMenu(null);
                          } else {
                            hoverMenuRef.current = null;
                            setOpenMenu(item.label);
                          }
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowDown") {
                            event.preventDefault();
                            hoverMenuRef.current = null;
                            setOpenMenu(item.label);
                            window.setTimeout(() => {
                              document.getElementById(menuId)?.querySelector<HTMLAnchorElement>("a")?.focus();
                            }, 20);
                          }
                        }}
                        className={cn(
                          "flex min-h-11 items-center gap-1.5 rounded-md px-3 py-2 text-[0.83rem] font-semibold transition-colors",
                          expanded || isActive(item.href) ? "text-mint" : "text-slate-200 hover:text-white",
                        )}
                      >
                        {item.label}
                        <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform", expanded && "rotate-180")} />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "flex min-h-11 items-center rounded-md px-3 py-2 text-[0.83rem] font-semibold transition-colors",
                          isActive(item.href) ? "text-mint" : "text-slate-200 hover:text-white",
                        )}
                      >
                        {item.label}
                      </Link>
                    )}

                    {item.children && expanded ? (
                      <div
                        id={menuId}
                        className={cn(
                          "absolute top-[calc(100%+0.75rem)] w-[25rem] overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_rgba(2,12,24,0.22)]",
                          item.label === "Solutions" && "w-[43rem]",
                          item.label === "Company" ? "right-0" : "left-0",
                        )}
                      >
                        <div className="border-b border-slate-100 px-4 py-3">
                          <p className="text-[0.65rem] font-bold tracking-[0.16em] text-teal-dark uppercase">Explore {item.label}</p>
                        </div>
                        <ul className={cn("py-1", item.label === "Solutions" && "grid grid-cols-2")}>
                          {item.children.map((child) => (
                            <li key={child.label}>
                              {child.external ? (
                                <a
                                  href={child.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="group flex items-start justify-between gap-4 rounded-lg px-4 py-3 transition-colors hover:bg-platinum"
                                >
                                  <span>
                                    <span className="flex items-center gap-2 text-sm font-bold text-navy">{child.label}<ArrowUpRight className="size-3.5 text-teal-dark" /></span>
                                    <span className="mt-1 block text-xs leading-5 text-slate-600">{child.description}</span>
                                  </span>
                                </a>
                              ) : (
                                <Link
                                  href={child.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="block rounded-lg px-4 py-3 transition-colors hover:bg-platinum"
                                >
                                  <span className="block text-sm font-bold text-navy">{child.label}</span>
                                  <span className="mt-1 block text-xs leading-5 text-slate-600">{child.description}</span>
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                        <div className="rounded-lg bg-navy px-4 py-3 text-xs leading-5 text-slate-300">
                          <span className="font-semibold text-mint">Predict. Prevent. Protect.</span>
                          <span className="ml-2">Technology under responsible development.</span>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden xl:block">
              <ButtonLink href="/discovery-call" size="small">
                Book a Discovery Call
              </ButtonLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </Container>
      </header>

      {mobileOpen ? (
        <div
          ref={mobilePanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[70] overflow-y-auto bg-navy-deep text-white lg:hidden"
        >
          <Container className="flex h-[5.25rem] items-center justify-between">
            <Brand onClick={() => setMobileOpen(false)} />
            <button
              ref={mobileCloseRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </Container>
          <Container className="pb-10 pt-6">
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {navigation.map((item) => {
                  const expanded = mobileGroup === item.label;
                  return (
                    <li key={item.label} className="py-2">
                      {item.children ? (
                        <>
                          <button
                            type="button"
                            className="flex min-h-14 w-full items-center justify-between py-3 text-left font-heading text-xl font-semibold"
                            aria-expanded={expanded}
                            onClick={() => setMobileGroup(expanded ? null : item.label)}
                          >
                            {item.label}
                            <ChevronDown aria-hidden="true" className={cn("size-5 text-mint transition-transform", expanded && "rotate-180")} />
                          </button>
                          {expanded ? (
                            <ul className="space-y-1 pb-4 pl-3">
                              {item.children.map((child) => (
                                <li key={child.label}>
                                  {child.external ? (
                                    <a
                                      href={child.href}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="flex min-h-12 items-center justify-between gap-3 rounded-md px-3 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                                    >
                                      {child.label}<ArrowUpRight aria-hidden="true" className="size-4 text-mint" />
                                    </a>
                                  ) : (
                                    <Link
                                      href={child.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block min-h-12 rounded-md px-3 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                                    >
                                      {child.label}
                                    </Link>
                                  )}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-14 items-center py-3 font-heading text-xl font-semibold"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <ButtonLink href="/discovery-call" className="mt-8 w-full" >
                Book a Discovery Call
              </ButtonLink>
              <p className="mt-8 text-sm leading-6 text-slate-400">Workforce Risk Intelligence &amp; Operational Assurance</p>
              <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-mint uppercase">Predict. Prevent. Protect.</p>
            </nav>
          </Container>
        </div>
      ) : null}
    </>
  );
}
