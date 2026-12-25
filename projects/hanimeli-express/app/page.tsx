export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-orange-500/40 px-4 py-2 text-sm text-orange-300">
          Elmalı içi bağımsız kurye ağı
        </p>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          Hanımeli Express ile işletmeler hızlıca kurye çağırır,
          kuryeler paket başı kazanç sağlar.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-300">
          Elmalı&apos;daki restoran, kafe, market ve işletmeler için yerel
          teslimat sistemi. Motoru olan kuryeler başvuru yapar, uygun işleri
          kabul eder ve teslimat başı kazanç elde eder.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="/courier/apply"
            className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Kurye Başvurusu Yap
          </a>

          <a
            href="/business/new-order"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-100 transition hover:bg-zinc-900"
          >
            İşletme Olarak Kurye Çağır
          </a>
          <a     href="/admin/dashboard"
    className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-100 transition hover:bg-zinc-900"
          >
    Admin Paneli
    </a>
        </div>

        <div className="mt-16 grid w-full gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-xl font-semibold">İşletmeler</h2>
            <p className="mt-3 text-zinc-400">
              Hazır paket için hızlıca kurye çağırır.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-xl font-semibold">Kuryeler</h2>
            <p className="mt-3 text-zinc-400">
              Kendi motoruyla paket başı kazanç sağlar.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-xl font-semibold">Admin</h2>
            <p className="mt-3 text-zinc-400">
              Siparişleri, kuryeleri ve kazançları yönetir.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
