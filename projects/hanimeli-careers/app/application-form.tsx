"use client";

import { FormEvent, useMemo, useState } from "react";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "error"; message: string }
  | { kind: "success"; code: string };

const workAreaOptions = [
  {
    value: "kitchen",
    title: "Mutfakta çalışabilirim",
    description: "Hazırlık, düzen ve üretim süreçlerine destek olabilirim.",
    icon: "01",
  },
  {
    value: "service",
    title: "Serviste çalışabilirim",
    description: "Misafir karşılama ve servis süreçlerinde görev alabilirim.",
    icon: "02",
  },
  {
    value: "all",
    title: "Gerektiğinde tüm alanlarda çalışabilirim",
    description: "İhtiyaca göre mutfak ve servis dahil farklı işlere destek olurum.",
    icon: "03",
  },
] as const;

const shiftOptions = [
  {
    value: "weekday_day",
    title: "Hafta içi gündüz",
    description: "Hafta içi gündüz saatlerinde çalışabilirim.",
    icon: "01",
  },
  {
    value: "weekday_evening",
    title: "Hafta içi akşam",
    description: "Hafta içi akşam saatlerinde çalışabilirim.",
    icon: "02",
  },
  {
    value: "weekend_day",
    title: "Hafta sonu gündüz",
    description: "Cumartesi ve pazar gündüz saatlerinde çalışabilirim.",
    icon: "03",
  },
  {
    value: "weekend_evening",
    title: "Hafta sonu akşam",
    description: "Cumartesi ve pazar akşam saatlerinde çalışabilirim.",
    icon: "04",
  },
] as const;

