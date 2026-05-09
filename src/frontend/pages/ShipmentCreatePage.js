"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CITY_OPTIONS } from "@/frontend/constants/cityOptions";
import { useAppPreferences } from "@/frontend/providers/AppPreferencesProvider";
import { readJsonStorage, removeStorage, writeJsonStorage } from "@/frontend/utils/localStorage";
import { postJson } from "@/frontend/utils/apiClient";

const DRAFT_STORAGE_KEY = "cargolink:shipment-draft";

const INITIAL_FORM = {
  title: "",
  origin: "",
  destination: "",
  pickupDate: "",
  packageWidthCm: "",
  packageLengthCm: "",
  packageHeightCm: "",
  notes: "",
};

export default function ShipmentCreatePage() {
  const { t } = useAppPreferences();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [draftReady, setDraftReady] = useState(false);

  useEffect(() => {
    const savedDraft = readJsonStorage(DRAFT_STORAGE_KEY, INITIAL_FORM);
    setForm({ ...INITIAL_FORM, ...savedDraft });
    setDraftReady(true);
  }, []);

  useEffect(() => {
    if (draftReady) {
      writeJsonStorage(DRAFT_STORAGE_KEY, form);
    }
  }, [draftReady, form]);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setStatus("");
  }

  function validateDimension(fieldName, label, nextErrors) {
    const value = Number(form[fieldName]);
    if (!String(form[fieldName]).trim() || Number.isNaN(value)) {
      nextErrors[fieldName] = `${label} sayısal olmalıdır.`;
    } else if (value <= 0) {
      nextErrors[fieldName] = `${label} 0'dan büyük olmalıdır.`;
    }
  }

  function validate() {
    const nextErrors = {};

    if (!form.title.trim()) nextErrors.title = "Başlık zorunludur.";
    if (!form.origin.trim()) nextErrors.origin = "Çıkış şehri seçilmelidir.";
    if (!form.destination.trim()) nextErrors.destination = "Varış şehri seçilmelidir.";
    if (form.origin && form.destination && form.origin === form.destination) {
      nextErrors.destination = "Çıkış ve varış şehirleri aynı olamaz.";
    }
    if (!form.pickupDate) nextErrors.pickupDate = "Tarih seçilmelidir.";

    validateDimension("packageWidthCm", "En", nextErrors);
    validateDimension("packageLengthCm", "Boy", nextErrors);
    validateDimension("packageHeightCm", "Yükseklik", nextErrors);

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("");

    if (!validate()) {
      setStatus(t("create.invalid"));
      return;
    }

    setSaving(true);

    try {
      await postJson("/api/shipments", form);
      setStatus(t("create.success"));
      setForm(INITIAL_FORM);
      removeStorage(DRAFT_STORAGE_KEY);
    } catch (saveError) {
      setStatus(saveError.message || "Beklenmeyen bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  }

  const summary = useMemo(() => {
    const hasDimensions = form.packageWidthCm && form.packageLengthCm && form.packageHeightCm;
    return {
      route: form.origin && form.destination ? `${form.origin} -> ${form.destination}` : "-",
      date: form.pickupDate || "-",
      dimensions: hasDimensions
        ? `${form.packageWidthCm} x ${form.packageLengthCm} x ${form.packageHeightCm} cm`
        : "-",
    };
  }, [form]);

  return (
    <main className="app-shell">
      <section className="hero">
        <h1>{t("create.title")}</h1>
        <p>{t("create.desc")}</p>
      </section>

      <section className="grid panel-grid">
        <article className="card form-panel">
          <h2 className="section-title">{t("create.formTitle")}</h2>
          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="title">{t("create.shipmentTitle")}</label>
              <input id="title" value={form.title} onChange={(event) => updateField("title", event.target.value)} placeholder="Örn: Kırılabilir evrak teslimatı" />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="origin">{t("create.origin")}</label>
                <select id="origin" value={form.origin} onChange={(event) => updateField("origin", event.target.value)}>
                  <option value="">{t("create.selectCity")}</option>
                  {CITY_OPTIONS.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                {errors.origin && <span className="field-error">{errors.origin}</span>}
              </div>
              <div className="field">
                <label htmlFor="destination">{t("create.destination")}</label>
                <select id="destination" value={form.destination} onChange={(event) => updateField("destination", event.target.value)}>
                  <option value="">{t("create.selectCity")}</option>
                  {CITY_OPTIONS.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                {errors.destination && <span className="field-error">{errors.destination}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="pickupDate">{t("create.pickupDate")}</label>
              <input id="pickupDate" type="date" value={form.pickupDate} onChange={(event) => updateField("pickupDate", event.target.value)} />
              {errors.pickupDate && <span className="field-error">{errors.pickupDate}</span>}
            </div>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="packageWidthCm">{t("create.width")}</label>
                <input id="packageWidthCm" type="number" min="0" step="0.1" value={form.packageWidthCm} onChange={(event) => updateField("packageWidthCm", event.target.value)} />
                {errors.packageWidthCm && <span className="field-error">{errors.packageWidthCm}</span>}
              </div>
              <div className="field">
                <label htmlFor="packageLengthCm">{t("create.length")}</label>
                <input id="packageLengthCm" type="number" min="0" step="0.1" value={form.packageLengthCm} onChange={(event) => updateField("packageLengthCm", event.target.value)} />
                {errors.packageLengthCm && <span className="field-error">{errors.packageLengthCm}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="packageHeightCm">{t("create.height")}</label>
              <input id="packageHeightCm" type="number" min="0" step="0.1" value={form.packageHeightCm} onChange={(event) => updateField("packageHeightCm", event.target.value)} />
              {errors.packageHeightCm && <span className="field-error">{errors.packageHeightCm}</span>}
            </div>

            <div className="field">
              <label htmlFor="notes">{t("create.notes")}</label>
              <textarea id="notes" rows="3" value={form.notes} onChange={(event) => updateField("notes", event.target.value)} placeholder="Kırılabilir, teslim saati önemli, vb." />
            </div>

            <div className="button-row">
              <button className="btn btn-primary" type="submit">{saving ? t("create.saving") : t("create.save")}</button>
              <button
                className="btn btn-muted"
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setErrors({});
                  setStatus("");
                  removeStorage(DRAFT_STORAGE_KEY);
                }}
              >
                {t("create.clear")}
              </button>
              <Link className="btn btn-muted" href="/">{t("common.backHome")}</Link>
            </div>
          </form>
          <p className={`status ${Object.keys(errors).length ? "error" : ""}`}>{status}</p>
        </article>

        <article className="card summary-panel">
          <h2 className="section-title">{t("create.summaryTitle")}</h2>
          <div className="summary-item"><span>{t("create.summaryRoute")}</span><strong>{summary.route}</strong></div>
          <div className="summary-item"><span>{t("create.summaryDate")}</span><strong>{summary.date}</strong></div>
          <div className="summary-item"><span>{t("create.summaryDimensions")}</span><strong>{summary.dimensions}</strong></div>
          <div className="summary-note">{t("create.summaryNote")}</div>
        </article>
      </section>
    </main>
  );
}
