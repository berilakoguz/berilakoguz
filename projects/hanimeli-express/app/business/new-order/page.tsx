export default function NewOrderPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-orange-300 hover:text-orange-400">
          ← Ana sayfaya dön
        </a>

        <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">
          <p className="text-sm font-medium text-orange-300">
            İşletme Kurye Çağırma Formu
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            Hazır paket için kurye çağır
          </h1>

          <p className="mt-3 text-zinc-400">
            Müşteri adresini ve paket bilgisini gir. Uygun kurye işi kabul
            ettikten sonra teslimat süreci başlar.
          </p>

          <form className="mt-8 grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                İşletme adı
              </label>
              <input
                type="text"
                placeholder="Örn: Hanımeli Pizza"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                İşletme telefonu
              </label>
              <input
                type="tel"
                placeholder="Örn: 0242 xxx xx xx"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Müşteri adı
              </label>
              <input
                type="text"
                placeholder="Örn: Mehmet Kaya"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Müşteri telefonu
              </label>
              <input
                type="tel"
                placeholder="Örn: 05xx xxx xx xx"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Teslimat adresi
              </label>
              <textarea
                placeholder="Mahalle, sokak, apartman, kapı no..."
                className="min-h-28 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Paket açıklaması
              </label>
              <input
                type="text"
                placeholder="Örn: 2 orta boy pizza, 1 kola"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Teslimat bölgesi
              </label>
              <select className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500">
                <option>Seçiniz</option>
                <option>Elmalı merkez</option>
                <option>Yakın mahalle</option>
                <option>Uzak mahalle / köy</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Tahsilat var mı?
              </label>
              <select className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500">
                <option>Seçiniz</option>
                <option>Hayır, sadece teslimat</option>
                <option>Evet, müşteri kapıda ödeme yapacak</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Müşteriden alınacak tutar
              </label>
              <input
                type="number"
                placeholder="Örn: 350"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
              <p className="mt-2 text-xs text-zinc-500">
                Tahsilat yoksa boş bırakılabilir.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Kurye ücreti kimden alınacak?
              </label>
              <select className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500">
                <option>Seçiniz</option>
                <option>İşletme ödeyecek</option>
                <option>Müşteri ödeyecek</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Ek not
              </label>
              <textarea
                placeholder="Kurye için özel not varsa yaz."
                className="min-h-28 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <p className="text-sm text-zinc-400">Örnek ücret hesaplama</p>
              <div className="mt-3 grid gap-2 text-sm">
                <div className="flex justify-between">
                  <span>Teslimat ücreti</span>
                  <span className="font-semibold">70 TL</span>
                </div>
                <div className="flex justify-between">
                  <span>Kurye kazancı</span>
                  <span className="font-semibold">55 TL</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform kazancı</span>
                  <span className="font-semibold">15 TL</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mt-3 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Kurye Çağır
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
