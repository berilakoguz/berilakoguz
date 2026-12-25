const courierApplications = [
  {
    id: 1,
    name: "Kurye 1",
    phone: "05xx xxx xx xx",
    vehicle: "Kendi motoru var",
    plate: "DEMO 1",
    status: "Beklemede",
  },
  {
    id: 2,
    name: "Kurye 2",
    phone: "05xx xxx xx xx",
    vehicle: "Kendi motoru var",
    plate: "DEMO 2",
    status: "Onaylandı",
  },
];

const activeOrders = [
  {
    id: 101,
    business: "Hanımeli Pizza",
    customer: "Müşteri 1",
    address: "Elmalı merkez, Yeni Mahalle",
    status: "Kurye bekliyor",
    deliveryFee: 70,
    courierEarning: 55,
    platformCommission: 15,
  },
  {
    id: 102,
    business: "Örnek Kafe",
    customer: "Müşteri 2",
    address: "Gündoğan Mahallesi",
    status: "Yolda",
    deliveryFee: 80,
    courierEarning: 60,
    platformCommission: 20,
  },
];

export default function AdminDashboardPage() {
  const totalDeliveryFee = activeOrders.reduce(
    (total, order) => total + order.deliveryFee,
    0
  );

  const totalCourierEarning = activeOrders.reduce(
    (total, order) => total + order.courierEarning,
    0
  );

  const totalPlatformCommission = activeOrders.reduce(
    (total, order) => total + order.platformCommission,
    0
  );

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-orange-300 hover:text-orange-400">
          ← Ana sayfaya dön
        </a>

        <div className="mt-8">
          <p className="text-sm font-medium text-orange-300">Admin Paneli</p>
          <h1 className="mt-3 text-4xl font-bold">
            Hanımeli Express yönetim ekranı
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-400">
            Kurye başvurularını, aktif siparişleri ve paket başı kazançları
            buradan takip edeceksin.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-400">Aktif sipariş</p>
            <p className="mt-2 text-3xl font-bold">{activeOrders.length}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-400">Kurye başvurusu</p>
            <p className="mt-2 text-3xl font-bold">
              {courierApplications.length}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-400">Kurye kazancı</p>
            <p className="mt-2 text-3xl font-bold">
              {totalCourierEarning} TL
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-400">Platform kazancı</p>
            <p className="mt-2 text-3xl font-bold">
              {totalPlatformCommission} TL
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-2xl font-bold">Kurye Başvuruları</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Başvuran kuryeleri buradan inceleyip onaylayacaksın.
            </p>

            <div className="mt-6 grid gap-4">
              {courierApplications.map((courier) => (
                <div
                  key={courier.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{courier.name}</h3>
                      <p className="mt-1 text-sm text-zinc-400">
                        {courier.phone}
                      </p>
                      <p className="mt-1 text-sm text-zinc-400">
                        {courier.vehicle} — {courier.plate}
                      </p>
                    </div>

                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
                      {courier.status}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold hover:bg-green-700">
                      Onayla
                    </button>
                    <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700">
                      Reddet
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-2xl font-bold">Aktif Siparişler</h2>
            <p className="mt-2 text-sm text-zinc-400">
              İşletmelerden gelen kurye çağrılarını buradan takip edeceksin.
            </p>

            <div className="mt-6 grid gap-4">
              {activeOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">#{order.id}</h3>
                      <p className="mt-1 text-sm text-zinc-300">
                        {order.business} → {order.customer}
                      </p>
                      <p className="mt-1 text-sm text-zinc-400">
                        {order.address}
                      </p>
                    </div>

                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2 rounded-xl bg-zinc-900 p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Teslimat ücreti</span>
                      <span>{order.deliveryFee} TL</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Kurye kazancı</span>
                      <span>{order.courierEarning} TL</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Platform kazancı</span>
                      <span>{order.platformCommission} TL</span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold hover:bg-orange-600">
                      Kurye Ata
                    </button>
                    <button className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold hover:bg-zinc-900">
                      Detay
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-2xl font-bold">Özet</h2>

          <div className="mt-4 grid gap-3 text-sm">
            <div className="flex justify-between rounded-xl bg-zinc-950 p-4">
              <span className="text-zinc-400">Toplam teslimat ücreti</span>
              <span className="font-semibold">{totalDeliveryFee} TL</span>
            </div>

            <div className="flex justify-between rounded-xl bg-zinc-950 p-4">
              <span className="text-zinc-400">Toplam kurye kazancı</span>
              <span className="font-semibold">{totalCourierEarning} TL</span>
            </div>

            <div className="flex justify-between rounded-xl bg-zinc-950 p-4">
              <span className="text-zinc-400">Toplam platform kazancı</span>
              <span className="font-semibold">
                {totalPlatformCommission} TL
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
