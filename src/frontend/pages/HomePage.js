"use client";

import Link from "next/link";
import { useAppPreferences } from "@/frontend/providers/AppPreferencesProvider";

export default function HomePage() {
  const { t } = useAppPreferences();

  return (
    <main className="app-shell">
      <section className="hero hero-main">
        <div className="hero-content">
          <p className="hero-kicker">CargoLink - {t("home.kicker")}</p>
          <h1>{t("home.title")}</h1>
          <p>{t("home.description")}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/ilan-olustur">
              {t("home.create")}
            </Link>
            <Link className="btn btn-muted" href="/ilanlar">
              {t("home.view")}
            </Link>
            <Link className="btn btn-muted" href="/profil">
              {t("home.profile")}
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="hero-metric">
            <span>{t("home.metricsMatch")}</span>
            <strong>12 dk</strong>
          </div>
          <div className="hero-metric">
            <span>{t("home.metricsSuccess")}</span>
            <strong>%98</strong>
          </div>
          <div className="hero-metric">
            <span>{t("home.metricsActive")}</span>
            <strong>2.4k</strong>
          </div>
        </div>
      </section>

      <section className="card wireframe-section">
        <div className="section-head">
          <h2 className="section-title">{t("home.mapTitle")}</h2>
          <p className="section-subtitle">{t("home.mapDesc")}</p>
        </div>
        <div className="sitemap-grid">
          <Link className="sitemap-node active" href="/">{t("nav.home")}</Link>
          <Link className="sitemap-node" href="/ilan-olustur">{t("nav.create")}</Link>
          <Link className="sitemap-node" href="/ilanlar">{t("nav.listings")}</Link>
          <Link className="sitemap-node" href="/ilan/1">İlan Detayı</Link>
          <Link className="sitemap-node" href="/profil">{t("nav.dashboard")}</Link>
          <span className="sitemap-node">API + PostgreSQL</span>
        </div>
        <div className="flow-line">
          <span className="flow-step">İlan oluştur</span>
          <span className="flow-arrow">-&gt;</span>
          <span className="flow-step">Veritabanına kaydet</span>
          <span className="flow-arrow">-&gt;</span>
          <span className="flow-step">Filtrele</span>
          <span className="flow-arrow">-&gt;</span>
          <span className="flow-step">Eşleşme öner</span>
        </div>
      </section>

      <section className="card how-section">
        <div className="section-head">
          <h2 className="section-title">{t("home.howTitle")}</h2>
          <p className="section-subtitle">{t("home.howDesc")}</p>
        </div>
        <div className="how-grid">
          <article className="how-card">
            <span className="how-index">01</span>
            <h3>{t("home.step1")}</h3>
            <p>{t("home.step1Desc")}</p>
          </article>
          <article className="how-card">
            <span className="how-index">02</span>
            <h3>{t("home.step2")}</h3>
            <p>{t("home.step2Desc")}</p>
          </article>
          <article className="how-card">
            <span className="how-index">03</span>
            <h3>{t("home.step3")}</h3>
            <p>{t("home.step3Desc")}</p>
          </article>
        </div>
      </section>

      <section className="grid panel-grid">
        <article className="card">
          <h2 className="section-title">{t("home.weekTitle")}</h2>
          <ul className="feature-list">
            <li>{t("home.week1")}</li>
            <li>{t("home.week2")}</li>
            <li>{t("home.week3")}</li>
            <li>{t("home.week4")}</li>
          </ul>
        </article>
        <article className="card">
          <h2 className="section-title">Teknik Durum</h2>
          <div className="goal-stack">
            <div className="goal-card">Next.js App Router ile frontend ve API route yapısı</div>
            <div className="goal-card">Package-by-feature backend katmanları</div>
            <div className="goal-card">PostgreSQL, eşleşme algoritması ve dashboard görünürlüğü</div>
          </div>
        </article>
      </section>
    </main>
  );
}
