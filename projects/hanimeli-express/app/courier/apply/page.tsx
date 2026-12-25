export default function CourierApplyPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-orange-300 hover:text-orange-400">
          ← Ana sayfaya dön
        </a>

        <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">
          <p className="text-sm font-medium text-orange-300">
            Kurye Başvuru Formu
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            Hanımeli Express kurye ağına katıl
          </h1>

          <p className="mt-3 text-zinc-400">
            Elmalı içinde paket başı çalışmak istiyorsan başvuru formunu
            doldur. Başvurun admin tarafından incelendikten sonra sana dönüş
            yapılır.
          </p>

          <form className="mt-8 grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Ad Soyad
              </label>
              <input
                type="text"
                placeholder="Örn: Ahmet Yılmaz"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Telefon
              </label>
              <input
                type="tel"
                placeholder="Örn: 05xx xxx xx xx"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Yaş
              </label>
              <input
                type="number"
                placeholder="Örn: 22"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Motor var mı?
              </label>
              <select className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500">
                <option>Seçiniz</option>
                <option>Evet, kendi motorum var</option>
                <option>Hayır, motorum yok</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Plaka
              </label>
              <input
                type="text"
                placeholder="Örn: 07 ABC 123"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Ehliyet sınıfı
              </label>
              <input
                type="text"
                placeholder="Örn: A1, A2, B"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Çalışabileceğin günler
              </label>
              <input
                type="text"
                placeholder="Örn: Pazartesi, Salı, Cuma"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Çalışabileceğin saatler
              </label>
              <input
                type="text"
                placeholder="Örn: 12:00 - 22:00"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Daha önce kurye deneyimin var mı?
              </label>
              <select className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500">
                <option>Seçiniz</option>
                <option>Evet</option>
                <option>Hayır</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                IBAN
              </label>
              <input
                type="text"
                placeholder="TR..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Ek not
              </label>
              <textarea
                placeholder="Kendini kısaca tanıtabilir veya çalışma durumunu yazabilirsin."
                className="min-h-32 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <button
              type="button"
              className="mt-3 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Başvuruyu Gönder
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
