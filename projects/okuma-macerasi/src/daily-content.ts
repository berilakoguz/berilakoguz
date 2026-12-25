export type WordCard = { word: string; emoji: string; syllables: string[] };
export type SentenceCard = { sentence: string; words: string[] };
export type StoryCard = {
  title: string;
  emoji: string;
  text: string;
  question: string;
  choices: string[];
  answer: string;
  dictation: string;
};
export type DailyPack = {
  theme: string;
  icon: string;
  mission: string;
  skill: string;
  words: WordCard[];
  sentences: SentenceCard[];
  story: StoryCard;
  stories?: StoryCard[];
};

const w = (word: string, emoji: string, ...syllables: string[]): WordCard => ({ word, emoji, syllables });
const s = (sentence: string): SentenceCard => ({ sentence, words: sentence.split(" ") });
const t = (title: string, emoji: string, text: string, question: string, choices: string[], answer: string, dictation: string): StoryCard => ({ title, emoji, text, question, choices, answer, dictation });

const BASE_PACKS: DailyPack[] = [
  {
    theme: "Evimiz", icon: "🏠", mission: "Ev Dedektifi", skill: "Kısa ve tanıdık kelimeleri doğru okuma",
    words: [w("ev", "🏠", "ev"), w("kapı", "🚪", "ka", "pı"), w("masa", "🪑", "ma", "sa"), w("koltuk", "🛋️", "kol", "tuk"), w("perde", "🪟", "per", "de")],
    sentences: [s("Ece kapıyı açtı."), s("Kedi koltukta uyudu.")],
    story: t("Sıcak Yuva", "🏡", "Ece sabah odasının perdesini açtı. Güneş masanın üstüne vurdu. Ece kitabını alıp koltuğa oturdu.", "Ece koltuğa neden oturdu?", ["Kitap okumak için", "Uyumak için", "Yemek yemek için"], "Kitap okumak için", "perde"),
  },
  {
    theme: "Okul", icon: "🎒", mission: "Zorlu Okul Görevi", skill: "İki heceden beş heceye uzayan kelimeleri akıcı okuma",
    words: [w("okul", "🏫", "o", "kul"), w("kalem", "✏️", "ka", "lem"), w("silgi", "🧽", "sil", "gi"), w("defter", "📓", "def", "ter"), w("çanta", "🎒", "çan", "ta")],
    sentences: [s("Öğretmenimiz matematik kitabını açtı."), s("Öğrenciler laboratuvarda dikkatlice çalıştı.")],
    story: t("Meraklı Öğrenciler", "🔬", "Öğretmenimiz öğrencileri okulun laboratuvarına götürdü. Çocuklar büyüteçle yaprakları inceledi ve gördüklerini defterlerine yazdı. Mert çalışmasını bitirince araçları dikkatlice yerine koydu.", "Mert çalışmasını bitirince ne yaptı?", ["Araçları yerine koydu", "Bahçeye koştu", "Defterini yırttı"], "Araçları yerine koydu", "laboratuvar"),
  },
  {
    theme: "Bahçe", icon: "🌿", mission: "Yeşil İzler", skill: "Benzer heceleri ayırt etme",
    words: [w("çiçek", "🌷", "çi", "çek"), w("ağaç", "🌳", "a", "ğaç"), w("toprak", "🟫", "top", "rak"), w("fidan", "🌱", "fi", "dan"), w("yaprak", "🍃", "yap", "rak")],
    sentences: [s("Elif fidanı suladı."), s("Sarı yaprak düştü.")],
    story: t("Susayan Fidan", "🌱", "Bahçedeki fidanın yaprakları eğilmişti. Elif toprağın kuru olduğunu gördü. Fidanı sulayınca yapraklar yeniden canlandı.", "Yapraklar neden canlandı?", ["Fidan sulandığı için", "Rüzgâr estiği için", "Gece olduğu için"], "Fidan sulandığı için", "fidan"),
  },
  {
    theme: "Hayvan Dostlar", icon: "🐾", mission: "Pati Takibi", skill: "Kelimeyi resimle hızlı eşleştirme",
    words: [w("kedi", "🐱", "ke", "di"), w("köpek", "🐶", "kö", "pek"), w("tavşan", "🐰", "tav", "şan"), w("kuş", "🐦", "kuş"), w("balık", "🐟", "ba", "lık")],
    sentences: [s("Tavşan hızlı koştu."), s("Kuş dala kondu.")],
    story: t("Minik Misafir", "🐱", "Minik kedi sabah kapının önüne geldi. Ada ona bir kap su verdi. Kedi suyunu içip ağacın gölgesinde dinlendi.", "Ada kediye ne verdi?", ["Su", "Top", "Kitap"], "Su", "kedi"),
  },
  {
    theme: "Meyveler", icon: "🍓", mission: "Meyve Sepeti", skill: "Doğru okuma ve kısa cümlede kullanma",
    words: [w("elma", "🍎", "el", "ma"), w("armut", "🍐", "ar", "mut"), w("çilek", "🍓", "çi", "lek"), w("kiraz", "🍒", "ki", "raz"), w("muz", "🍌", "muz")],
    sentences: [s("Ali kırmızı elmayı yedi."), s("Sepette üç armut vardı.")],
    story: t("Renkli Tabak", "🍎", "Can elma, muz ve çileği yıkadı. Meyveleri küçük parçalara ayırdı. Kardeşiyle renkli bir meyve tabağı hazırladı.", "Can meyveleri kiminle hazırladı?", ["Kardeşiyle", "Öğretmeniyle", "Komşusuyla"], "Kardeşiyle", "çilek"),
  },
  {
    theme: "Mutfak", icon: "🥄", mission: "Minik Aşçı", skill: "Yeni kelimelerde hece sınırlarını görme",
    words: [w("tabak", "🍽️", "ta", "bak"), w("kaşık", "🥄", "ka", "şık"), w("bardak", "🥛", "bar", "dak"), w("ekmek", "🍞", "ek", "mek"), w("peynir", "🧀", "pey", "nir")],
    sentences: [s("Bardakta süt vardı."), s("Ece ekmeğe peynir koydu.")],
    story: t("Kahvaltı", "🍞", "Ece masaya tabak ve bardak koydu. Babası ekmeği dilimledi. Aile birlikte güzel bir kahvaltı yaptı.", "Ekmeği kim dilimledi?", ["Babası", "Ece", "Annesi"], "Babası", "bardak"),
  },
  {
    theme: "Park", icon: "🛝", mission: "Oyun Parkuru", skill: "Üç heceli kelimeleri duraksamadan okuma",
    words: [w("salıncak", "🎠", "sa", "lın", "cak"), w("kaydırak", "🛝", "kay", "dı", "rak"), w("top", "⚽", "top"), w("bank", "🪑", "bank"), w("oyun", "🧩", "o", "yun")],
    sentences: [s("Çocuklar parkta oyun oynadı."), s("Deniz salıncakta sallandı.")],
    story: t("Sırayla Oyun", "🛝", "Deniz parkta kaydırağa koştu. Önünde iki çocuk olduğunu görünce sıraya girdi. Sırası gelince gülerek kaydı.", "Deniz neden bekledi?", ["Sıra olduğu için", "Yağmur yağdığı için", "Eve gideceği için"], "Sıra olduğu için", "oyun"),
  },
  {
    theme: "Taşıtlar", icon: "🚲", mission: "Trafik Rotası", skill: "Uzun kelimeleri parçalayıp yeniden birleştirme",
    words: [w("araba", "🚗", "a", "ra", "ba"), w("otobüs", "🚌", "o", "to", "büs"), w("bisiklet", "🚲", "bi", "sik", "let"), w("tren", "🚆", "tren"), w("gemi", "🚢", "ge", "mi")],
    sentences: [s("Otobüs durakta bekledi."), s("Efe bisiklete bindi.")],
    story: t("Güvenli Yol", "🚦", "Efe bisikletine binmeden önce kaskını taktı. Yaya geçidinde durup yolu kontrol etti. Güvenli bir şekilde parka ulaştı.", "Efe bisiklete binmeden önce ne yaptı?", ["Kaskını taktı", "Koşmaya başladı", "Otobüse bindi"], "Kaskını taktı", "bisiklet"),
  },
  {
    theme: "Gökyüzü", icon: "🌈", mission: "Bulut Gözlemcisi", skill: "Vurgu ve noktalama ile anlamlı okuma",
    words: [w("güneş", "☀️", "gü", "neş"), w("bulut", "☁️", "bu", "lut"), w("yıldız", "⭐", "yıl", "dız"), w("ay", "🌙", "ay"), w("yağmur", "🌧️", "yağ", "mur")],
    sentences: [s("Beyaz bulut gökyüzünde gezdi."), s("Yağmur dinince güneş çıktı.")],
    story: t("Yağmur Sonrası", "🌈", "Öğleden sonra yağmur yağdı. Deniz camdaki damlaları saydı. Yağmur dinince gökyüzünde bir gökkuşağı belirdi.", "Gökkuşağı ne zaman belirdi?", ["Yağmur dinince", "Gece olunca", "Kar yağınca"], "Yağmur dinince", "yağmur"),
  },
  {
    theme: "Deniz", icon: "🌊", mission: "Mavi Keşif", skill: "Metindeki olay sırasını takip etme",
    words: [w("deniz", "🌊", "de", "niz"), w("dalga", "🌊", "dal", "ga"), w("kum", "🏖️", "kum"), w("tekne", "⛵", "tek", "ne"), w("martı", "🕊️", "mar", "tı")],
    sentences: [s("Küçük tekne kıyıya yanaştı."), s("Martı denizin üstünde uçtu.")],
    story: t("Kumdaki İz", "🐚", "Ada kıyıda küçük bir iz gördü. İzi takip edince kuma saklanmış bir yengeç buldu. Yengeci korkutmadan uzaktan izledi.", "Ada izi takip edince ne buldu?", ["Yengeç", "Balık", "Tekne"], "Yengeç", "deniz"),
  },
  {
    theme: "Mevsimler", icon: "🍂", mission: "Mevsim Çarkı", skill: "Karşılaştırma bildiren cümleleri anlama",
    words: [w("bahar", "🌸", "ba", "har"), w("yaz", "☀️", "yaz"), w("güz", "🍂", "güz"), w("kış", "❄️", "kış"), w("mevsim", "🗓️", "mev", "sim")],
    sentences: [s("Kışın beyaz kar yağar."), s("Baharda çiçekler açar.")],
    story: t("Dört Pencere", "🪟", "Ece bir ağacı dört mevsim boyunca gözledi. Baharda çiçek, yazın meyve gördü. Güzün yapraklar düştü, kışın dallar karla kaplandı.", "Yapraklar hangi mevsimde düştü?", ["Güz", "Yaz", "Bahar"], "Güz", "mevsim"),
  },
  {
    theme: "Renkler", icon: "🎨", mission: "Renk Avcıları", skill: "Sıfatları fark ederek cümleyi zenginleştirme",
    words: [w("kırmızı", "🔴", "kır", "mı", "zı"), w("mavi", "🔵", "ma", "vi"), w("sarı", "🟡", "sa", "rı"), w("yeşil", "🟢", "ye", "şil"), w("mor", "🟣", "mor")],
    sentences: [s("Sarı kelebek çiçeğe kondu."), s("Mavi balon göğe yükseldi.")],
    story: t("Eksik Renk", "🎨", "Mina gökkuşağının resmini yaptı. Boyaları sayınca yeşil kalemin olmadığını fark etti. Mavi ile sarıyı karıştırıp yeşil rengi elde etti.", "Mina yeşili nasıl elde etti?", ["Mavi ile sarıyı karıştırdı", "Kırmızı kullandı", "Resmi sildi"], "Mavi ile sarıyı karıştırdı", "kırmızı"),
  },
  {
    theme: "Duygular", icon: "😊", mission: "Duygu Dedektifi", skill: "Karakterlerin duygularını metinden çıkarma",
    words: [w("sevinç", "😄", "se", "vinç"), w("korku", "😨", "kor", "ku"), w("merak", "🤔", "me", "rak"), w("şaşkın", "😮", "şaş", "kın"), w("umut", "🌟", "u", "mut")],
    sentences: [s("Ece habere çok sevindi."), s("Meraklı çocuk kutuyu açtı.")],
    story: t("İlk Sunum", "🎤", "Can sınıfta konuşacağı için biraz heyecanlandı. Derin bir nefes alıp hazırladığı resmi gösterdi. Arkadaşları alkışlayınca yüzü güldü.", "Can neden gülümsedi?", ["Arkadaşları alkışladığı için", "Ders bittiği için", "Resmi kaybolduğu için"], "Arkadaşları alkışladığı için", "sevinç"),
  },
  {
    theme: "Arkadaşlık", icon: "🤝", mission: "İyilik Zinciri", skill: "Neden-sonuç ilişkisi kurma",
    words: [w("arkadaş", "🧑‍🤝‍🧑", "ar", "ka", "daş"), w("paylaşmak", "🎁", "pay", "laş", "mak"), w("yardım", "🤲", "yar", "dım"), w("birlikte", "👫", "bir", "lik", "te"), w("gülümseme", "😊", "gü", "lüm", "se", "me")],
    sentences: [s("İki arkadaş birlikte çalıştı."), s("Can oyuncağını arkadaşıyla paylaştı.")],
    story: t("Paylaşılan Sandviç", "🥪", "Can teneffüste arkadaşının yiyeceğini unuttuğunu fark etti. Sandviçini ikiye böldü. İki arkadaş birlikte gülerek yedi.", "Can nasıl yardım etti?", ["Sandviçini paylaştı", "Suyunu döktü", "Oyuna çağırdı"], "Sandviçini paylaştı", "arkadaş"),
  },
  {
    theme: "Sağlık", icon: "🫧", mission: "Sağlık Kalkanı", skill: "Yönerge cümlelerini anlayıp sıralama",
    words: [w("sabun", "🧼", "sa", "bun"), w("su", "💧", "su"), w("diş", "🦷", "diş"), w("uyku", "😴", "uy", "ku"), w("hareket", "🏃", "ha", "re", "ket")],
    sentences: [s("Ellerini sabunla yıka."), s("Düzenli uyku bedeni dinlendirir.")],
    story: t("Temiz Eller", "🧼", "Efe bahçede oynadıktan sonra eve geldi. Ellerini su ve sabunla dikkatlice yıkadı. Sonra temiz elleriyle meyvesini yedi.", "Efe meyveyi yemeden önce ne yaptı?", ["Ellerini yıkadı", "Uyudu", "Kitap okudu"], "Ellerini yıkadı", "sabun"),
  },
  {
    theme: "Spor", icon: "🏅", mission: "Şampiyon Turu", skill: "Hareket bildiren sözcükleri akıcı okuma",
    words: [w("koşu", "🏃", "ko", "şu"), w("futbol", "⚽", "fut", "bol"), w("yüzme", "🏊", "yüz", "me"), w("top", "🏀", "top"), w("madalya", "🏅", "ma", "dal", "ya")],
    sentences: [s("Efe topu kaleye attı."), s("Ada yüzme yarışına katıldı.")],
    story: t("Son Tur", "🏃", "Ada koşu yarışında yoruldu ama pes etmedi. Hızını azaltıp düzenli nefes aldı. Yarışı bitirince kendisiyle gurur duydu.", "Ada yarışı nasıl bitirdi?", ["Pes etmeyerek", "Yarıştan çıkarak", "Oturarak"], "Pes etmeyerek", "koşu"),
  },
  {
    theme: "Müzik", icon: "🎵", mission: "Ritimli Okuma", skill: "Hece ritmi ve noktalama duraklarını kullanma",
    words: [w("şarkı", "🎤", "şar", "kı"), w("nota", "🎵", "no", "ta"), w("davul", "🥁", "da", "vul"), w("flüt", "🪈", "flüt"), w("ritim", "🎶", "ri", "tim")],
    sentences: [s("Ece flütle kısa bir şarkı çaldı."), s("Davul güçlü bir ritim tuttu.")],
    story: t("Kayıp Nota", "🎼", "Mert yeni şarkısını çalarken bir notayı unuttu. Baştan yavaşça deneyip ezgiyi dinledi. Eksik notayı bulunca şarkı tamamlandı.", "Mert eksik notayı nasıl buldu?", ["Yavaşça yeniden deneyerek", "Şarkıyı bırakarak", "Davulu saklayarak"], "Yavaşça yeniden deneyerek", "ritim"),
  },
  {
    theme: "Meslekler", icon: "👩‍🚒", mission: "Kim Ne Yapar?", skill: "Mesleklerle eylemleri eşleştirme",
    words: [w("öğretmen", "👩‍🏫", "öğ", "ret", "men"), w("doktor", "🧑‍⚕️", "dok", "tor"), w("çiftçi", "🧑‍🌾", "çift", "çi"), w("aşçı", "🧑‍🍳", "aş", "çı"), w("pilot", "🧑‍✈️", "pi", "lot")],
    sentences: [s("Çiftçi tarlaya tohum ekti."), s("Pilot uçağı güvenle indirdi.")],
    story: t("Merak Günü", "🏫", "Sınıfa bir veteriner konuk oldu. Hayvanları nasıl muayene ettiğini anlattı. Çocuklar merak ettikleri soruları sırayla sordu.", "Sınıfa kim konuk oldu?", ["Veteriner", "Pilot", "Aşçı"], "Veteriner", "öğretmen"),
  },
  {
    theme: "Orman", icon: "🌲", mission: "Orman İzleri", skill: "Betimleyici kelimelerden zihinde resim oluşturma",
    words: [w("orman", "🌲", "or", "man"), w("sincap", "🐿️", "sin", "cap"), w("kozalak", "🌰", "ko", "za", "lak"), w("mantar", "🍄", "man", "tar"), w("dere", "🏞️", "de", "re")],
    sentences: [s("Sincap ağaca hızla tırmandı."), s("Küçük dere ormandan geçti.")],
    story: t("Sincabın Hazinesi", "🐿️", "Sincap kış için topladığı yemişleri sakladı. Bir kozalakla yerini işaretledi. Kar yağınca işareti bulup yiyeceklerine ulaştı.", "Sincap yeri neyle işaretledi?", ["Kozalakla", "Mantarla", "Yaprakla"], "Kozalakla", "orman"),
  },
  {
    theme: "Uzay", icon: "🚀", mission: "Kelime Roketi", skill: "Dört heceli kelimeleri doğru çözümleme",
    words: [w("uzay", "🌌", "u", "zay"), w("roket", "🚀", "ro", "ket"), w("gezegen", "🪐", "ge", "ze", "gen"), w("astronot", "🧑‍🚀", "ast", "ro", "not"), w("dünya", "🌍", "dün", "ya")],
    sentences: [s("Roket uzaya doğru yükseldi."), s("Dünya mavi bir gezegendir.")],
    story: t("Ay'a Mesaj", "🌙", "Ece kartondan küçük bir roket yaptı. Roketin içine Dünya'yı anlatan bir not koydu. Hayalinde bu mesajı Ay'a gönderdi.", "Ece roketin içine ne koydu?", ["Bir not", "Bir elma", "Bir taş"], "Bir not", "gezegen"),
  },
  {
    theme: "Geri Dönüşüm", icon: "♻️", mission: "Doğa Koruyucusu", skill: "Bilgi veren metinden önemli ayrıntıyı bulma",
    words: [w("kâğıt", "📄", "kâ", "ğıt"), w("plastik", "🧴", "plas", "tik"), w("cam", "🫙", "cam"), w("kutu", "📦", "ku", "tu"), w("dönüşüm", "♻️", "dö", "nü", "şüm")],
    sentences: [s("Cam şişe ayrı kutuya atıldı."), s("Eski kâğıt yeniden kullanıldı.")],
    story: t("Üç Renkli Kutu", "♻️", "Okul bahçesine üç geri dönüşüm kutusu kondu. Çocuklar kâğıdı, camı ve plastiği ayırdı. Böylece atıklar yeniden kullanılabildi.", "Çocuklar atıkları neden ayırdı?", ["Yeniden kullanılsın diye", "Bahçe dolsun diye", "Oyun oynasınlar diye"], "Yeniden kullanılsın diye", "kâğıt"),
  },
  {
    theme: "Zaman", icon: "⏰", mission: "Saat Ustası", skill: "Olayları önce-sonra ilişkisiyle sıralama",
    words: [w("saat", "⏰", "sa", "at"), w("sabah", "🌅", "sa", "bah"), w("öğle", "☀️", "öğ", "le"), w("akşam", "🌆", "ak", "şam"), w("takvim", "📅", "tak", "vim")],
    sentences: [s("Sabah güneş doğdu."), s("Akşam ailece kitap okuduk.")],
    story: t("Zamanında", "⏰", "Mina sabah saatine bakıp hazırlandı. Öğleden önce ödevini tamamladı. Akşam olunca oyun oynamak için bolca zamanı kaldı.", "Mina neden akşam oyun oynayabildi?", ["Ödevini erken bitirdiği için", "Saatini kaybettiği için", "Geç uyandığı için"], "Ödevini erken bitirdiği için", "takvim"),
  },
  {
    theme: "Şehir", icon: "🏙️", mission: "Şehir Haritası", skill: "Yer bildiren ifadeleri anlamlandırma",
    words: [w("sokak", "🛣️", "so", "kak"), w("köprü", "🌉", "köp", "rü"), w("müze", "🏛️", "mü", "ze"), w("meydan", "⛲", "mey", "dan"), w("trafik", "🚦", "tra", "fik")],
    sentences: [s("Otobüs köprüden geçti."), s("Müze büyük meydanın yanındaydı.")],
    story: t("Müzeye Yolculuk", "🏛️", "Efe ailesiyle şehir müzesine gitti. Önce köprüden geçtiler, sonra meydanda sağa döndüler. Müzede eski oyuncakları incelediler.", "Aile meydanda hangi yöne döndü?", ["Sağa", "Sola", "Geriye"], "Sağa", "köprü"),
  },
  {
    theme: "Köy", icon: "🚜", mission: "Tarla Günlüğü", skill: "Üretim aşamalarını sırayla anlatma",
    words: [w("tarla", "🌾", "tar", "la"), w("traktör", "🚜", "trak", "tör"), w("buğday", "🌾", "buğ", "day"), w("dere", "🏞️", "de", "re"), w("kümes", "🐔", "kü", "mes")],
    sentences: [s("Traktör tarlayı sürdü."), s("Tavuklar kümese girdi.")],
    story: t("Buğdayın Yolu", "🌾", "Çiftçi toprağa buğday tohumu ekti. Yağmur ve güneşle başaklar büyüdü. Olgunlaşan buğdaylar toplanıp değirmene götürüldü.", "Buğdaylar nereye götürüldü?", ["Değirmene", "Müzeye", "Limana"], "Değirmene", "buğday"),
  },
  {
    theme: "Bilim", icon: "🔬", mission: "Merak Laboratuvarı", skill: "Tahmin etme ve sonucu metinle karşılaştırma",
    words: [w("deney", "🧪", "de", "ney"), w("mıknatıs", "🧲", "mık", "na", "tıs"), w("mercek", "🔍", "mer", "cek"), w("keşif", "💡", "ke", "şif"), w("bilim", "🔬", "bi", "lim")],
    sentences: [s("Mıknatıs demir ataşı çekti."), s("Ece yaprağı mercekle inceledi.")],
    story: t("Hangi Cisim?", "🧲", "Mert mıknatısın hangi cisimleri çekeceğini merak etti. Tahta çubuk, plastik kapak ve demir ataşı denedi. Yalnızca demir ataş mıknatısa yapıştı.", "Mıknatısa hangi cisim yapıştı?", ["Demir ataş", "Tahta çubuk", "Plastik kapak"], "Demir ataş", "deney"),
  },
  {
    theme: "Kültür Hazinemiz", icon: "🧿", mission: "Hazine Sandığı", skill: "Geçmişten gelen kültürel öğeleri tanıma",
    words: [w("masal", "📖", "ma", "sal"), w("kilim", "🧶", "ki", "lim"), w("türkü", "🎶", "tür", "kü"), w("oyun", "🪁", "o", "yun"), w("bayram", "🎉", "bay", "ram")],
    sentences: [s("Ninem eski bir masal anlattı."), s("Renkli kilim duvara asıldı.")],
    story: t("Sandıktaki Kilim", "🧶", "Duru, ninesinin sandığında küçük bir kilim buldu. Ninesi desenlerin ailelerinden kaldığını anlattı. Duru kilimin öyküsünü dikkatle dinledi.", "Kilim nerede bulundu?", ["Sandıkta", "Bahçede", "Okulda"], "Sandıkta", "masal"),
  },
  {
    theme: "Çocuk Hakları", icon: "🕊️", mission: "Haklar Ağacı", skill: "Metnin ana düşüncesini bulma",
    words: [w("çocuk", "🧒", "ço", "cuk"), w("eğitim", "🎓", "e", "ği", "tim"), w("sağlık", "❤️", "sağ", "lık"), w("oyun", "🧸", "o", "yun"), w("düşünce", "💭", "dü", "şün", "ce")],
    sentences: [s("Her çocuk eğitim hakkına sahiptir."), s("Çocuklar düşüncelerini özgürce söyledi.")],
    story: t("Sınıf Panosu", "🕊️", "Öğretmen çocuklardan haklarını anlatan resimler istedi. Ece oyun, Mert eğitim hakkını çizdi. Bütün resimler sınıf panosunda bir araya geldi.", "Mert hangi hakkı çizdi?", ["Eğitim", "Oyun", "Sağlık"], "Eğitim", "çocuk"),
  },
  {
    theme: "Yardımlaşma", icon: "🤲", mission: "Birlikte Güçlü", skill: "Bir soruna uygun çözüm üretme",
    words: [w("komşu", "🏘️", "kom", "şu"), w("destek", "🤝", "des", "tek"), w("iyilik", "💛", "i", "yi", "lik"), w("paylaşım", "🎁", "pay", "la", "şım"), w("birlikte", "👨‍👩‍👧", "bir", "lik", "te")],
    sentences: [s("Komşular birlikte fidan dikti."), s("Küçük bir iyilik herkesi sevindirdi.")],
    story: t("Ağır Kutu", "📦", "Duru ağır kutuyu tek başına taşıyamadı. Arkadaşı Efe kutunun diğer ucundan tuttu. Birlikte çalışınca kutuyu kolayca sınıfa götürdüler.", "Kutu nasıl kolay taşındı?", ["Birlikte taşıdıkları için", "Kutu boş olduğu için", "Tekerleği olduğu için"], "Birlikte taşıdıkları için", "destek"),
  },
  {
    theme: "Hayaller", icon: "💭", mission: "Hayal Atölyesi", skill: "Yaratıcı düşünceyi cümlelerle ifade etme",
    words: [w("hayal", "💭", "ha", "yal"), w("ressam", "🎨", "res", "sam"), w("mucit", "💡", "mu", "cit"), w("yolculuk", "🧭", "yol", "cu", "luk"), w("cesaret", "🦁", "ce", "sa", "ret")],
    sentences: [s("Mucit yeni bir araç tasarladı."), s("Ada hayalini renklerle çizdi.")],
    story: t("Uçan Bisiklet", "🚲", "Efe uçan bir bisiklet hayal etti. Kanatlarını ve düğmelerini kâğıda çizdi. Sonra tasarımını arkadaşlarına heyecanla anlattı.", "Efe tasarımını ne yaptı?", ["Arkadaşlarına anlattı", "Çöpe attı", "Sakladı"], "Arkadaşlarına anlattı", "hayal"),
  },
  {
    theme: "Okuma Ustalığı", icon: "🏆", mission: "Büyük Final", skill: "Okuma, anlama ve yazmayı birlikte kullanma",
    words: [w("kitap", "📘", "ki", "tap"), w("cümle", "💬", "cüm", "le"), w("öykü", "📖", "öy", "kü"), w("anlam", "🧠", "an", "lam"), w("başarı", "🏆", "ba", "şa", "rı")],
    sentences: [s("Her cümle yeni bir anlam taşıdı."), s("Minik okur kitabı akıcı okudu.")],
    story: t("Okuma Ustası", "🏆", "Minik okur bir ay boyunca her gün çalıştı. Zor kelimeleri hecelerine ayırdı, cümleleri tekrar okudu. Artık öyküleri daha iyi anlayıp kendi sözleriyle anlatabiliyordu.", "Minik okur zor kelimelerde ne yaptı?", ["Hecelerine ayırdı", "Atladı", "Kitabı kapattı"], "Hecelerine ayırdı", "başarı"),
  },
];

