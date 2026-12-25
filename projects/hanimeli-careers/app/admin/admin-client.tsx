"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Application = {
  id: number;
  code: string;
  fullName: string;
  phone: string;
  age: number;
  district: string;
  studentStatus: string;
  schoolDetails: string | null;
  educationLevel: string;
  experienceLevel: string;
  experienceDetails: string | null;
  workAreas: string[];
  availableShifts: string[];
  workDuration: string;
  startAvailability: string;
  about: string;
  references: string | null;
  consentAt: string;
  status: string;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
};

const statusLabels: Record<string, string> = {
  new: "Yeni",
  reviewing: "İnceleniyor",
  interview: "Görüşmeye çağrıldı",
  not_suitable: "Uygun değil",
};

const educationLabels: Record<string, string> = {
  primary: "İlkokul",
  middle: "Ortaokul",
  high_school: "Lise",
  associate: "Ön lisans",
  bachelor: "Lisans",
  graduate: "Lisansüstü",
};

const workAreaLabels: Record<string, string> = {
  kitchen: "Mutfak",
  service: "Servis",
  all: "Tüm alanlar",
};

const shiftLabels: Record<string, string> = {
  weekday_day: "Hafta içi gündüz",
  weekday_evening: "Hafta içi akşam",
  weekend_day: "Hafta sonu gündüz",
  weekend_evening: "Hafta sonu akşam",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function csvCell(value: unknown) {
  const text = Array.isArray(value) ? value.join(", ") : String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export function AdminClient() {
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [studentFilter, setStudentFilter] = useState("all");
  const [draftStatus, setDraftStatus] = useState("new");
  const [draftNote, setDraftNote] = useState("");

  async function loadApplications() {
    const response = await fetch("/api/admin/applications", { cache: "no-store" });
    if (response.status === 401) {
      setAuthorized(false);
      return;
    }
    const result = (await response.json()) as {
      applications?: Application[];
      error?: string;
    };
    if (!response.ok || !result.applications) {
      setAuthorized(false);
      setError(result.error || "Başvurular yüklenemedi.");
      return;
    }
    setApplications(result.applications);
    setAuthorized(true);
    setSelectedId((current) => current ?? result.applications?.[0]?.id ?? null);
  }

  useEffect(() => {
    void loadApplications();
  }, []);

  const selected = applications.find((item) => item.id === selectedId) || null;

  useEffect(() => {
    if (!selected) return;
    setDraftStatus(selected.status);
    setDraftNote(selected.adminNote);
  }, [selected]);

  const filtered = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase("tr-TR");
    return applications.filter((application) => {
      const matchesSearch =
        !needle ||
        application.fullName.toLocaleLowerCase("tr-TR").includes(needle) ||
        application.phone.includes(needle) ||
        application.code.toLocaleLowerCase("tr-TR").includes(needle);
      const matchesStatus =
        statusFilter === "all" || application.status === statusFilter;
      const matchesExperience =
        experienceFilter === "all" ||
        application.experienceLevel === experienceFilter;
      const matchesStudent =
        studentFilter === "all" || application.studentStatus === studentFilter;
      return matchesSearch && matchesStatus && matchesExperience && matchesStudent;
    });
  }, [
    applications,
    experienceFilter,
    search,
    statusFilter,
    studentFilter,
  ]);

  const stats = useMemo(
    () => ({
      total: applications.length,
      fresh: applications.filter((item) => item.status === "new").length,
      experienced: applications.filter(
        (item) => item.experienceLevel === "experienced",
      ).length,
      students: applications.filter((item) => item.studentStatus === "student")
        .length,
    }),
    [applications],
  );

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: form.get("password") }),
    });
    const result = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(result.error || "Giriş yapılamadı.");
      setLoginBusy(false);
      return;
    }
    await loadApplications();
    setLoginBusy(false);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setApplications([]);
    setSelectedId(null);
    setAuthorized(false);
  }

  async function saveApplication() {
    if (!selected) return;
    setSaving(true);
    setError("");
    const response = await fetch("/api/admin/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selected.id,
        status: draftStatus,
        adminNote: draftNote,
      }),
    });
    const result = (await response.json()) as {
      application?: Application;
      error?: string;
    };
    if (!response.ok || !result.application) {
      setError(result.error || "Değişiklik kaydedilemedi.");
      setSaving(false);
      return;
    }
    setApplications((current) =>
      current.map((item) =>
        item.id === result.application?.id ? result.application : item,
      ),
    );
    setSaving(false);
  }

  function exportCsv() {
    const headings = [
      "Başvuru Kodu",
      "Tarih",
      "Ad Soyad",
      "Telefon",
      "Yaş",
      "Bölge",
      "Öğrenci",
      "Okul",
      "Eğitim",
      "Deneyim",
      "Deneyim Detayı",
      "Yapabileceği İşler",
      "Uygun Vardiyalar",
      "Çalışma Süresi",
      "Başlangıç",
      "Kendini Anlat",
      "Referans",
      "Durum",
      "Yönetici Notu",
    ];
    const rows = filtered.map((item) => [
      item.code,
      formatDate(item.createdAt),
      item.fullName,
      item.phone,
      item.age,
      item.district,
      item.studentStatus === "student" ? "Evet" : "Hayır",
      item.schoolDetails,
      educationLabels[item.educationLevel],
      item.experienceLevel === "experienced" ? "Deneyimli" : "Deneyimsiz",
      item.experienceDetails,
      item.workAreas.map((area) => workAreaLabels[area] || area),
      item.availableShifts.map((shift) => shiftLabels[shift] || shift),
      item.workDuration,
      item.startAvailability,
      item.about,
      item.references,
      statusLabels[item.status],
      item.adminNote,
    ]);
    const csv = [headings, ...rows]
      .map((row) => row.map(csvCell).join(";"))
      .join("\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `hanimeli-basvurular-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (authorized === null) {
    return (
      <main className="admin-shell">
        <header className="admin-header">
          <AdminBrand />
        </header>
        <div className="admin-login">
          <p>Yönetim ekranı yükleniyor…</p>
        </div>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main className="admin-shell">
        <header className="admin-header">
          <AdminBrand />
          <a className="admin-button admin-button--dark" href="/">
            Başvuru sayfasına dön
          </a>
        </header>
        <section className="admin-login">
          <div className="admin-login__card">
            <div className="admin-login__icon" aria-hidden="true">
              ↗
            </div>
            <p className="eyebrow">Yetkili erişimi</p>
            <h1>Yönetim girişi</h1>
            <p>
              İş başvurularını görmek için size verilen yönetici parolasını girin.
            </p>
            <form onSubmit={handleLogin}>
              <label>
                Yönetici parolası
                <input
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Parolanızı girin"
                  required
                />
              </label>
              {error && (
                <div className="form-error" role="alert">
                  <span aria-hidden="true">!</span>
                  {error}
                </div>
              )}
              <button className="admin-button admin-button--accent" disabled={loginBusy}>
                {loginBusy ? "Kontrol ediliyor…" : "Giriş yap"}
              </button>
            </form>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <AdminBrand />
        <div className="admin-actions">
          <button className="admin-button admin-button--dark" onClick={exportCsv}>
            CSV indir
          </button>
          <button className="admin-button admin-button--dark" onClick={logout}>
            Çıkış yap
          </button>
        </div>
      </header>

      <div className="admin-main">
        <div className="admin-title-row">
          <div>
            <p>İşe alım merkezi</p>
            <h1>Başvurular</h1>
          </div>
          <time>{new Intl.DateTimeFormat("tr-TR", { dateStyle: "full" }).format(new Date())}</time>
        </div>

        <section className="stat-grid" aria-label="Başvuru özeti">
          <Stat label="Toplam başvuru" value={stats.total} />
          <Stat label="Yeni" value={stats.fresh} />
          <Stat label="Deneyimli" value={stats.experienced} />
          <Stat label="Öğrenci" value={stats.students} />
        </section>

        <section className="admin-toolbar" aria-label="Başvuru filtreleri">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Ad, telefon veya başvuru kodu ara"
            aria-label="Başvuru ara"
          />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Duruma göre filtrele"
          >
            <option value="all">Tüm durumlar</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <select
            value={experienceFilter}
            onChange={(event) => setExperienceFilter(event.target.value)}
            aria-label="Deneyime göre filtrele"
          >
            <option value="all">Tüm deneyimler</option>
            <option value="experienced">Deneyimli</option>
            <option value="inexperienced">Deneyimsiz</option>
          </select>
          <select
            value={studentFilter}
            onChange={(event) => setStudentFilter(event.target.value)}
            aria-label="Öğrenciliğe göre filtrele"
          >
            <option value="all">Tüm adaylar</option>
            <option value="student">Öğrenci</option>
            <option value="not_student">Öğrenci değil</option>
          </select>
        </section>

        {error && (
          <div className="form-error" role="alert">
            <span aria-hidden="true">!</span>
            {error}
          </div>
        )}

        <section className="admin-content">
          <div className="application-list">
            <div className="application-list__head">
              <span>Adaylar</span>
              <span>{filtered.length} kayıt</span>
            </div>
            <div className="application-list__items">
              {filtered.length ? (
                filtered.map((application) => (
                  <button
                    type="button"
                    key={application.id}
                    className={`application-row ${
                      selectedId === application.id ? "is-selected" : ""
                    }`}
                    onClick={() => setSelectedId(application.id)}
                  >
                    <span className="application-row__avatar">
                      {initials(application.fullName)}
                    </span>
                    <span>
                      <strong>{application.fullName}</strong>
                      <small>
                        {application.age} yaş ·{" "}
                        {application.experienceLevel === "experienced"
                          ? "Deneyimli"
                          : "Deneyimsiz"}
                      </small>
                    </span>
                    <span className="application-row__meta">
                      <span className="status-pill" data-status={application.status}>
                        {statusLabels[application.status]}
                      </span>
                      <small>{formatDate(application.createdAt)}</small>
                    </span>
                  </button>
                ))
              ) : (
                <div className="admin-empty">Bu filtrelere uygun başvuru yok.</div>
              )}
            </div>
          </div>

          <div className="application-detail">
            {selected ? (
              <>
                <div className="detail-head">
                  <div>
                    <h2>{selected.fullName}</h2>
                    <p>{selected.code}</p>
                  </div>
                  <a href={`tel:${selected.phone}`}>{selected.phone}</a>
                </div>

                <div className="detail-tags">
                  <span>{selected.age} yaş</span>
                  <span>
                    {selected.studentStatus === "student"
                      ? "Öğrenci"
                      : "Öğrenci değil"}
                  </span>
                  <span>
                    {selected.experienceLevel === "experienced"
                      ? "Deneyimli"
                      : "Deneyimsiz"}
                  </span>
                  {selected.workAreas.map((area) => (
                    <span key={area}>{workAreaLabels[area] || area}</span>
                  ))}
                  {selected.availableShifts.map((shift) => (
                    <span key={shift}>{shiftLabels[shift] || shift}</span>
                  ))}
                </div>

                <div className="detail-grid">
                  <Detail label="Başvuru tarihi" value={formatDate(selected.createdAt)} />
                  <Detail label="Yaşadığı bölge" value={selected.district} />
                  <Detail
                    label="Eğitim durumu"
                    value={educationLabels[selected.educationLevel] || selected.educationLevel}
                  />
                  <Detail
                    label="Okul / bölüm"
                    value={selected.schoolDetails || "Belirtilmedi"}
                  />
                  <Detail
                    label="Çalışmayı düşündüğü süre"
                    value={selected.workDuration}
                    wide
                  />
                  <Detail
                    label="Başlayabileceği zaman"
                    value={selected.startAvailability}
                    wide
                  />
                  {selected.experienceLevel === "experienced" && (
                    <Detail
                      label="İş deneyimleri"
                      value={selected.experienceDetails || "Belirtilmedi"}
                      wide
                    />
                  )}
                  <Detail label="Kendini anlatıyor" value={selected.about} wide />
                  <Detail
                    label="Referans"
                    value={selected.references || "Referans belirtilmedi"}
                    wide
                  />
                </div>

                <div className="detail-admin">
                  <label>
                    Başvuru durumu
                    <select
                      value={draftStatus}
                      onChange={(event) => setDraftStatus(event.target.value)}
                    >
                      {Object.entries(statusLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Yönetici notu
                    <textarea
                      value={draftNote}
                      onChange={(event) => setDraftNote(event.target.value)}
                      placeholder="Bu not yalnızca yönetim ekranında görünür."
                      maxLength={1500}
                    />
                  </label>
                  <div className="detail-admin__actions">
                    <button
                      className="admin-button admin-button--accent"
                      onClick={saveApplication}
                      disabled={saving}
                    >
                      {saving ? "Kaydediliyor…" : "Değişiklikleri kaydet"}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="detail-empty">Ayrıntıları görmek için bir aday seçin.</div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function AdminBrand() {
  return (
    <div className="admin-brand">
      <img
        className="admin-brand__logo"
        src="/hanimeli-logo.png"
        alt="Hanımeli Pizza"
      />
      <div>
        <strong>Hanımeli Pizza</strong>
        <span>Başvuru yönetimi</span>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Detail({
  label,
  value,
  wide = false,
}: {
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <div className={`detail-item ${wide ? "detail-item--wide" : ""}`}>
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
}
