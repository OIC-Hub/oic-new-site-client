"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { learnNavigation, mainNavigation } from "@/config/navigation";

const isActiveRoute = (pathname: string, href: string) =>
  href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLearnOpen, setIsLearnOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-border bg-white/92 backdrop-blur">
      <div className="site-container">
        <div className="flex min-h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-full px-2 py-1 transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <Image
              src="/logo/logo.png"
              alt="OIC Hub Ltd"
              className="h-11 w-24 object-contain"
              height={44}
              priority
              width={96}
            />
            <div className="hidden sm:block">
              <span className="block text-sm font-semibold text-slate-700">
                Technology Training & Software Solutions
              </span>
              <span className="block text-xs text-slate-500">
                Osogbo, Osun State, Nigeria
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary">
            {mainNavigation.map((item) => {
              if (item.children?.length) {
                const isGroupActive = item.children.some((child) =>
                  isActiveRoute(pathname, child.href),
                );

                return (
                  <div key={item.title} className="group relative">
                    <button
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        isGroupActive
                          ? "bg-brand-muted text-brand-primary"
                          : "text-slate-700 hover:bg-brand-muted hover:text-brand-primary"
                      }`}
                      aria-haspopup="true"
                      aria-expanded={isGroupActive}
                    >
                      {item.title}
                    </button>
                    <div className="invisible absolute left-0 top-full mt-3 min-w-72 rounded-2xl border border-brand-border bg-white p-3 opacity-0 shadow-brand-sm transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block rounded-2xl px-4 py-3 transition ${
                            isActiveRoute(pathname, child.href)
                              ? "bg-brand-muted text-brand-primary"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="block text-sm font-semibold">
                            {child.title}
                          </span>
                          {child.description ? (
                            <span className="mt-1 block text-xs leading-6 text-slate-600">
                              {child.description}
                            </span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActiveRoute(pathname, item.href) ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActiveRoute(pathname, item.href)
                      ? "bg-brand-muted text-brand-primary"
                      : "text-slate-700 hover:bg-brand-muted hover:text-brand-primary"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="inline-flex items-center rounded-full border border-brand-border px-4 py-2 text-sm font-semibold text-brand-primary transition hover:border-brand-primary lg:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            Menu
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div id="mobile-menu" className="border-t border-brand-border bg-white lg:hidden">
          <nav className="site-container py-4" aria-label="Mobile primary">
            <ul className="space-y-2">
              {mainNavigation.map((item) => {
                if (item.children?.length) {
                  return (
                    <li key={item.title} className="rounded-2xl border border-brand-border">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-900"
                        aria-expanded={isLearnOpen}
                        onClick={() => setIsLearnOpen((current) => !current)}
                      >
                        <span>{item.title}</span>
                        <span aria-hidden="true">{isLearnOpen ? "-" : "+"}</span>
                      </button>
                      {isLearnOpen ? (
                        <ul className="space-y-2 border-t border-brand-border px-3 py-3">
                          {learnNavigation.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={`block rounded-xl px-3 py-2 text-sm ${
                                  isActiveRoute(pathname, child.href)
                                    ? "bg-brand-muted text-brand-primary"
                                    : "text-slate-700 hover:bg-slate-50"
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {child.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-2xl px-4 py-3 text-sm font-semibold ${
                        isActiveRoute(pathname, item.href)
                          ? "bg-brand-muted text-brand-primary"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
