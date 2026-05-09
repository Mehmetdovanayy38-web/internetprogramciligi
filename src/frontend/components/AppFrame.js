"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppPreferences } from "@/frontend/providers/AppPreferencesProvider";

const navItems = [
  { href: "/", key: "nav.home" },
  { href: "/ilan-olustur", key: "nav.create" },
  { href: "/ilanlar", key: "nav.listings" },
  { href: "/profil", key: "nav.dashboard" },
];

export default function AppFrame({ children }) {
  const pathname = usePathname();
  const { language, setLanguage, theme, setTheme, t } = useAppPreferences();

  return (
    <>
      <header className="topbar-shell">
        <div className="topbar">
          <div>
            <Link className="brand-mark" href="/">
              {t("nav.brand")}
            </Link>
            <p className="brand-subtitle">{t("nav.subtitle")}</p>
          </div>
          <nav className="topnav">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className={`topnav-link ${pathname === item.href ? "active" : ""}`}
                href={item.href}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="toolbar-actions">
            <button
              className="toolbar-chip"
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? t("nav.light") : t("nav.dark")}
            </button>
            <button
              className="toolbar-chip"
              type="button"
              onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
            >
              {t("nav.language")}: {language.toUpperCase()}
            </button>
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