const EXTRA_WORDS: WordCard[][] = [
  [w("oda", "🛏️", "o", "da"), w("yatak", "🛏️", "ya", "tak"), w("lamba", "💡", "lam", "ba"), w("ayna", "🪞", "ay", "na"), w("balkon", "🏠", "bal", "kon")],
  [w("öğretmen", "🧑‍🏫", "öğ", "ret", "men"), w("öğrenci", "🧒", "öğ", "ren", "ci"), w("kitaplık", "📚", "ki", "tap", "lık"), w("matematik", "🔢", "ma", "te", "ma", "tik"), w("laboratuvar", "🔬", "la", "bo", "ra", "tu", "var")],
  [w("tohum", "🌰", "to", "hum"), w("çimen", "🌱", "çi", "men"), w("böcek", "🐞", "bö", "cek"), w("sulama", "💧", "su", "la", "ma"), w("bahçıvan", "🧑‍🌾", "bah", "çı", "van")],
  [w("arı", "🐝", "a", "rı"), w("at", "🐴", "at"), w("inek", "🐄", "i", "nek"), w("keçi", "🐐", "ke", "çi"), w("ördek", "🦆", "ör", "dek")],
  [w("üzüm", "🍇", "ü", "züm"), w("kavun", "🍈", "ka", "vun"), w("erik", "🫐", "e", "rik"), w("incir", "🫐", "in", "cir"), w("nar", "🍎", "nar")],
  [w("çatal", "🍴", "ça", "tal"), w("tencere", "🍲", "ten", "ce", "re"), w("peçete", "🧻", "pe", "çe", "te"), w("mutfak", "👩‍🍳", "mut", "fak"), w("kahvaltı", "🥐", "kah", "val", "tı")],
  [w("kaymak", "🛝", "kay", "mak"), w("koşmak", "🏃", "koş", "mak"), w("zıplamak", "🤸", "zıp", "la", "mak"), w("tırmanmak", "🧗", "tır", "man", "mak"), w("eğlence", "🎈", "eğ", "len", "ce")],
  [w("uçak", "✈️", "u", "çak"), w("kamyon", "🚚", "kam", "yon"), w("vapur", "⛴️", "va", "pur"), w("minibüs", "🚐", "mi", "ni", "büs"), w("helikopter", "🚁", "he", "li", "kop", "ter")],
  [w("rüzgâr", "💨", "rüz", "gâr"), w("gökkuşağı", "🌈", "gök", "ku", "şa", "ğı"), w("şimşek", "⚡", "şim", "şek"), w("fırtına", "🌪️", "fır", "tı", "na"), w("hava", "🌤️", "ha", "va")],
  [w("balina", "🐋", "ba", "li", "na"), w("yunus", "🐬", "yu", "nus"), w("yengeç", "🦀", "yen", "geç"), w("denizaltı", "🚤", "de", "niz", "al", "tı"), w("denizkızı", "🧜‍♀️", "de", "niz", "kı", "zı")],
  [w("ilkbahar", "🌸", "ilk", "ba", "har"), w("sonbahar", "🍂", "son", "ba", "har"), w("sıcaklık", "🌡️", "sı", "cak", "lık"), w("serinlik", "🍃", "se", "rin", "lik"), w("dondurucu", "🥶", "don", "du", "ru", "cu")],
  [w("turuncu", "🟠", "tu", "run", "cu"), w("lacivert", "🔵", "la", "ci", "vert"), w("pembe", "🩷", "pem", "be"), w("rengârenk", "🌈", "ren", "gâ", "renk"), w("boyamak", "🖌️", "bo", "ya", "mak")],
  [w("heyecan", "🤩", "he", "ye", "can"), w("mutluluk", "😄", "mut", "lu", "luk"), w("üzüntü", "😢", "ü", "zün", "tü"), w("sabırsız", "⌛", "sa", "bır", "sız"), w("rahatlamak", "😌", "ra", "hat", "la", "mak")],
  [w("dayanışma", "🤝", "da", "ya", "nış", "ma"), w("güvenmek", "🫶", "gü", "ven", "mek"), w("anlaşmak", "🙂", "an", "laş", "mak"), w("teşekkür", "💐", "te", "şek", "kür"), w("dürüstlük", "💎", "dü", "rüst", "lük")],
  [w("temizlenmek", "🫧", "te", "miz", "len", "mek"), w("beslenme", "🥗", "bes", "len", "me"), w("dinlenmek", "🛌", "din", "len", "mek"), w("egzersiz", "🏃", "eg", "zer", "siz"), w("hijyen", "🧼", "hij", "yen")],
  [w("antrenman", "🏋️", "ant", "ren", "man"), w("basketbol", "🏀", "bas", "ket", "bol"), w("voleybol", "🏐", "vo", "ley", "bol"), w("jimnastik", "🤸", "jim", "nas", "tik"), w("şampiyona", "🏆", "şam", "pi", "yo", "na")],
  [w("melodi", "🎼", "me", "lo", "di"), w("orkestra", "🎻", "or", "kes", "tra"), w("mikrofon", "🎙️", "mik", "ro", "fon"), w("piyanist", "🎹", "pi", "ya", "nist"), w("dinleyici", "🎧", "din", "le", "yi", "ci")],
  [w("mühendis", "🧑‍💻", "mü", "hen", "dis"), w("itfaiyeci", "🧑‍🚒", "it", "fa", "i", "ye", "ci"), w("kütüphaneci", "🧑‍💼", "kü", "tüp", "ha", "ne", "ci"), w("veteriner", "🧑‍⚕️", "ve", "te", "ri", "ner"), w("araştırmacı", "🔬", "a", "raş", "tır", "ma", "cı")],
  [w("kaplumbağa", "🐢", "kap", "lum", "ba", "ğa"), w("ağaçkakan", "🐦", "a", "ğaç", "ka", "kan"), w("baykuş", "🦉", "bay", "kuş"), w("gölgelik", "🌳", "göl", "ge", "lik"), w("yabani", "🦌", "ya", "ba", "ni")],
  [w("teleskop", "🔭", "te", "les", "kop"), w("gökyüzü", "🌌", "gök", "yü", "zü"), w("yolculuk", "🧭", "yol", "cu", "luk"), w("yerçekimi", "🪐", "yer", "çe", "ki", "mi"), w("galaksi", "🌌", "ga", "lak", "si")],
  [w("yenilenebilir", "🌿", "ye", "ni", "le", "ne", "bi", "lir"), w("sürdürülebilir", "♻️", "sür", "dü", "rü", "le", "bi", "lir"), w("atık", "🗑️", "a", "tık"), w("ayrıştırmak", "🧺", "ay", "rış", "tır", "mak"), w("tasarruf", "💧", "ta", "sar", "ruf")],
  [w("dakikalar", "⏱️", "da", "ki", "ka", "lar"), w("zamanlayıcı", "⏲️", "za", "man", "la", "yı", "cı"), w("hatırlatıcı", "🔔", "ha", "tır", "la", "tı", "cı"), w("günümüzde", "📆", "gü", "nü", "müz", "de"), w("planlamak", "📝", "plan", "la", "mak")],
  [w("belediye", "🏛️", "be", "le", "di", "ye"), w("kütüphane", "📚", "kü", "tüp", "ha", "ne"), w("hastane", "🏥", "has", "ta", "ne"), w("kalabalık", "👥", "ka", "la", "ba", "lık"), w("meydandaki", "⛲", "mey", "dan", "da", "ki")],
  [w("biçerdöver", "🚜", "bi", "çer", "dö", "ver"), w("değirmen", "⚙️", "de", "ğir", "men"), w("hayvancılık", "🐄", "hay", "van", "cı", "lık"), w("geleneksel", "🧺", "ge", "le", "nek", "sel"), w("misafirperver", "🤗", "mi", "sa", "fir", "per", "ver")],
  [w("gözlemlemek", "👀", "göz", "lem", "le", "mek"), w("laboratuvar", "🥼", "la", "bo", "ra", "tu", "var"), w("mikroskop", "🔬", "mik", "ros", "kop"), w("araştırma", "📋", "a", "raş", "tır", "ma"), w("karşılaştırma", "⚖️", "kar", "şı", "laş", "tır", "ma")],
  [w("misafirperverlik", "🤗", "mi", "sa", "fir", "per", "ver", "lik"), w("gelenekler", "🧿", "ge", "le", "nek", "ler"), w("hikâyecilik", "📖", "hi", "kâ", "ye", "ci", "lik"), w("yöresel", "🪡", "yö", "re", "sel"), w("dayanışma", "🤝", "da", "ya", "nış", "ma")],
  [w("sorumluluklarımız", "🫡", "so", "rum", "lu", "luk", "la", "rı", "mız"), w("düşüncelerimiz", "💭", "dü", "şün", "ce", "le", "ri", "miz"), w("özgürlük", "🕊️", "öz", "gür", "lük"), w("katılabilmek", "🙋", "ka", "tı", "la", "bil", "mek"), w("eşitlik", "⚖️", "e", "şit", "lik")],
  [w("dayanışmayla", "🤝", "da", "ya", "nış", "may", "la"), w("paylaşabilmek", "🎁", "pay", "la", "şa", "bil", "mek"), w("desteklemek", "💪", "des", "tek", "le", "mek"), w("komşuluk", "🏘️", "kom", "şu", "luk"), w("yardımlaşmak", "🤲", "yar", "dım", "laş", "mak")],
  [w("hayalperest", "💭", "ha", "yal", "pe", "rest"), w("tasarlamak", "📐", "ta", "sar", "la", "mak"), w("gerçekleştirmek", "✅", "ger", "çek", "leş", "tir", "mek"), w("başarabilmek", "🏆", "ba", "şa", "ra", "bil", "mek"), w("yaratıcılık", "🎨", "ya", "ra", "tı", "cı", "lık")],
  [w("okuduğunu", "📖", "o", "ku", "du", "ğu", "nu"), w("anlayabilmek", "🧠", "an", "la", "ya", "bil", "mek"), w("akıcılık", "🌊", "a", "kı", "cı", "lık"), w("değerlendirme", "📋", "de", "ğer", "len", "dir", "me"), w("özgüvenli", "🌟", "öz", "gü", "ven", "li")],
];

