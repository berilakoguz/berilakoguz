export type Category = {
  name: string;
  slug: string;
  description: string;
  icon: "dog" | "cat" | "bird" | "fish" | "rabbit" | "sparkles";
  accent: string;
  image: string;
  objectPosition: string;
  count: number;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  rating: number;
  stock: "Stokta" | "Az kaldı";
  image: string;
  objectPosition: string;
};

export type Campaign = {
  title: string;
  slug: string;
  description: string;
  eyebrow: string;
  tone: "leaf" | "aqua" | "coral";
  discountLabel: string;
  discount:
    | { type: "percentage"; value: number }
    | { type: "buyXPayY"; buy: number; pay: number };
  categorySlugs: string[];
  productIds?: string[];
  validUntil: string;
};

export type BlogPost = {
  title: string;
  slug: string;
  date: string;
  readTime: string;
  excerpt: string;
  href: string;
  image: string;
  content: string[];
  tips: string[];
};

export const storeInfo = {
  name: "Pozitif Petshop ",
  shortName: "Pozitif Petshop",
  tagline: "Alanya'da evcil dostlar için premium mama, aksesuar ve bakım deneyimi.",
  phone: "Demo",
  whatsapp: "",
  email: "shop@example.com" ,
  address: "Alanya, Antalya",
  hours: "Haftanın 7 günü 09:30 - 21:00",
  freeDelivery: "Alanya içi 1000 TL ve üzeri ücretsiz servis",
  mapsUrl: "#"
};

export const navigation = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Ürünler", href: "/urunler" },
  { label: "Kategoriler", href: "/#kategoriler" },
  { label: "Markalar", href: "/markalar" },
  { label: "Kampanyalar", href: "/kampanyalar" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" }
];

export const categories: Category[] = [
  {
    name: "Köpek",
    slug: "kopek",
    description: "Irka, yaşa ve hassasiyetlere göre mama, ödül ve bakım.",
    icon: "dog",
    accent: "#1f7a3d",
    image: "/images/product-assortment.png",
    objectPosition: "18% 8%",
    count: 126
  },
  {
    name: "Kedi",
    slug: "kedi",
    description: "Sterilised, yavru, hassas sindirim ve tüy topağı çözümleri.",
    icon: "cat",
    accent: "#635e5d4b",
    image: "/images/product-assortment.png",
    objectPosition: "78% 14%",
    count: 142
  },
  {
    name: "Kuş",
    slug: "kus",
    description: "Yem, vitamin, kraker, oyuncak ve kafes ekipmanları.",
    icon: "bird",
    accent: "#ffc507",
    image: "/images/product-assortment.png",
    objectPosition: "50% 33%",
    count: 54
  },
  {
    name: "Balık",
    slug: "akvaryum",
    description: "Balık yemi, dekor, filtre, bakım ve akvaryum aksesuarları.",
    icon: "fish",
    accent: "#1aa6a6",
    image: "/images/product-assortment.png",
    objectPosition: "23% 88%",
    count: 1
  },
  {
    name: "Kemirgen",
    slug: "kemirgen",
    description: "Hamster, tavşan ve guinea pig için doğal ürünler.",
    icon: "rabbit",
    accent: "#8d6e63",
    image: "/images/product-assortment.png",
    objectPosition: "78% 88%",
    count: 3
  },
  {
    name: "Fırsat Ürünleri",
    slug: "kampanyalar",
    description: "Tüy, pati, deri, ağız ve hijyen bakımı için seçili ürünler.",
    icon: "sparkles",
    accent: "#6c63ff",
    image: "/images/product-assortment.png",
    objectPosition: "80% 10%",
    count: 49
  }
];

export const brands = [
  "Acana",
  "Advance",
  "Animonda",
  "Beaphar",
  "BONNİE",
  "Brit Care",
  "Catit",
  "Cute Faces",
  "Daisy Premium Pet",
  "Decent",
  "Eastland",
  "Felicia",
  "Forlance",
  "Gold Wings",
  "Gourmet Gold",
  "Hill's Science Plan",
  "Liva",
  "Me-O",
  "Miamor",
  "Mito",
  "N&D",
  "Pro Plan",
  "Reflex",
  "Royal Canin",
  "Tetra",
  "Vitakraft"
];

