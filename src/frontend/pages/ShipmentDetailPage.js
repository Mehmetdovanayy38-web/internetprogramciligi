"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAppPreferences } from "@/frontend/providers/AppPreferencesProvider";
import { getJson } from "@/frontend/utils/apiClient";

const SIZE_KEYS = { S: "listings.small", M: "listings.medium", L: "listings.large" };

export default function ShipmentDetailPage({ shipmentId }) {
  const { t } = useAppPreferences();
  const [shipment, setShipment] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchShipment() {
      setLoading(true);
      setError("");

      try {
        const [shipmentData, matchesData] = await Promise.all([
          getJson(`/api/shipments/${shipmentId}`),
          getJson(`/api/shipments/${shipmentId}/matches`),
        ]);

        setShipment(shipmentData);
        setMatches(matchesData || []);
      } catch (fetchError) {
        setError(fetchError.message || "Beklenmeyen bir hata oluştu");
      } finally {
        setLoading(false);
      }
    }

    fetchShipment();
  }, [shipmentId]);

  return (
    <main className="app-shell">
      <section className="hero">
        <h1>{t("detail.title")}</h1>
        <p>{t("detail.desc")}</p>
      </section>

      <section className="card wireframe-section">
        {loading && <div className="shipment-empty">{t("common.loading")}</div>}
        {error && <div className="shipment-empty">{error}</div>}
        {!loading && !error && shipment && (
          <>
            <h2 className="section-title">{shipment.title}</h2>
            <div className="summary-item">
              <span>{t("detail.route")}</span>
              <strong>{shipment.origin} {"->"} {shipment.destination}</strong>
            </div>
            <div className="wire-grid-2">
              <div className="summary-item">
                <span>{t("detail.volume")}</span>
                <strong>{t(SIZE_KEYS[shipment.size])}</strong>
              </div>
              <div className="summary-item">
                <span>{t("detail.dimensions")}</span>
                <strong>{shipment.dimensionsLabel}</strong>
              </div>
            </div>
            <div className="summary-item">
              <span>{t("detail.pickupDate")}</span>
              <strong>{String(shipment.pickupDate).slice(0, 10)}</strong>
            </div>
            <div className="summary-note">{shipment.notes || t("detail.notesFallback")}</div>
          </>
        )}
        <div className="wire-links">
          <Link className="btn btn-muted" href="/ilanlar">{t("detail.backListings")}</Link>
          <Link className="btn btn-primary" href="/ilan-olustur">{t("detail.createNew")}</Link>
        </div>
      </section>

      <section className="card" style={{ marginTop: "1rem" }}>
        <div className="section-head">
          <h2 className="section-title">{t("detail.matchesTitle")}</h2>
          <p className="section-subtitle">{t("detail.matchesDesc")}</p>
        </div>
        <div className="match-list">
          {!loading && matches.length === 0 && <div className="shipment-empty">{t("detail.noMatches")}</div>}
          {matches.map((match) => (
            <Link className="match-card" href={`/ilan/${match.id}`} key={match.id}>
              <h3>{match.title}</h3>
              <div className="match-meta">
                <span>{match.origin} {"->"} {match.destination}</span>
                <strong>{match.dimensionsLabel}</strong>
              </div>
              <div className="match-meta" style={{ marginTop: "0.55rem" }}>
                <span>{String(match.pickupDate).slice(0, 10)}</span>
                <span className="score-badge">{t("detail.score")}: {match.matchScore}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