const DAY_TWO_LATER_WORDS: WordCard[] = [
  w("bilgi", "💡", "bil", "gi"),
  w("ödev", "📝", "ö", "dev"),
  w("cevap", "🙋", "ce", "vap"),
  w("sınıf", "🏫", "sı", "nıf"),
  w("başarı", "🏆", "ba", "şa", "rı"),
  w("deneyim", "🧪", "de", "ne", "yim"),
  w("çalışkan", "🌟", "ça", "lış", "kan"),
  w("etkinlik", "🎯", "et", "kin", "lik"),
  w("araştırma", "🔎", "a", "raş", "tır", "ma"),
  w("bilgisayar", "💻", "bil", "gi", "sa", "yar"),
  w("kırtasiye", "✏️", "kır", "ta", "si", "ye"),
  w("sorumluluk", "🤲", "so", "rum", "lu", "luk"),
  w("öğretmenimiz", "🧑‍🏫", "öğ", "ret", "me", "ni", "miz"),
  w("kütüphaneci", "📚", "kü", "tüp", "ha", "ne", "ci"),
  w("değerlendirme", "📋", "de", "ğer", "len", "dir", "me"),
  w("matematikçi", "🔢", "ma", "te", "ma", "tik", "çi"),
];

const DAY_TWO_NEW_EASY_WORDS: WordCard[] = [
  w("ders", "🔔", "ders"),
  w("zil", "🔔", "zil"),
  w("resim", "🖼️", "re", "sim"),
  w("sayfa", "📄", "say", "fa"),
  w("sözlük", "📕", "söz", "lük"),
  w("dolap", "🗄️", "do", "lap"),
  w("makas", "✂️", "ma", "kas"),
  w("oyun", "🎲", "o", "yun"),
  w("müzik", "🎵", "mü", "zik"),
  w("çizgi", "🖍️", "çiz", "gi"),
];