const productList: Array<Product | undefined> = [
  {
    id: "royal-canin-mini-adult",
    name: "Royal Canin Mini Adult Köpek Maması",
    category: "kopek",
    brand: "Royal Canin",
    description: "Küçük ırk yetişkin köpekler için dengeli günlük beslenme.",
    price: 1050,
    oldPrice: 1550,
    badge: "Çok Satan",
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "50% 50%"
  },
    {
    id: "Cute-Faces-Yavru-Köpek" ,
    name: "Cute Faces Kuzu Parça Etli Soslu Yavru Köpek Konservesi 400 Gr",
    category: "kopek",
    brand: "Cute Faces",
    description: "Kuzu etli, soslu tam yaş mama. Yavru köpeklerin günlük beslenmesini destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "50% 50%"
  },
  {
  id: "Cute-Faces-Yetiskin-Kopek",
  name: "Cute Faces Kuzu Parça Etli Soslu Yetişkin Köpek Konservesi 400 Gr",
  category: "kopek",
  brand: "Cute Faces",
  description: "Kuzu etli, soslu tam yaş mama. Yetişkin köpeklerin günlük beslenmesini destekler.",
  price: 50,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Daisy-Premium-Pet-Yavru-Kopek",
  name: "Daisy Premium Pet Kuzu Etli Yavru Köpek Konservesi 415 Gr",
  category: "kopek",
  brand: "Daisy Premium Pet",
  description: "Yavru köpekler için kuzu etli, tam ve dengeli yaş mama.",
  price: 50,
  rating: 4.8,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Daisy-Premium-Pet-Yetiskin-Kopek",
  name: "Daisy Premium Pet Kuzu Etli Yetişkin Köpek Konservesi 415 Gr",
  category: "kopek",
  brand: "Daisy Premium Pet",
  description: "Yetişkin köpekler için kuzu etli, tam ve dengeli yaş mama.",
  price: 50,
  rating: 4.8,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Decent-Kuzu-Etli-Acik-1kg",
  name: "Decent Kuzu Etli Köpek Maması Açık 1 Kg",
  category: "kopek",
  brand: "Decent",
  description: "Köpekler için kuzu etli, tam ve dengeli kuru mama.",
  price: 120,
  rating: 4.7,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Forlance-Yavru-Kopek-15kg",
  name: "Forlance Yavru Köpek Maması Kuzu Etli 15 Kg",
  category: "kopek",
  brand: "Forlance",
  description: "Yavru köpekler için kuzu etli, tam ve dengeli kuru mama.",
  price: 0,
  rating: 4.8,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Forlance-Yavru-Kucuk-Irk-Acik-1kg",
  name: "Forlance Yavru ve Küçük Irk Köpek Maması Açık 1 Kg",
  category: "kopek",
  brand: "Forlance",
  description: "Yavru ve küçük ırklar için tam ve dengeli kuru mama.",
  price: 0,
  rating: 4.8,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Liva-Yavru-Kopek-15kg",
  name: "Liva Kuzu Etli Yavru Köpek Maması 15 Kg",
  category: "kopek",
  brand: "Liva",
  description: "Yavru köpekler için kuzu etli, tam ve dengeli kuru mama.",
  price: 0,
  rating: 4.8,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "Liva-Yetiskin-Kopek-15kg",
  name: "Liva Kuzu Etli Yetişkin Köpek Maması 15 Kg",
  category: "kopek",
  brand: "Liva",
  description: "Yetişkin köpekler için kuzu etli, tam ve dengeli kuru mama.",
  price: 0,
  rating: 4.8,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Ordek-Balkabagi-Kopek-Konservesi-140gr",
  name: "N&D Ördek & Balkabağı Köpek Konservesi 140 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için ördek etli, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Ringa-Baligi-Karides-Kopek-Konservesi-140gr",
  name: "N&D Ringa Balığı & Karides Köpek Konservesi 140 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için ringa balıklı, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Ringa-Baligi-Karides-Yas-Mama-140gr",
  name: "N&D Ringa Balığı & Karides Yaş Mama 140 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için ringa balıklı, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Skin-Coat-Geyik-Etli-Yas-Mama-140gr",
  name: "N&D Skin&Coat Geyik Etli Yaş Mama 140 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için geyik etli, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Tavuk-Nar-Kopek-Konservesi-140gr",
  name: "N&D Tavuk & Nar Köpek Konservesi 140 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için tavuk etli, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Tavuk-Balkabagi-Nar-Yavru-Kopek-Yas-Mama-140gr",
  name: "N&D Tavuk, Balkabağı & Nar Yavru Köpek Yaş Mama 140 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Yavru köpekler için tavuk etli, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Dusuk-Tahilli-Kuzulu-Yabanmersinli-Kucuk-Irk-Yavru-25kg",
  name: "N&D Düşük Tahıllı Kuzulu ve Yabanmersinli Küçük Irk Yavru Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yavru köpekler için kuzulu, tam ve dengeli kuru mama.",
  price: 1500,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Dusuk-Tahilli-Kuzulu-Yabanmersinli-Kucuk-Irk-Yetiskin-25kg",
  name: "N&D Düşük Tahıllı Kuzulu ve Yabanmersinli Küçük Irk Yetişkin Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yetişkin köpekler için kuzulu, tam ve dengeli kuru mama.",
  price: 1500,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Dusuk-Tahilli-Kuzulu-Yabanmersinli-Orta-Buyuk-Irk-25kg",
  name: "N&D Düşük Tahıllı Kuzulu ve Yabanmersinli Orta ve Büyük Irk Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yetişkin köpekler için kuzulu, tam ve dengeli kuru mama.",
  price: 1500,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Dusuk-Tahilli-Tavuklu-Narli-Kucuk-Irk-25kg",
  name: "N&D Düşük Tahıllı Tavuklu ve Narlı Küçük Irk Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Küçük ırk köpekler için tam ve dengeli kuru mama.",
  price: 1500,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Alabalik-Somon-Baligi-Kopek-Konservesi-285gr",
  name: "N&D Alabalık & Somon Balığı Köpek Konservesi 285 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için alabalıklı, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Kuzu-Yabanmersini-Kopek-Konservesi-285gr",
  name: "N&D Kuzu & Yabanmersini Köpek Konservesi 285 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için kuzulu, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Geyik-Balkabagi-Kopek-Konservesi-285gr",
  name: "N&D Geyik & Balkabağı Köpek Konservesi 285 Gr",
  category: "kopek",
  brand: "N&D",
  description: "Köpekler için geyik etli, tam ve dengeli yaş mama.",
  price: 225,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Prime-Tahilsiz-Tavuk-Nar-Kucuk-Irk-Yavru-25kg",
  name: "N&D Prime Tahılsız Tavuk & Nar Küçük Irk Yavru Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yavru köpekler için tavuklu, tam ve dengeli kuru mama.",
  price: 1985,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Tahilsiz-Kuzu-Yabanmersinli-Kucuk-Irk-Yetiskin-25kg",
  name: "N&D Tahılsız Kuzu Yaban Mersinli Küçük Irk Yetişkin Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yetişkin köpekler için kuzulu, tam ve dengeli kuru mama.",
  price: 1985,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Tahilsiz-Kuzulu-Balkabakli-Kucuk-Irk-Yavru-25kg",
  name: "N&D Tahılsız Kuzulu Balkabaklı Küçük Irk Yavru Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yavru köpekler için kuzulu, tam ve dengeli kuru mama.",
  price: 1985,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
{
  id: "ND-Tahilsiz-Kuzulu-Balkabakli-Kucuk-Irk-Yetiskin-25kg",
  name: "N&D Tahılsız Kuzulu Balkabaklı Küçük Irk Yetişkin Köpek Maması 2,5 Kg",
  category: "kopek",
  brand: "N&D",
  description: "Yetişkin köpekler için kuzulu, tam ve dengeli kuru mama.",
  price: 1985,
  rating: 4.9,
  stock: "Stokta",
  image: "/images/product-assortment.png",
  objectPosition: "50% 50%"
},
  {
    id: "pro-plan-sterilised-salmon",
    name: "Pro Plan Sterilised Somonlu Kedi Maması",
    category: "kedi",
    brand: "Pro Plan",
    description: "Kısırlaştırılmış kediler için somonlu, yüksek proteinli formül.",
    price: 1000,
    oldPrice: 1699,
    badge: "Avantajlı",
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "50% 40%"
  },
  {
    id: "reflex-plus-lamb",
    name: "Reflex Plus Kuzu Etli Yetişkin Mama",
    category: "kopek",
    brand: "Reflex",
    description: "Hassas sindirimli yetişkin dostlar için kuzu etli lezzet.",
    price: 1149,
    badge: "Yeni",
    rating: 4.7,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "58% 40%"
  },
  {
    id: "tetramin-flakes",
    name: "TetraMin Tropical Flakes Balık Yemi",
    category: "akvaryum",
    brand: "Tetra",
    description: "Tropikal balıklar için dengeli pul yem karışımı.",
    price: 249,
    rating: 4.8,
    stock: "Az kaldı",
    image: "/images/product-assortment.png",
    objectPosition: "88% 47%"
  },
  {
    id: "Gold-Wings-Kanarya",
    name: "Gold Wings Classic Kanarya Yemi",
    category: "kus",
    brand: "Gold Wings",
    description: "Günlük aktiviteyi destekleyen ballı ve vitaminli ödül.",
    price: 89,
    badge: "3 al 2 öde",
    rating: 4.6,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "74% 54%"
  },
  {
    id: "catit-water-fountain",
    name: "Catit Sessiz Kedi Su Pınarı",
    category: "kedi",
    brand: "Catit",
    description: "Daha fazla su içmeyi teşvik eden sessiz filtre sistemi.",
    price: 899,
    oldPrice: 1099,
    rating: 4.9,
    stock: "Az kaldı",
    image: "/images/product-assortment.png",
    objectPosition: "88% 56%"
  },
  {
    id: "eastland-harness",
    name: "Eastland Ayarlanabilir Göğüs Tasması",
    category: "kopek",
    brand: "Eastland",
    description: "Günlük yürüyüşlerde konforlu, sağlam ve hafif tasarım.",
    price: 329,
    rating: 4.7,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "38% 88%"
  },
  {
    id: "beaphar-malt-paste",
    name: "Beaphar Malt Paste Tüy Yumağı Desteği",
    category: "bakim",
    brand: "Beaphar",
    description: "Kedilerde tüy yumağı oluşumuna karşı günlük destek.",
    price: 219,
    badge: "Bakım",
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }
  ,
  {
    id: "bonnie-chicken",
    name: "BONNİE Tavuk Etli Yetişkin Kedi Maması ",
    category: "kedi",
    brand: "BONNİE",
    description: "10 kg",
    price: 900,
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }
  ,
  {
    id: "felicia-salmon",
    name: "Felicia Tahılsız Sterilised Somonlu Yaş Kedi Maması ",
    category: "kedi",
    brand: "Felicia",
    description: "Felicia Tahılsız 85 gr Sterilised Somonlu Yaş Kedi Maması, kısırlaştırılmış yetişkin kediler için özel olarak geliştirilmiş, somonlu ve tahılsız tam yaş mamadır. Lezzetli içeriğiyle günlük beslenmeyi destekler ve hassas sindirime uygundur.",
    price: 45,
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }
  ,
  {
    id: " felicia-chicken",
    name: "Felicia Tahılsız 85 gr Sterilised Tavuklu Yaş Kedi Maması",
    category: "kedi",
    brand: " Felicia",
    description: "Felicia Tahılsız 85 gr Sterilised Tavuklu Yaş Kedi Maması, kısırlaştırılmış yetişkin kediler için özel olarak geliştirilmiş tam ve dengeli bir yaş mamadır. Tahılsız formülü ve lezzetli tavuk içeriğiyle günlük beslenmeyi destekler.",
    price: 45,
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }
  ,
  {
    id: "gourmet-gold-cifte-lezzet",
    name: "Gourmet Gold Çifte Lezzet Hindili ve Ördekli 85 gr Yaş Kedi Maması",
    category: "kedi",
    brand: "Gourmet Gold",
    description: "Gourmet Gold Çifte Lezzet Hindili ve Ördekli 85 gr, özenle hazırlanan hindi ve ördek etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }
   ,
  {
    id: "gourmet-gold-kiyilmis-sigir-etli",
    name: "Gourmet Gold Kıyılmış Sığır Etli Kedi Konservesi 85 gr",
    category: "kedi",
    brand: "Gourmet Gold",
    description: "Gourmet Gold Kıyılmış Sığır Etli Kedi Konservesi 85 gr, özenle seçilmiş sığır etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.8,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }
  ,{
    id: "Gourmet-Gold",
    name: "Gourmet Gold Çifte Lezzet Ciğerli&Tavşanlı Yaş Kedi Maması 85 g",
    category: "kedi",
    brand: "Gourmet Gold",
    description: "Gourmet Gold Çifte Lezzet Ciğerli & Tavşanlı 85 gr, ciğer ve tavşan etinin lezzetini bir araya getiren, yetişkin kediler için tam ve dengeli yaş mamadır. Günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  ,{
    id: "Gourmet-Gold-Kiyilmis-Tavuklu",
    name: "Gourmet Gold Kıyılmış Tavuklu Yaş Kedi Maması, Yetişkin, 85 g",
    category: "kedi",
    brand: "Gourmet Gold",
    description: "Gourmet Gold Kıyılmış Tavuklu Yaş Kedi Maması, Yetişkin, 85 g, özenle hazırlanan tavuk etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "Gourmet-Gold-Parca-Etli-ve-Soslu-Alabalik-ve-Sebzeli",
    name: "Gourmet Gold Parça Etli ve Soslu Alabalık ve Sebzeli 85 gr",
    category: "kedi",
    brand: "Gourmet Gold",
    description: "Gourmet Gold Parça Etli ve Soslu Alabalık ve Sebzeli 85 gr, özenle hazırlanan alabalık ve sebzelerle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },

  {
    id: "Gourmet-Gold-Kiyilmis-Hindili",
    name: "Gourmet Gold Kıyılmış Hindili 85 Gr",
    category: "kedi",
    brand: "Gourmet Gold",
    description: "Gourmet Gold Kıyılmış Hindili 85 Gr, özenle seçilmiş hindili etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
   {
    id: "HILL’S-SCIENCE-PLAN-Sensitive-Stomach-&-Skin-Adult-Cat-Food-with-Chicken",
    name: "HILL’S SCIENCE PLAN Sensitive Stomach & Skin Adult Cat Food with Chicken",
    category: "kedi",
    brand: "Hill's Science Plan",
    description: "HILL’S SCIENCE PLAN Sensitive Stomach & Skin Adult Cat Food with Chicken, özenle hazırlanan tavuk etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 1800,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
   {
    id: "HILL’S-Sterilised-Tavuklu-Kisirlastirilmis-Yetiskin-Kedi-Mamasi-1.5-KG",
    name: "Hill’s Sterilised Tavuklu Kısırlaştırılmış Yetişkin Kedi Maması 1.5 KG",
    category: "kedi",
    brand: "HILL’S SCIENCE PLAN",
    description: "Hill’s Sterilised Tavuklu Kısırlaştırılmış Yetişkin Kedi Maması 1.5 KG, özenle hazırlanan tavuk etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 1700,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "Hills-Science-Plan-Adult-Kisirlastirilmis-Kediler-Icin-Somon-Balikli-Kedi-Mamasi-1.5-Kg",
    name: "Hills Science Plan Adult Kısırlaştırılmış Kediler Için Somon Balıklı Kedi Maması -1,5 Kg",
    category: "kedi",
    brand: "HILL’S SCIENCE PLAN",
    description: "Hills Science Plan Adult Kısırlaştırılmış Kediler Için Somon Balıklı Kedi Maması -1,5 Kg, özenle hazırlanan tavuk etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 1800,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "50% 50%"
  },
  {
    id: " Me-o Ton Balığı ve Peynirli",
    name: "Me-o Ton Balığı ve Peynirli 80 gr.",
    category: "kedi",
    brand: "Me-O",
    description: "Me-o Ton Balığı ve Peynirli 80 gr., özenle hazırlanan ton balığı ve peynirle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: " Me-o Ton Balığı ve Sebzeli",
    name: "Me-o Ton Balığı ve Sebzeli 80 gr.",
    category: "kedi",
    brand: "Me-o",
    description: "Me-o Ton Balığı ve Sebzeli 80 gr., özenle hazırlanan ton balığı ve sebzelerle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: " Me-o Ton Balığı ve Tavuklu",
    name: "Me-o Ton Balığı ve Tavuklu 80 gr.",
    category: "kedi",
    brand: "Me-o",
    description: "Me-o Ton Balığı ve Tavuklu 80 gr., özenle hazırlanan ton balığı ve tavuk etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
   {
    id: "Me-o Ton Balıklı 80 gr.",
    name: "Me-o Ton Balıklı 80 gr.",
    category: "kedi",
    brand: "Me-o",
    description: "Me-o Ton Balıklı 80 gr., özenle hazırlanan ton balığıyla yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 50,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },{
    id: "Miamor VITALDRINK Ördekli Yetişkin Kedi Çorbası 135 ml",
    name: "Miamor VITALDRINK Ördekli Yetişkin Kedi Çorbası 135 ml",
    category: "kedi",
    brand: "Miamor",
    description: "Miamor VITALDRINK Ördekli Yetişkin Kedi Çorbası 135 ml, özenle hazırlanan ördük etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 90,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "MIAMOR VITALDRINK TAVUK ETLİ KEDİ ÇORBASI 135ML",
    name: "MIAMOR VITALDRINK TAVUK ETLİ KEDİ ÇORBASI 135ML",
    category: "kedi",
    brand: "Miamor",
    description: "MIAMOR VITALDRINK TAVUK ETLİ KEDİ ÇORBASI 135ML, özenle hazırlanan tavuk etiyle yetişkin kediler için tam ve dengeli yaş mamadır. Lezzetli formülüyle günlük beslenmeyi destekler.",
    price: 90,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "Mito Renkli Kedi maması Açık 1 kg",
    name: "Mito Renkli Kedi maması Açık 1 kg",
    category: "kedi",
    brand: "Mito",
    description: "15 kg lık ambalajlardan bölünerek hava almadan özenle paketlenmiş açık mama",
    price: 150,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "Mito Tavuklu Kedi maması Açık 1 kg",
    name: "Mito Tavuklu Kedi maması Açık 1 kg",
    category: "kedi",
    brand: "Mito",
    description: "15 kg lık ambalajlardan bölünerek hava almadan özenle paketlenmiş açık mama",
    price: 150,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: " N&D Geyik & Balkabağı Yaş Mama 80gr",
    name: "N&D Geyik & Balkabağı Yaş Mama 80gr",
    category: "kedi",
    brand: "N&D",
    description: "%35 geyik kol eti, tavuk fileto, tavuk budu, %5 balkabağı, balık yağı, hayvansal yağ, az haşlanmış pirinç, fruktooligosakkaritler (FOS), kondroitin sülfat, glukozamin, vitaminler ve mineraller.",
    price: 80,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "N&D Geyik-Kinoa yaş mama 80 gr",
    name: "N&D Geyik-Kinoa yaş mama 80 gr",
    category: "kedi",
    brand: "N&D",
    description:"N&D Geyik Etli ve Kinoalı Kedi Yaş Maması 80 Gr, yüksek kaliteli geyik eti ve besleyici kinoa ile hazırlanmış, yetişkin kediler için tam ve dengeli premium yaş mamadır.",
    price: 95,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "N&D Kuzu – yaban mersini yaş mama 80 gr",
    name: "N&D Kuzu – yaban mersini yaş mama 80 gr",
    category: "kedi",
    brand: "N&D",
    description: "N&D Kuzu Etli ve Yaban Mersinli Kedi Yaş Maması 80 Gr, yüksek kaliteli kuzu eti ve besleyici yaban mersini ile hazırlanmış, yetişkin kediler için tam ve dengeli premium yaş mamadır.",
    price: 95,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
  {
    id: "N&D Kuzu, balkabağı & yaban mersini 80gr",
    name: "N&D Kuzu, balkabağı & yaban mersini 80gr",
    category: "kedi",
    brand: "N&D",
    description: "kuzu budu (%50), kuzu karaciğeri, balkabağı (%5), yaban mersini (%4), balık yağı, hayvansal yağ, az haşlanmış pirinç, fruktooligosakkaritler, kondroitin sülfat, glukozamin, vitaminler, mineraller.",
    price: 95,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
   {
    id: "N&D NATURAL CHICKEN yaş mama 80gr",
    name: "N&D NATURAL CHICKEN yaş mama 80gr",
    category: "kedi",
    brand: "N&D",
    description: "N&D NATURAL CHICKEN yaş mama 80gr, yüksek kaliteli tavuk eti ve besleyici içeriklerle hazırlanmış, yetişkin kediler için tam ve dengeli premium yaş mamadır.",
    price: 95,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
   {
    id: "N&D Tavuk-Nar Yavru kedi yaş maması (kitten)",
    name: "N&D Tavuk-Nar Yavru kedi yaş maması (kitten)",
    category: "kedi",
    brand: "N&D",
    description: "N&D Tavuk-Nar Yavru kedi yaş maması (kitten), yüksek kaliteli tavuk eti ve besleyici içeriklerle hazırlanmış, yavru kediler için tam ve dengeli premium yaş mamadır.",
    price: 95,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "N&D Ton balığı & Karides Yaş Mama 80gr",
    name: "N&D Ton balığı & Karides Yaş Mama 80gr",
    category: "kedi",
    brand: "N&D",
    description: "Ton balığı (%65), karides (%5), balık yağı, hayvansal yağ, fruktooligosakkaritler (FOS), kondroitin sülfat, glukozamin, vitaminler ve mineraller.",
    price: 95,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "N&D Ton balığı & Somon Yaş Mama 80gr",
    name: "N&D Ton balığı & Somon Yaş Mama 80gr",
    category: "kedi",
    brand: "N&D",
    description: "Ton balığı (%60), somon filetosu (%10), balık yağı, hayvansal yağ, fruktooligosakkaritler (FOS), kondroitin sülfat, glukozamin, vitaminler ve mineraller.",
    price: 80,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "N&D Ton balığı, Sardalya & Karides YAŞ MAMA",
    name: "N&D Ton balığı, Sardalya & Karides YAŞ MAMA",
    category: "kedi",
    brand: "N&D",
    description: "Ton balığı (%55), sardalya (%10), karides (%5), balık yağı, hayvansal yağ, fruktooligosakkaritler (FOS), kondroitin sülfat, glukozamin, vitaminler ve mineraller.",
    price: 80,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "N&D Bal Kabaklı Bıldırcınlı Kedi Maması 1,5 kg",
    name: "N&D Bal Kabaklı Bıldırcınlı Kedi Maması 1,5 kg",
    category: "kedi",
    brand: "N&D",
    description: "Bıldırcın, balkabağı ve nar içeren, yetişkin kediler için tam ve dengeli mama. Ham protein %44, ham yağ %20, ham lif %1,8, nem %8, ham kül %8,7, kalsiyum %1,1, fosfor %0,9, magnezyum %0,09, Omega-6 %3,3, Omega-3 %0,9, DHA %0,5 ve EPA %0,3 içerir.",
    price: 1635,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "ND Balkabaklı Kuzu Etli Yaban Mersinli Tahılsız Kısır Kedi Maması 1.5 Kg",
    name: "N&DBalkabaklı Kuzu Etli Yaban Mersinli Tahılsız Kısır Kedi Maması 1.5 Kg",
    category: "kedi",
    brand: "N&D",
    description: "Kuzu, balkabağı ve yaban mersini içeren, yetişkin kısırlaştırılmış kediler için formüle edilmiş tam mama. Ham protein %46, ham yağ %11, ham lif %5,1, nem %8, ham kül %8,9, kalsiyum %1,2, fosfor %1, magnezyum %0,09, Omega-6 %2, Omega-3 %0,45, DHA %0,3 ve EPA %0,1 içerir.",
    price: 1635,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "ND Düşük Tahıllı Kuzulu Kedi Maması 1,5 KG",
    name: "ND Düşük Tahıllı Kuzulu Kedi Maması 1,5 KG",
    category: "kedi",
    brand: "N&D",
    description: "Yetişkin kediler için formüle edilmiş tam mama. Ham protein %36, ham yağ %20, ham lif %1,9, nem %8, ham kül %8,1, kalsiyum %1,1, fosfor %0,9, magnezyum %0,09, Omega-6 %3,4, Omega-3 %0,9, DHA %0,5 ve EPA %0,3 içerir.",
    price: 1165,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "ND Düşük Tahıllı Tavuklu ve Narlı Kısırlaştırılmış Kedi Maması 1,5 KG",
    name: "ND Düşük Tahıllı Tavuklu ve Narlı Kısırlaştırılmış Kedi Maması 1,5 KG",
    category: "kedi",
    brand: "N&D",
    description: "Yetişkin kısırlaştırılmış kediler için formüle edilmiş tam mama. Ham protein %38, ham yağ %10, ham lif %5,5, nem %8, ham kül %8,3, kalsiyum %1,1, fosfor %0,9, magnezyum %0,08, Omega-6 %1,8, Omega-3 %0,4, DHA %0,25 ve EPA %0,15 içerir.",
    price: 1165,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "ND Nd Ocean Tahılsız Ringa Balığı Ve Portakallı Kısır Kedi Maması 1.5 kg",
    name: "ND Nd Ocean Tahılsız Ringa Balığı Ve Portakallı Kısır Kedi Maması 1.5 kg",
    category: "kedi",
    brand: "N&D",
    description: "Ringa balığı ve portakal içeren, yetişkin kısırlaştırılmış kediler için formüle edilmiş tam mama. Ham protein %46, ham yağ %11, ham lif %5,1, nem %8, ham kül %8,9, kalsiyum %1, fosfor %0,9, magnezyum %0,08, Omega-6 %1,8, Omega-3 %0,6, DHA %0,35 ve EPA %0,15 içerir.",
    price: 1435,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "ND Ocean Morina, Balkabağı Karides & Kavun Kıtten 1,5 kg",
    name: "ND Ocean Morina, Balkabağı Karides & Kavun Kıtten 1,5 kg",
    category: "kedi",
    brand: "N&D",
    description: "Morina balığı, karides, balkabağı ve kavun içeren, yavru kediler ile gebe ve emziren dişi kediler için formüle edilmiş tam mama. Ham protein %44, ham yağ %20, ham lif %1,8, nem %8, ham kül %8,5, kalsiyum %1, fosfor %0,9, magnezyum %0,08, Omega-6 %3,1, Omega-3 %1,4, DHA %0,7 ve EPA %0,4 içerir.",
    price: 1435,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
    {
    id: "ND Prime Tahılsız Kuzulu Ve Yaban Mersinli Yetişkin Kedi Maması 1,5 Kg",
    name: "ND Prime Tahılsız Kuzulu Ve Yaban Mersinli Yetişkin Kedi Maması 1,5 Kg",
    category: "kedi",
    brand: "N&D",
    description: " Kuzu ve yaban mersini içeren, yetişkin kediler için formüle edilmiş tam mama. Ham protein %46, ham yağ %11, ham lif %5,1, nem %8, ham kül %8,9, kalsiyum %1, fosfor %0,9, magnezyum %0,08, Omega-6 %1,8, Omega-3 %0,6, DHA %0,35 ve EPA %0,15 içerir.",
    price: 1505,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
     {
    id: "ND Pumpkin Tahılsız Bıldırcın Etli Balkabaklı ve Narlı Kısırlaştırılmış Kedi Maması – 1.5 kg",
    name: "ND Pumpkin Tahılsız Bıldırcın Etli Balkabaklı ve Narlı Kısırlaştırılmış Kedi Maması – 1.5 kg",
    category: "kedi",
    brand: "N&D",
    description: "Bıldırcın, balkabağı ve nar içeren, yetişkin kısırlaştırılmış kediler için formüle edilmiş tam mama. Ham protein %46, ham yağ %11, ham lif %5,1, nem %8, ham kül %8,9, kalsiyum %1, fosfor %0,9, magnezyum %0,08, Omega-6 %1,8, Omega-3 %0,6, DHA %0,35 ve EPA %0,15 içerir.",
    price: 1635,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  }, 
      {
    id: "ND Tahılsız Bal Kabaklı Geyikli Kedi Maması 1,5 kg",
    name: "ND Tahılsız Bal Kabaklı Geyikli Kedi Maması 1,5 kg",
    category: "kedi",
    brand: "N&D",
    description: "Geyik, balkabağı ve elma içeren, yetişkin kediler için tam ve dengeli mama. Ham protein %42, ham yağ %20, ham lif %1,8, nem %8, ham kül %8,7, kalsiyum %1,1, fosfor %0,9, magnezyum %0,09, Omega-6 %3,4, Omega-3 %0,9, DHA %0,5 ve EPA %0,3 içerir.",
    price: 1635,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
        {
    id: "ND Tahılsız Bal Kabaklı Ördekli Kedi Maması 1,5 kg",
    name: "ND Tahılsız Bal Kabaklı Ördekli Kedi Maması 1,5 kg",
    category: "kedi",
    brand: "N&D",
    description: "Ördek, balkabağı ve kavun içeren, yetişkin kediler için formüle edilmiş tam mama. Ham protein %44, ham yağ %20, ham lif %1,8, nem %8, ham kül %8,7, kalsiyum %1,1, fosfor %0,9, magnezyum %0,09, Omega-6 %3,3, Omega-3 %0,9, DHA %0,5 ve EPA %0,3 içerir.",
    price: 1635,
    rating: 4.9,
    stock: "Stokta",
    image: "/images/product-assortment.png",
    objectPosition: "64% 60%"
  },
];

export const products: Product[] = productList.filter((product): product is Product => Boolean(product));

export const campaigns: Campaign[] = [
  {
    title: "Kedi ve köpek mamalarında hafta sonu fırsatı",
    slug: "hafta-sonu-mama-firsati",
    description: "Seçili premium mamalarda sepette ekstra indirim ve aynı gün servis.",
    eyebrow: "Hafta Sonu",
    tone: "leaf",
    discountLabel: "Sepette %10 avantaj",
    discount: { type: "percentage", value: 10 },
    categorySlugs: ["kedi", "kopek"],
    productIds: [
      "royal-canin-mini-adult",
      "pro-plan-sterilised-salmon",
      "reflex-plus-lamb",
      "bonnie-chicken"
    ],
    validUntil: "Pazar 22:00"
  },
  {
    title: "Akvaryum başlangıç setlerinde danışmanlık bizden",
    slug: "akvaryum-baslangic-firsati",
    description: "Filtre, yem, dekor ve bakım ürünlerini tek seferde doğru kurun.",
    eyebrow: "Akvaryum",
    tone: "aqua",
    discountLabel: "Set alışverişinde destek",
    discount: { type: "percentage", value: 8 },
    categorySlugs: ["akvaryum"],
    productIds: ["tetramin-flakes"],
    validUntil: "Stoklarla sınırlı"
  },
  {
    title: "Oyuncak ve ödül ürünlerinde 3 al 2 öde",
    slug: "oyuncak-odul-3-al-2-ode",
    description: "Enerji atan dostlar için seçili oyuncak ve ödül ürünleri.",
    eyebrow: "Oyun",
    tone: "coral",
    discountLabel: "3 al 2 öde",
    discount: { type: "buyXPayY", buy: 3, pay: 2 },
    categorySlugs: ["kus", "kemirgen", "bakim"],
    productIds: ["vitakraft-kracker", "eastland-harness", "beaphar-malt-paste"],
    validUntil: "Ay sonuna kadar"
  }
];

export const testimonials = [
  { name: "Demo 01", text: "Ürünleri kategoriye göre filtreledim." },
  { name: "Demo 02", text: "Sepette farklı boyları karşılaştırdım." },
  { name: "Demo 03", text: "Aradığım ürünü sohbet kutusunda tarif ettim." }
];

export const blogPosts: BlogPost[] = [
  {
    title: "Kedilerde mama değişimi nasıl yapılmalı?",
    slug: "kedilerde-mama-degisimi",
    date: "12 Haziran 2026",
    readTime: "5 dk",
    excerpt: "Ani geçişler yerine 7 günlük kontrollü planla sindirimi koruyun.",
    href: "/blog/kedilerde-mama-degisimi",
    image: "/images/product-assortment.png",
    content: [
      "Kedilerde mama değişimi hızlı yapılırsa sindirim sistemi zorlanabilir. Kusma, ishal, iştahsızlık veya gaz gibi sorunların en sık nedenlerinden biri yeni mamaya bir anda geçmektir.",
      "En sağlıklı yöntem, eski mama ile yeni mamayı 7 gün boyunca kademeli karıştırmaktır. İlk iki gün eski mamanın oranı yüksek tutulur, sonraki günlerde yeni mama yavaş yavaş artırılır.",
      "Kediniz hassas sindirimli, yaşlı, yavru veya kısırlaştırılmışsa geçiş süresini 10 güne kadar uzatabilirsiniz. Bu süreçte dışkı yapısını ve iştahı takip etmek önemlidir.",
      "Mama değişimi sırasında yeni ödül maması, yaş mama veya farklı takviye ürünleri eklememek daha doğru olur. Böylece olası bir reaksiyon olursa hangi üründen kaynaklandığını anlamak kolaylaşır."
    ],
    tips: [
      "1-2. gün: %75 eski mama, %25 yeni mama",
      "3-4. gün: %50 eski mama, %50 yeni mama",
      "5-6. gün: %25 eski mama, %75 yeni mama",
      "7. gün: tamamen yeni mama"
    ]
  },
  {
    title: "Yaz aylarında köpek patisi bakımı",
    slug: "yaz-aylarinda-kopek-patisi-bakimi",
    date: "04 Haziran 2026",
    readTime: "4 dk",
    excerpt: "Alanya sıcaklarında yürüyüş saatleri ve pati kremi seçimi önem kazanır.",
    href: "/blog/yaz-aylarinda-kopek-patisi-bakimi",
    image: "/images/product-assortment.png",
    content: [
      "Yaz aylarında asfalt, taş zemin ve kaldırım yüzeyleri hava sıcaklığından çok daha fazla ısınabilir. Bu yüzeyler köpeklerin pati yastıklarında yanık, kuruluk ve çatlak oluşturabilir.",
      "Yürüyüşleri sabah erken saatlere veya akşam serinliğine almak pati sağlığını korumanın en pratik yoludur. Öğle saatlerinde kısa tuvalet molaları dışında uzun yürüyüşten kaçınmak gerekir.",
      "Yürüyüşten sonra patileri kontrol etmek, aralara kaçan taş veya dikenleri temizlemek ve gerekirse pati balmı kullanmak koruyucu bakım sağlar.",
      "Köpeğiniz yürürken aniden duruyor, patisini yalıyor veya topallıyorsa sıcak zemin ya da küçük bir kesik ihtimalini kontrol edin."
    ],
    tips: [
      "Elinizin tersini zeminde 5 saniye tutamıyorsanız yürüyüş için zemin çok sıcaktır.",
      "Yürüyüş sonrası patileri ılık suyla temizleyip kurulayın.",
      "Çatlak pati görünümünde nemlendirici pati balmı kullanın.",
      "Sıcak havada su molalarını artırın."
    ]
  },
  {
    title: "Yeni akvaryumda ilk 14 gün",
    slug: "yeni-akvaryumda-ilk-14-gun",
    date: "24 Mayıs 2026",
    readTime: "6 dk",
    excerpt: "Su dengesi, yemleme ve filtre düzeni için pratik başlangıç rehberi.",
    href: "/blog/yeni-akvaryumda-ilk-14-gun",
    image: "/images/product-assortment.png",
    content: [
      "Yeni kurulan akvaryumlarda ilk 14 gün su dengesinin oturması için kritik dönemdir. Filtre, bakteri döngüsü ve yemleme düzeni doğru kurulmazsa balıklar strese girebilir.",
      "Akvaryumu kurduktan sonra filtreyi sürekli çalışır durumda bırakmak gerekir. Filtrenin sık sık kapatılması yararlı bakterilerin çoğalmasını zorlaştırır.",
      "İlk günlerde fazla yem vermek suyu hızlı bozar. Balıkların birkaç dakika içinde tüketebileceği kadar az yem kullanmak daha güvenlidir.",
      "Balık eklemesini aceleye getirmemek, su hazırlayıcı ve bakteri kültürü gibi destek ürünlerini doğru dozda kullanmak başlangıcı çok daha sağlıklı yapar."
    ],
    tips: [
      "Filtreyi 24 saat sürekli çalıştırın.",
      "İlk hafta az yem verin, dipte yem bırakmayın.",
      "Ani ve büyük su değişimlerinden kaçının.",
      "Yeni balıkları akvaryum suyuna yavaş alıştırın."
    ]
  }
];

export const stats = [
  { value: "7/24", label: "WhatsApp destek" },
  { value: "500 TL+", label: "Ücretsiz servis" },
  { value: "12+", label: "Premium marka" },
  { value: "470+", label: "Seçili ürün" }
];
