import { ApplicationForm } from "./application-form";

const Spark = ({ className = "" }: { className?: string }) => (
  <span className={`spark ${className}`} aria-hidden="true">
    ✦
  </span>
);

export default function Home() {
  return (
    <main className="application-page">
      <section className="brand-panel" aria-labelledby="page-title">
        <div className="brand-panel__grain" aria-hidden="true" />
        <header className="brand">
          <img
            className="brand__logo"
            src="/hanimeli-logo.png"
            alt="Hanımeli Pizza logosu"
          />
          <div>
            <p className="brand__name">Hanımeli Pizza</p>
            <p className="brand__location">Elmalı · Antalya</p>
          </div>
        </header>

        <div className="brand-panel__content">
          <p className="eyebrow">
            <Spark /> Ekibimize katıl
          </p>
          <h1 id="page-title">
            İyi iş,
            <br />
            <em>iyi bir ekiple</em> başlar.
          </h1>
          <p className="lead">
            Deneyimin olsun ya da olmasın; sorumluluk almayı, öğrenmeyi ve birlikte
            üretmeyi seviyorsan seni tanımak istiyoruz.
          </p>

          <div className="brand-panel__facts" aria-label="Başvuru bilgileri">
            <div>
              <span>01</span>
              <p>Formu doldur</p>
            </div>
            <div>
              <span>02</span>
              <p>Seni tanıyalım</p>
            </div>
            <div>
              <span>03</span>
              <p>Uygunsan arayalım</p>
            </div>
          </div>

          <div className="team-note">
            <div className="team-note__mark" aria-hidden="true">
              “
            </div>
            <p>
              Başvurunu deneyimine göre değil, çalışma isteğine ve ekibe uyumuna
              göre de değerlendiriyoruz.
            </p>
          </div>
        </div>

        <footer className="brand-panel__footer">
          <span>Demo başvuru formu</span>
          <span aria-hidden="true">•</span>
          <span>Elmalı / Antalya</span>
        </footer>
      </section>

      <section className="form-panel" aria-label="İş başvuru formu">
        <div className="form-panel__topline">
          <p>İş başvuru formu</p>
          <span>Yaklaşık 4 dakika</span>
        </div>
        <ApplicationForm />
      </section>
    </main>
  );
}
