"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAppPreferences } from "@/frontend/providers/AppPreferencesProvider";
import { getJson } from "@/frontend/utils/apiClient";

export default function ProfilePage() {
  const { t } = useAppPreferences();
  const [users, setUsers] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      setLoading(true);
      setError("");

      try {
        const [usersData, shipmentsData] = await Promise.all([
          getJson("/api/users"),
          getJson("/api/shipments"),
        ]);

        setUsers(usersData || []);
        setShipments(shipmentsData || []);
      } catch (fetchError) {
        setError(fetchError.message || "Dashboard verileri alınamadı.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  const stats = useMemo(() => {
    const citySet = new Set();
    shipments.forEach((item) => {
      if (item.origin) citySet.add(item.origin);
      if (item.destination) citySet.add(item.destination);
    });

    return {
      activeShipments: shipments.length,
      users: users.length,
      cities: citySet.size,
    };
  }, [shipments, users]);

  const currentUser = users[0] || null;

  return (
    <main className="app-shell">
      <section className="hero">
        <h1>{t("dashboard.title")}</h1>
        <p>{t("dashboard.desc")}</p>
      </section>

      {loading && <section className="card shipment-empty">{t("common.loading")}</section>}
      {error && !loading && <section className="card shipment-empty">{error}</section>}

      {!loading && !error && (
        <>
          <section className="dashboard-grid" style={{ marginTop: "1rem" }}>
            <article className="card metric-card">
              <span>{t("dashboard.activeShipments")}</span>
              <strong>{stats.activeShipments}</strong>
            </article>
            <article className="card metric-card">
              <span>{t("dashboard.users")}</span>
              <strong>{stats.users}</strong>
            </article>
            <article className="card metric-card">
              <span>{t("dashboard.cities")}</span>
              <strong>{stats.cities}</strong>
            </article>
          </section>

          <section className="dashboard-columns">
            <article className="card">
              <div className="section-head">
                <h2 className="section-title">{t("dashboard.recentTitle")}</h2>
                <p className="section-subtitle">{t("dashboard.recentDesc")}</p>
              </div>
              <div className="dashboard-list">
                {shipments.length === 0 && <div className="shipment-empty">{t("dashboard.emptyShipments")}</div>}
                {shipments.slice(0, 5).map((item) => (
                  <Link className="dashboard-list-item" href={`/ilan/${item.id}`} key={item.id}>
                    <h3>{item.title}</h3>
                    <div className="dashboard-meta">
                      <span>{item.origin} -&gt; {item.destination}</span>
                      <strong>{item.dimensionsLabel}</strong>
                    </div>
                  </Link>
                ))}
              </div>
            </article>

            <article className="card">
              <div className="section-head">
                <h2 className="section-title">{t("dashboard.userTitle")}</h2>
                <p className="section-subtitle">{t("dashboard.userDesc")}</p>
              </div>
              {currentUser ? (
                <div className="goal-stack">
                  <div className="goal-card"><strong>{currentUser.fullName}</strong><br />{currentUser.email}</div>
                  <div className="goal-card">{currentUser.phone || "Telefon bilgisi bulunmuyor."}</div>
                  <div className="goal-card">Kayıt tarihi: {String(currentUser.createdAt).slice(0, 10)}</div>
                </div>
              ) : (
                <div className="shipment-empty">{t("dashboard.emptyUsers")}</div>
              )}
            </article>
          </section>

          <section className="grid panel-grid">
            <article className="card">
              <h2 className="section-title">{t("dashboard.matchingTitle")}</h2>
              <p className="wire-note">{t("dashboard.matchingDesc")}</p>
            </article>
            <article className="card">
              <div className="goal-stack">
                <div className="goal-card">{t("dashboard.panel1")}</div>
                <div className="goal-card">{t("dashboard.panel2")}</div>
                <div className="goal-card">{t("dashboard.panel3")}</div>
              </div>
            </article>
          </section>
        </>
      )}
    </main>
  );
}