const DAY_TWO_NEW_MEDIUM_WORDS: WordCard[] = [
  w("teneffüs", "🏃", "te", "nef", "füs"),
  w("harita", "🗺️", "ha", "ri", "ta"),
  w("yazıcı", "🖨️", "ya", "zı", "cı"),
  w("okumak", "📖", "o", "ku", "mak"),
  w("anlamak", "💭", "an", "la", "mak"),
  w("öğrenmek", "💡", "öğ", "ren", "mek"),
  w("beceri", "🎯", "be", "ce", "ri"),
  w("dikkatli", "👀", "dik", "kat", "li"),
  w("planlama", "📅", "plan", "la", "ma"),
  w("yardımcı", "🤝", "yar", "dım", "cı"),
];

const DAY_TWO_NEW_HARD_WORDS: WordCard[] = [
  w("okuyabilmek", "📚", "o", "ku", "ya", "bil", "mek"),
  w("anlayabilmek", "🧠", "an", "la", "ya", "bil", "mek"),
  w("hatırlamak", "💭", "ha", "tır", "la", "mak"),
  w("karşılaştırma", "⚖️", "kar", "şı", "laş", "tır", "ma"),
  w("gözlemlemek", "🔭", "göz", "lem", "le", "mek"),
  w("hazırlanmak", "🎒", "ha", "zır", "lan", "mak"),
  w("paylaşabilmek", "🎁", "pay", "la", "şa", "bil", "mek"),
  w("sınıflandırma", "🗂️", "sı", "nıf", "lan", "dır", "ma"),
  w("cesaretlenmek", "🦁", "ce", "sa", "ret", "len", "mek"),
  w("çözümlemek", "🧩", "çö", "züm", "le", "mek"),
];

