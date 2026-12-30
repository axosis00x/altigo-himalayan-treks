"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import LangSelect from "@/components/lang-select";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/user-avatar";
import { useLocale } from "@/hooks/use-locale";
import { dashboardHomeForRole } from "@/lib/auth/redirect";
import { cn } from "@/lib/utils";

type AuthUser = { fullName: string; role: "CUSTOMER" | "ADMIN"; avatarUrl: string | null };

const COPY = {
  en: {
    home: "Home",
    destinations: "Destinations",
    packages: "Packages",
    blog: "Blog",
    contact: "Contact us",
    signIn: "Sign in",
    profile: "Dashboard",
  },
  es: {
    home: "Inicio",
    destinations: "Destinos",
    packages: "Paquetes",
    blog: "Blog",
    contact: "Contacto",
    signIn: "Ingresar",
    profile: "Panel",
  },
  zh: {
    home: "首页",
    destinations: "目的地",
    packages: "产品",
    blog: "博客",
    contact: "联系",
    signIn: "登录",
    profile: "控制台",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const { locale, withLang } = useLocale();
  const copy = COPY[locale];
  const [isOpen, setIsOpen] = useState(false);
  const [hover, setHover] = useState({ left: 0, width: 0, visible: false });
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  const navItems = [
    { label: copy.home, path: "/" },
    { label: copy.destinations, path: "/destinations" },
    { label: copy.packages, path: "/packages" },
    { label: copy.blog, path: "/blog" },
    { label: copy.contact, path: "/contact" },
  ];
  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    // The page can already be scrolled, for example after a reload.
    const frame = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!cancelled) setUser(payload?.user ?? null);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const close = () => setIsOpen(false);
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-[2200] transition-colors duration-300",
          scrolled || isOpen
            ? "border-b border-white/10 bg-background/95 py-3 backdrop-blur-xl"
            : "bg-linear-to-b from-black/80 via-black/20 to-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href={withLang("/")} aria-label="Altigo Himalayan Treks" className="group">
            <Logo />
          </Link>

          <div
            className="relative hidden items-center lg:flex"
            onMouseLeave={() => setHover((previous) => ({ ...previous, visible: false }))}
          >
            {/* Slides under whichever link is hovered. */}
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-0 rounded-lg bg-white/10 transition-all duration-300",
                hover.visible ? "opacity-100" : "opacity-0",
              )}
              style={{ left: hover.left, width: hover.width }}
            />
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={withLang(item.path)}
                onMouseEnter={({ currentTarget }) =>
                  setHover({
                    left: currentTarget.offsetLeft,
                    width: currentTarget.offsetWidth,
                    visible: true,
                  })
                }
                aria-current={isActive(item.path) ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-5 py-2 text-sm font-medium transition-all duration-300 outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                  isActive(item.path)
                    ? "font-bold text-secondary"
                    : "text-white/90 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <LangSelect align="end" />
            {user ? (
              <Link
                href={dashboardHomeForRole(user.role)}
                aria-label={copy.profile}
                className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <UserAvatar name={user.fullName} src={user.avatarUrl} className="size-10" />
              </Link>
            ) : (
              <Button asChild>
                <Link href={withLang("/sign-in")}>{copy.signIn}</Link>
              </Button>
            )}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        inert={!isOpen}
        className={cn(
          "fixed inset-0 z-[2100] flex flex-col bg-background px-5 pt-24 pb-6 transition-opacity duration-200 sm:px-8 lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex flex-col">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={withLang(item.path)}
              onClick={() => setIsOpen(false)}
              aria-current={isActive(item.path) ? "page" : undefined}
              className={cn(
                "border-b border-white/10 py-4 text-xl font-medium",
                isActive(item.path) ? "text-secondary" : "text-white/90",
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-3">
          <LangSelect align="start" />
          <Button asChild className="flex-1">
            <Link
              href={user ? dashboardHomeForRole(user.role) : withLang("/sign-in")}
              onClick={() => setIsOpen(false)}
            >
              {user ? copy.profile : copy.signIn}
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
