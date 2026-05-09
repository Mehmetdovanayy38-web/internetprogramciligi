"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CITY_OPTIONS, KEYWORD_OPTIONS } from "@/frontend/constants/cityOptions";
import { useAppPreferences } from "@/frontend/providers/AppPreferencesProvider";
import { getJson } from "@/frontend/utils/apiClient";
import { readJsonStorage, removeStorage, writeJsonStorage } from "@/frontend/utils/localStorage";

const FILTER_STORAGE_KEY = "cargolink:shipment-filters";

const SIZE_KEYS = { S: "listings.small", M: "listings.medium", L: "listings.large" };

export default function ShipmentListPage() {
  const { t } = useAppPreferences();
  const [shipments, setShipments] = useState([]);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [size, setSize] = useState("ALL");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filtersReady, setFiltersReady] = useState(false);

  useEffect(() => {
    const savedFilters = readJsonStorage(FILTER_STORAGE_KEY, {
      origin: "",
      destination: "",
      size: "ALL",
      query: "",
    });

    setOrigin(savedFilters.origin || "");
    setDestination(savedFilters.destination || "");
    setSize(savedFilters.size || "ALL");
    setQuery(savedFilters.query || "");
    setFiltersReady(true);
  }, []);

  useEffect(() => {
    if (filtersReady) {
      writeJsonStorage(FILTER_STORAGE_KEY, { origin, destination, size, query });
    }
  }, [destination, filtersReady, origin, query, size]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (origin) params.set("origin", origin);
    if (destination) params.set("destination", destination);
    if (size !== "ALL") params.set("size", size);
    if (query) params.set("query", query);
    return params.toString();
  }, [origin, destination, size, query]);

  useEffect(() => {
    if (!filtersReady) return;

    async function fetchShipments() {
      setLoading(true);
      setError("");

      try {
        const data = await getJson(`/api/shipments${queryString ? `?${queryString}` : ""}`);
        setShipments(data || []);
      } catch (fetchError) {
        setError(fetchError.message || "Beklenmeyen bir hata oluştu");
      } finally {
        setLoading(false);
      }
    }

    fetchShipments();
  }, [filtersReady, queryString]);

  return (
    <main className="app-shell">
      <section className="hero">
        <h1>{t("listings.title")}</h1>
        <p>{t("listings.desc")}</p>
      </section>

      <section className="card filter-panel">
        <div className="section-head">
          <h2 className="section-title">{t("listings.filters")}</h2>
          <p className="section-subtitle">{t("listings.filtersDesc")}</p>
        </div>
        <div className="filter-grid">
          <div className="field">
            <label htmlFor="origin">{t("create.origin")}</label>
            <select id="origin" value={origin} onChange={(event) => setOrigin(event.target.value)}>
              <option value="">{t("listings.allCities")}</option>
              {CITY_OPTIONS.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="destination">{t("create.destination")}</label>
            <select id="destination" value={destination} onChange={(event) => setDestination(event.target.value)}>
              <option value="">{t("listings.allCities")}</option>
              {CITY_OPTIONS.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="size">{t("listings.size")}</label>
            <select id="size" value={size} onChange={(event) => setSize(event.target.value)}>
              <option value="ALL">{t("listings.allSizes")}</option>
              <option value="S">{t("listings.small")}</option>
              <option value="M">{t("listings.medium")}</option>
              <option value="L">{t("listings.large")}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="query">{t("listings.query")}</label>
            <select id="query" value={query} onChange={(event) => setQuery(event.target.value)}>
              <option value="">{t("listings.allKeywords")}</option>
              {KEYWORD_OPTIONS.map((keyword) => <option key={keyword} value={keyword}>{keyword}</option>)}
            </select>
          </div>
        </div>
        <div className="button-row">
          <button className="btn btn-muted" type="button" onClick={() => { setOrigin(""); setDestination(""); setSize("ALL"); setQuery(""); removeStorage(FILTER_STORAGE_KEY); }}>
            {t("listings.clear")}
          </button>
          <Link className="btn btn-primary" href="/ilan-olustur">{t("listings.newShipment")}</Link>
        </div>
      </section>

      <section className="card list-panel">
        <div className="list-head">
          <h2 className="section-title" style={{ marginBottom: 0 }}>{t("listings.count")} ({shipments.length})</h2>
          <Link className="btn btn-muted" href="/">{t("common.backHome")}</Link>
        </div>
        <div className="shipment-list">
          {loading && <div className="shipment-empty">{t("listings.loading")}</div>}
          {error && <div className="shipment-empty">{error}</div>}
          {!loading && !error && shipments.length === 0 && <div className="shipment-empty">{t("listings.noMatch")}</div>}
          {!loading && !error && shipments.map((item) => (
            <Link className="shipment-card" href={`/ilan/${item.id}`} key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.origin} {"->"} {item.destination}</p>
              </div>
              <div className="shipment-meta">
                <span>{t(SIZE_KEYS[item.size])}</span>
                <strong>{item.dimensionsLabel}</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