const DAY_TWO_NEW_WORDS: WordCard[] = DAY_TWO_NEW_EASY_WORDS.flatMap((easyWord, index) => [
  easyWord,
  DAY_TWO_NEW_MEDIUM_WORDS[index],
  DAY_TWO_NEW_HARD_WORDS[index],
]);

const DAY_TWO_LATER_SENTENCES: SentenceCard[] = [
  s("Çalışkan öğrenci ödevini dikkatlice tamamladı."),
  s("Kütüphaneci araştırma kitabını bulmamıza yardım etti."),
  s("Öğretmenimiz bilgisayarda eğlenceli bir etkinlik açtı."),
  s("Çocuklar laboratuvarda yeni bir deneyim kazandı."),
  s("Her öğrenci sınıftaki sorumluluğunu yerine getirdi."),
  s("Matematikçi zor sorunun cevabını adım adım anlattı."),
  s("Değerlendirme sonunda bütün öğrenciler başarı kazandı."),
  s("Ece kırtasiyeden renkli bir araştırma defteri aldı."),
];

const DAY_TWO_READING_STORIES: StoryCard[] = [
  t("Kütüphanedeki İz", "📚", "Ece ve Mert kütüphaneciye yeni araştırma kitaplarını sordu. Kütüphaneci bilgisayardan raf numarasını buldu. Çocuklar kitabı dikkatlice okuyup önemli bilgileri defterlerine yazdı.", "Çocuklar önemli bilgileri nereye yazdı?", ["Defterlerine", "Tahtaya", "Duvara"], "Defterlerine", "kütüphaneci"),
  t("Renk Değiştiren Su", "🧪", "Öğretmenimiz laboratuvarda güvenli bir deney hazırladı. Öğrenciler suya renkli damlalar ekledi. İki renk karışınca suyun rengi değişti ve herkes gözlemini sırayla anlattı.", "Suyun rengi neden değişti?", ["İki renk karıştığı için", "Bardak kırıldığı için", "Su donduğu için"], "İki renk karıştığı için", "öğretmenimiz"),
  t("Sınıfın Sorumluluğu", "🤲", "Sınıfta herkesin küçük bir sorumluluğu vardı. Ada kitaplığı düzenledi, Mert tahtayı sildi, Ece de etkinlik kâğıtlarını dağıttı. Birlikte çalışınca sınıf kısa sürede hazır oldu.", "Sınıf neden kısa sürede hazır oldu?", ["Herkes birlikte çalıştığı için", "Ders iptal olduğu için", "Kimse gelmediği için"], "Herkes birlikte çalıştığı için", "sorumluluk"),
];