export function ApplicationForm() {
  const [experienceLevel, setExperienceLevel] = useState<
    "experienced" | "inexperienced" | ""
  >("");
  const [studentStatus, setStudentStatus] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedShifts, setSelectedShifts] = useState<string[]>([]);
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });

  const progress = useMemo(() => {
    let completed = 0;
    if (experienceLevel) completed += 1;
    if (studentStatus) completed += 1;
    if (selectedAreas.length) completed += 1;
    if (selectedShifts.length) completed += 1;
    return completed;
  }, [
    experienceLevel,
    selectedAreas.length,
    selectedShifts.length,
    studentStatus,
  ]);

  function toggleArea(value: string) {
    setSelectedAreas((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  }

  function toggleShift(value: string) {
    setSelectedShifts((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState({ kind: "submitting" });

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries()) as Record<string, unknown>;
    payload.workAreas = data.getAll("workAreas");
    payload.availableShifts = data.getAll("availableShifts");
    payload.consent = data.get("consent") === "on";

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { code?: string; error?: string };

      if (!response.ok || !result.code) {
        throw new Error(result.error || "Başvuru gönderilemedi.");
      }

      setSubmitState({ kind: "success", code: result.code });
      form.reset();
      setExperienceLevel("");
      setStudentStatus("");
      setSelectedAreas([]);
      setSelectedShifts([]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitState({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Bir sorun oluştu. Lütfen tekrar deneyin.",
      });
    }
  }

  if (submitState.kind === "success") {
    return (
      <div className="success-card" role="status">
        <div className="success-card__icon" aria-hidden="true">
          ✓
        </div>
        <p className="eyebrow">Başvurun bize ulaştı</p>
        <h2>Teşekkürler!</h2>
        <p>
          Bilgilerini inceleyeceğiz. Ekibimiz için uygun bir ihtiyaç oluştuğunda
          verdiğin telefon numarasından seninle iletişime geçeceğiz.
        </p>
        <div className="application-code">
          <span>Başvuru kodun</span>
          <strong>{submitState.code}</strong>
        </div>
        <button
          type="button"
          className="button button--secondary"
          onClick={() => setSubmitState({ kind: "idle" })}
        >
          Yeni bir başvuru oluştur
        </button>
      </div>
    );
  }

  return (
    <form className="application-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        <div>
          <p className="eyebrow">Seni tanıyalım</p>
          <h2>Kendinden biraz bahset.</h2>
        </div>
        <div className="mini-progress" aria-label={`${progress}/3 bölüm tamamlandı`}>
          {[0, 1, 2, 3].map((step) => (
            <span
              key={step}
              className={step < progress ? "is-complete" : ""}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      <fieldset className="form-section">
        <legend>
          <span>1</span>
          İletişim bilgilerin
        </legend>
        <div className="field-grid">
          <label className="field field--wide">
            <span>Adın ve soyadın *</span>
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Ad Soyad"
              minLength={3}
              maxLength={80}
              required
            />
          </label>
          <label className="field">
            <span>Telefon numaran *</span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="05__ ___ __ __"
              minLength={10}
              maxLength={20}
              required
            />
          </label>
          <label className="field">
            <span>Yaşın *</span>
            <input
              name="age"
              type="number"
              inputMode="numeric"
              min={15}
              max={80}
              placeholder="Örn. 24"
              required
            />
          </label>
          <label className="field field--wide">
            <span>Elmalı&apos;da yaşadığın mahalle / bölge *</span>
            <input
              name="district"
              type="text"
              autoComplete="address-level3"
              placeholder="Örn. İplik Pazarı Mahallesi"
              maxLength={100}
              required
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span>2</span>
          Eğitim ve çalışma durumun
        </legend>

        <div className="field-block">
          <p className="field-label">Öğrencilik durumun *</p>
          <div className="segmented-control">
            <label>
              <input
                type="radio"
                name="studentStatus"
                value="student"
                checked={studentStatus === "student"}
                onChange={(event) => setStudentStatus(event.target.value)}
                required
              />
              <span>Öğrenciyim</span>
            </label>
            <label>
              <input
                type="radio"
                name="studentStatus"
                value="not_student"
                checked={studentStatus === "not_student"}
                onChange={(event) => setStudentStatus(event.target.value)}
                required
              />
              <span>Öğrenci değilim</span>
            </label>
          </div>
        </div>

        {studentStatus === "student" && (
          <label className="field conditional-field">
            <span>Okulun ve bölümün *</span>
            <input
              name="schoolDetails"
              type="text"
              placeholder="Okul adı, bölüm ve sınıf"
              maxLength={160}
              required
            />
          </label>
        )}

        <label className="field">
          <span>Eğitim durumun *</span>
          <select name="educationLevel" defaultValue="" required>
            <option value="" disabled>
              Seçim yap
            </option>
            <option value="primary">İlkokul</option>
            <option value="middle">Ortaokul</option>
            <option value="high_school">Lise</option>
            <option value="associate">Ön lisans</option>
            <option value="bachelor">Lisans</option>
            <option value="graduate">Lisansüstü</option>
          </select>
        </label>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span>3</span>
          Deneyimin
        </legend>
        <p className="section-help">
          Daha önce çalışmadıysan sorun değil. Sana uygun olan seçeneği işaretle.
        </p>
        <div className="experience-choice">
          <label className={experienceLevel === "experienced" ? "is-selected" : ""}>
            <input
              type="radio"
              name="experienceLevel"
              value="experienced"
              checked={experienceLevel === "experienced"}
              onChange={(event) =>
                setExperienceLevel(event.target.value as "experienced")
              }
              required
            />
            <span className="experience-choice__check" aria-hidden="true">
              ✓
            </span>
            <strong>Deneyimliyim</strong>
            <small>Daha önce bir işte çalıştım.</small>
          </label>
          <label
            className={experienceLevel === "inexperienced" ? "is-selected" : ""}
          >
            <input
              type="radio"
              name="experienceLevel"
              value="inexperienced"
              checked={experienceLevel === "inexperienced"}
              onChange={(event) =>
                setExperienceLevel(event.target.value as "inexperienced")
              }
              required
            />
            <span className="experience-choice__check" aria-hidden="true">
              ✓
            </span>
            <strong>Deneyimsizim</strong>
            <small>İlk iş deneyimim olacak.</small>
          </label>
        </div>

        {experienceLevel === "experienced" && (
          <label className="field conditional-field">
            <span>İş deneyimlerini anlat *</span>
            <textarea
              name="experienceDetails"
              rows={5}
              minLength={20}
              maxLength={1500}
              placeholder="Nerede, hangi görevde ve ne kadar süre çalıştığını yazabilirsin."
              required
            />
          </label>
        )}

        {experienceLevel === "inexperienced" && (
          <div className="reassurance-note">
            <span aria-hidden="true">↗</span>
            <p>
              Deneyim alanını doldurmana gerek yok. Öğrenme isteğin ve
              sorumluluk yaklaşımın bizim için önemli.
            </p>
          </div>
        )}
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span>4</span>
          İlgilendiğin görevler
        </legend>
        <p className="section-help">
          <strong>Birden fazla seçenek işaretleyebilirsin.</strong> Yalnızca
          gerçekten ilgili olduğun ve yapabileceğin alanları seç. Sana uygun
          seçenek sayısı arttıkça farklı ihtiyaçlar için değerlendirilme ve işe
          alınma ihtimalin de artar. Kesin görev alanını değerlendirme sonrasında
          biz belirleyeceğiz.
        </p>
        <div className="work-area-list">
          {workAreaOptions.map((option) => {
            const selected = selectedAreas.includes(option.value);
            return (
              <label
                key={option.value}
                className={selected ? "is-selected" : ""}
              >
                <input
                  type="checkbox"
                  name="workAreas"
                  value={option.value}
                  checked={selected}
                  onChange={() => toggleArea(option.value)}
                />
                <span className="work-area-list__number">{option.icon}</span>
                <span className="work-area-list__copy">
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>
                <span className="work-area-list__box" aria-hidden="true">
                  ✓
                </span>
              </label>
            );
          })}
        </div>
        {selectedAreas.length === 0 && (
          <p className="field-hint">En az bir seçeneği işaretlemelisin.</p>
        )}
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span>5</span>
          Uygun olduğun vardiyalar
        </legend>
        <p className="section-help">
          <strong>Birden fazla vardiya seçebilirsin.</strong> Yalnızca gerçekten
          uygun olduğun zamanları işaretle. Uygun olduğun vardiya sayısı arttıkça
          değerlendirmede diğer adaylara göre öne çıkma ihtimalin de artar.
        </p>
        <div className="work-area-list shift-list">
          {shiftOptions.map((option) => {
            const selected = selectedShifts.includes(option.value);
            return (
              <label
                key={option.value}
                className={selected ? "is-selected" : ""}
              >
                <input
                  type="checkbox"
                  name="availableShifts"
                  value={option.value}
                  checked={selected}
                  onChange={() => toggleShift(option.value)}
                />
                <span className="work-area-list__number">{option.icon}</span>
                <span className="work-area-list__copy">
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>
                <span className="work-area-list__box" aria-hidden="true">
                  ✓
                </span>
              </label>
            );
          })}
        </div>
        {selectedShifts.length === 0 && (
          <p className="field-hint">En az bir vardiya seçeneği işaretlemelisin.</p>
        )}
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span>6</span>
          Planların ve sen
        </legend>
        <div className="field-grid">
          <label className="field field--wide">
            <span>Ne kadar süre çalışmayı düşünüyorsun? *</span>
            <textarea
              name="workDuration"
              rows={3}
              minLength={5}
              maxLength={500}
              placeholder="Örn. Uzun süreli çalışmak istiyorum / okul dönemi boyunca düşünüyorum."
              required
            />
          </label>
          <label className="field field--wide">
            <span>Ne zaman çalışmaya başlayabilirsin? *</span>
            <input
              name="startAvailability"
              type="text"
              placeholder="Örn. Hemen / 1 Ağustos'tan itibaren"
              maxLength={120}
              required
            />
          </label>
          <label className="field field--wide">
            <span>Kendini kısaca anlat *</span>
            <textarea
              name="about"
              rows={5}
              minLength={20}
              maxLength={1200}
              placeholder="Nasıl bir çalışma arkadaşısın? Bu işe neden başvuruyorsun?"
              required
            />
          </label>
          <label className="field field--wide">
            <span>Referansın varsa yazabilirsin</span>
            <textarea
              name="references"
              rows={3}
              maxLength={500}
              placeholder="Ad soyad, yakınlık / görev ve telefon bilgisi (isteğe bağlı)"
            />
          </label>
        </div>
      </fieldset>

      <div className="honeypot" aria-hidden="true">
        <label>
          Web siten
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="consent-row">
        <input name="consent" type="checkbox" required />
        <span aria-hidden="true">✓</span>
        <p>
          Verdiğim bilgilerin Hanımeli Pizza tarafından iş başvurumun
          değerlendirilmesi ve benimle iletişim kurulması amacıyla işlenmesini
          kabul ediyorum. *
        </p>
      </label>

      {submitState.kind === "error" && (
        <div className="form-error" role="alert">
          <span aria-hidden="true">!</span>
          {submitState.message}
        </div>
      )}

      <button
        className="button button--primary"
        type="submit"
        disabled={
          submitState.kind === "submitting" ||
          selectedAreas.length === 0 ||
          selectedShifts.length === 0
        }
      >
        <span>
          {submitState.kind === "submitting"
            ? "Başvurun gönderiliyor…"
            : "Başvuruyu gönder"}
        </span>
        <span aria-hidden="true">→</span>
      </button>
      <p className="submit-note">
        Başvurun gönderildiğinde sana özel bir başvuru kodu gösterilecek.
      </p>
    </form>
  );
}