export const DAY_TWO_INTERLUDE_STORY: StoryCard = t(
  "Kütüphanedeki Gizli Not",
  "🗝️",
  "Ada, ders bitince kütüphaneye gitti. Kütüphaneci ona hayvanlar hakkında bir araştırma kitabı verdi. Ada kitabın arasında küçük, renkli bir not buldu. Notta, ‘Bilginin hazinesini bulmak istiyorsan üçüncü raftaki kırmızı kitabı aç.’ yazıyordu. Ada heyecanlandı ama önce kitabı dikkatlice yerine koydu. Sonra üçüncü rafa gidip kırmızı kitabı buldu. Kitabın içinden altın çıkmadı; farklı ülkeler, ilginç hayvanlar ve şaşırtıcı deneyler hakkında bilgiler çıktı. Ada gerçek hazinenin öğrenmek olduğunu anladı. Ertesi gün arkadaşlarına yeni öğrendiği bilgileri anlattı.",
  "Ada gerçek hazinenin ne olduğunu anladı?",
  ["Öğrenmek", "Altın bulmak", "Kitap saklamak"],
  "Öğrenmek",
  "araştırma",
);

export const DAILY_PACKS: DailyPack[] = BASE_PACKS.map((pack, index) => ({
  ...pack,
  words: [...pack.words, ...EXTRA_WORDS[index]],
}));

export function packForDay(day: number): DailyPack {
  return DAILY_PACKS[Math.min(30, Math.max(1, day)) - 1];
}

export function packForLesson(day: number, lessonIndex: number): DailyPack {
  const pack = packForDay(day);
  if (day !== 2 || lessonIndex === 0) return pack;
  return {
    ...pack,
    mission: "Okulun Büyük Keşfi",
    skill: "Kolay, orta ve zor seviyelerdeki 56 kelimelik havuzu akıcı okuma",
    words: [...DAY_TWO_NEW_WORDS, ...DAY_TWO_LATER_WORDS, ...pack.words],
    sentences: [...pack.sentences, ...DAY_TWO_LATER_SENTENCES],
    stories: [pack.story, ...DAY_TWO_READING_STORIES],
  };
}
