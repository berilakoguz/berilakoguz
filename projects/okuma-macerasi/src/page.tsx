
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { DAILY_PACKS, DAY_TWO_INTERLUDE_STORY, packForDay, packForLesson, type DailyPack, type SentenceCard, type StoryCard, type WordCard } from "./daily-content";
import { lessonPack, mathQuiz, mathTopic, languageQuiz, lifeQuiz, SOUND_GROUPS, type Grade } from "./curriculum";
import { GradePicker, CurriculumQuiz, CurriculumGuide } from "./curriculum-games";

type View = "home" | "lesson" | "storytime" | "break" | "rewards" | "parent";
type LessonKind = "syllable" | "picture" | "sentence" | "story";
type ActivityKind = LessonKind | "missing" | "firstLetter" | "listenWrite" | "cloze" | "memory" | "language" | "life" | "curriculumMath" | "mathCount" | "mathCompare" | "mathEquation" | "mathProblem";

type Progress = {
  childName: string;
  currentDay: number;
  stars: number;
  streak: number;
  lessonDone: Record<string, boolean>;
  dayScores: Record<string, number>;
  rewards: string[];
  equipped: Record<string, string>;
};

type RewardSlot = "head" | "eyes" | "ears" | "neck" | "outfit" | "shoes" | "bag" | "wrist" | "makeup" | "friend";
type RewardItem = { id: string; emoji: string; name: string; cost: number; slot: RewardSlot; category: string };

const EMPTY_PROGRESS: Progress = {
  childName: "Minik Okur",
  currentDay: 1,
  stars: 0,
  streak: 0,
  lessonDone: {},
  dayScores: {},
  rewards: [],
  equipped: {},
};

const LESSONS: { kind: LessonKind; title: string; subtitle: string; icon: string; color: string }[] = [
  { kind: "syllable", title: "Hece Treni", subtitle: "Sesleri birleştir, kelimeyi kur", icon: "🚂", color: "orange" },
  { kind: "picture", title: "Resmini Bul", subtitle: "Kelimeyi oku, doğru resmi yakala", icon: "🖼️", color: "sky" },
  { kind: "sentence", title: "Cümle Ustası", subtitle: "Kelimeleri sırala, üç kez oku", icon: "🧩", color: "violet" },
  { kind: "story", title: "Matematik Macerası", subtitle: "Say, karşılaştır, işlem yap ve problemi çöz", icon: "➕", color: "green" },
];

const ACTIVITY_INFO: Record<ActivityKind, { label: string; note: string; icon: string }> = {
  syllable: { label: "Hece Treni", note: "Heceleri sıraya koy ve kelimeyi sesli oku.", icon: "🚂" },
  picture: { label: "Resmini Bul", note: "Kelimeyi okuyup doğru görselle eşleştir.", icon: "🖼️" },
  sentence: { label: "Cümle Ustası", note: "Sözcükleri sırala ve cümleyi akıcı oku.", icon: "🧩" },
  story: { label: "Öykü Dedektifi", note: "Metni oku, soruyu çöz ve kelimeyi yaz.", icon: "🔎" },
  language: { label: "Sözcük Dedektifi", note: "İpuçlarını dinle, sözcüklerin ve cümlelerin anlamını keşfet.", icon: "💬" },
  life: { label: "Yaşam Kaşifi", note: "Günlük bir durumu düşün ve çözümünü bul.", icon: "🌱" },
  curriculumMath: { label: "Matematik Atölyesi", note: "Nesnelerle düşün, işlemleri çöz ve cevabının nedenini öğren.", icon: "🔢" },
  missing: { label: "Kayıp Hece", note: "Kelimedeki eksik heceyi bulup yerine koy.", icon: "🕵️" },
  firstLetter: { label: "İlk Harf Avı", note: "Resme bakıp kelimenin ilk harfini yakala.", icon: "🔤" },
  listenWrite: { label: "Duy ve Yaz", note: "Kelimeyi dinle, yaz ve sesli olarak tekrar et.", icon: "🎧" },
  cloze: { label: "Cümle Tamircisi", note: "Cümledeki boşluğu doğru sözcükle tamamla.", icon: "🛠️" },
  memory: { label: "Hece Eşleştir", note: "Sözcüğü oku ve hecelerine ayrılmış biçimiyle eşleştir.", icon: "🧠" },
  mathCount: { label: "Sayı Bahçesi", note: "Nesneleri dikkatle say ve doğru sayıyı bul.", icon: "🔢" },
  mathCompare: { label: "Sayı Terazisi", note: "Sayıları karşılaştır; büyük, küçük veya eşit olanı seç.", icon: "⚖️" },
  mathEquation: { label: "İşlem Roketi", note: "Toplama ve çıkarma işlemlerini zihninden çöz.", icon: "🚀" },
  mathProblem: { label: "Problem Dedektifi", note: "Kısa problemi oku ve doğru işlemi kur.", icon: "🧮" },
};

const WORD_LESSON_FLOWS: ActivityKind[][] = [
  ["syllable", "missing", "firstLetter", "listenWrite"],
  ["missing", "listenWrite", "firstLetter", "syllable"],
  ["firstLetter", "syllable", "listenWrite", "missing"],
  ["listenWrite", "firstLetter", "missing", "syllable"],
];
const LANGUAGE_LESSON_FLOWS: ActivityKind[][] = [
  ["picture", "memory", "cloze", "sentence"],
  ["memory", "sentence", "cloze", "picture"],
  ["cloze", "picture", "sentence", "memory"],
  ["sentence", "cloze", "memory", "picture"],
];
const READING_FLOW = [
  { kind: "story" as ActivityKind, label: "Öyküyü Keşfet", note: "Başlığı incele, metni iki kez sesli oku.", icon: "📖" },
  { kind: "story" as ActivityKind, label: "Anlam Dedektifi", note: "Önemli ayrıntıları bulup soruyu çöz.", icon: "🔎" },
  { kind: "story" as ActivityKind, label: "Akıcı Tekrar", note: "Noktalara ve vurguya dikkat ederek yeniden oku.", icon: "🗣️" },
  { kind: "story" as ActivityKind, label: "Yazma Finali", note: "Öykünün özel kelimesini dinleyip doğru yaz.", icon: "✍️" },
];
const MATH_FLOW: ActivityKind[] = ["mathCount", "mathCompare", "mathEquation", "mathProblem"];

function activityFlowForDay(day: number, lessonIndex: number, grade: Grade = 2) {
  if (grade === 1 && lessonIndex === 0) return (["language", "syllable", "missing", "listenWrite"] as ActivityKind[]).map(kind=>({kind,...ACTIVITY_INFO[kind]}));
  if (lessonIndex === 0) {
    return WORD_LESSON_FLOWS[(day - 1) % WORD_LESSON_FLOWS.length].map((kind) => ({ kind, ...ACTIVITY_INFO[kind] }));
  }
  if (lessonIndex === 1) {
    const flows: ActivityKind[][] = [["memory","sentence","language","cloze"],["language","cloze","memory","sentence"]];
    return flows[(day-1)%2].map((kind) => ({ kind, ...ACTIVITY_INFO[kind] }));
  }
  if (lessonIndex === 2) return (["story","life","story","listenWrite"] as ActivityKind[]).map(kind=>({kind,...ACTIVITY_INFO[kind]}));
  return ["Keşfet", "Birlikte düşün", "Uygula", "Pekiştir"].map(label=>({kind:"curriculumMath" as ActivityKind,icon:"🔢",label:label==="Keşfet"?mathTopic(grade,day):label,note:`${mathTopic(grade,day)}: soruyu çöz ve açıklamayı incele.`}));
}

const LESSON_FLOWS: Record<LessonKind, { kind: LessonKind; label: string; note: string }[]> = {
  syllable: [
    { kind: "syllable", label: "Hece ısınması", note: "Heceleri birleştir, iki kez sesli oku." },
    { kind: "picture", label: "Kelime avı", note: "Kelimeyi oku, resmini bul ve tekrar et." },
    { kind: "syllable", label: "Uzun kelimeler", note: "Yeni heceleri dikkatle sıraya koy." },
    { kind: "sentence", label: "Cümlede kullan", note: "Kelimeleri cümle içinde akıcı oku." },
  ],
  picture: [
    { kind: "picture", label: "Hızlı ısınma", note: "Kelimeyi acele etmeden doğru oku." },
    { kind: "syllable", label: "Hece ipucu", note: "Zor kelimeleri küçük parçalara ayır." },
    { kind: "picture", label: "Resim maratonu", note: "Yeni kelimeleri resimleriyle eşleştir." },
    { kind: "sentence", label: "Cümlede oku", note: "Bulduğun kelimeleri cümlede pekiştir." },
  ],
  sentence: [
    { kind: "picture", label: "Kelime ısınması", note: "Cümlede karşılaşacağın kelimeleri oku." },
    { kind: "sentence", label: "Cümleyi kur", note: "Doğru sırayı bul ve üç kez sesli oku." },
    { kind: "sentence", label: "Akıcılık turu", note: "Noktalara dikkat ederek anlamlı oku." },
    { kind: "story", label: "Mini öykü", note: "Cümleleri bir metin içinde anlamlandır." },
  ],
  story: [
    { kind: "picture", label: "Kelime hazırlığı", note: "Öykü öncesi okuma kaslarını ısıt." },
    { kind: "story", label: "Öyküyü keşfet", note: "Metni iki kez oku ve soruyu çöz." },
    { kind: "sentence", label: "Akıcı tekrar", note: "Cümleleri vurgu ve noktalama ile oku." },
    { kind: "story", label: "Dedektif finali", note: "Yeni bir metni oku, anla ve yaz." },
  ],
};

const PHASES = [
  { end: 5, name: "Ses & Hece Kaşifi", icon: "🌱", note: "Kısa ve tanıdık kelimeler" },
  { end: 10, name: "Kelime Avcısı", icon: "🐾", note: "Yeni kelimeler ve doğru okuma" },
  { end: 15, name: "Cümle Kurucu", icon: "🏗️", note: "Cümle düzeni ve noktalama" },
  { end: 20, name: "Akıcı Okur", icon: "🛶", note: "Tekrar, vurgu ve akıcılık" },
  { end: 25, name: "Anlam Dedektifi", icon: "🕵️", note: "Ana fikir ve çıkarım" },
  { end: 30, name: "Okuma Ustası", icon: "🏆", note: "Okuma, anlama ve yazma" },
];

const WORDS: WordCard[] = [
  { word: "masa", emoji: "🪑", syllables: ["ma", "sa"] },
  { word: "kedi", emoji: "🐱", syllables: ["ke", "di"] },
  { word: "elma", emoji: "🍎", syllables: ["el", "ma"] },
  { word: "balık", emoji: "🐟", syllables: ["ba", "lık"] },
  { word: "kalem", emoji: "✏️", syllables: ["ka", "lem"] },
  { word: "kitap", emoji: "📘", syllables: ["ki", "tap"] },
  { word: "çilek", emoji: "🍓", syllables: ["çi", "lek"] },
  { word: "limon", emoji: "🍋", syllables: ["li", "mon"] },
  { word: "araba", emoji: "🚗", syllables: ["a", "ra", "ba"] },
  { word: "papatya", emoji: "🌼", syllables: ["pa", "pat", "ya"] },
  { word: "kelebek", emoji: "🦋", syllables: ["ke", "le", "bek"] },
  { word: "domates", emoji: "🍅", syllables: ["do", "ma", "tes"] },
  { word: "pencere", emoji: "🪟", syllables: ["pen", "ce", "re"] },
  { word: "oyuncak", emoji: "🧸", syllables: ["o", "yun", "cak"] },
  { word: "şemsiye", emoji: "☂️", syllables: ["şem", "si", "ye"] },
  { word: "bisiklet", emoji: "🚲", syllables: ["bi", "sik", "let"] },
  { word: "kaplumbağa", emoji: "🐢", syllables: ["kap", "lum", "ba", "ğa"] },
  { word: "gökkuşağı", emoji: "🌈", syllables: ["gök", "ku", "şa", "ğı"] },
];

const SENTENCES: SentenceCard[] = [
  { sentence: "Ece topu tuttu.", words: ["Ece", "topu", "tuttu."] },
  { sentence: "Kedi süt içti.", words: ["Kedi", "süt", "içti."] },
  { sentence: "Ali elma yedi.", words: ["Ali", "elma", "yedi."] },
  { sentence: "Kuş dala kondu.", words: ["Kuş", "dala", "kondu."] },
  { sentence: "Mert kitap okudu.", words: ["Mert", "kitap", "okudu."] },
  { sentence: "Annem çiçek suladı.", words: ["Annem", "çiçek", "suladı."] },
  { sentence: "Minik balık yüzüyor.", words: ["Minik", "balık", "yüzüyor."] },
  { sentence: "Sarı kelebek uçtu.", words: ["Sarı", "kelebek", "uçtu."] },
  { sentence: "Deniz bisiklete bindi.", words: ["Deniz", "bisiklete", "bindi."] },
  { sentence: "Çocuklar parkta oyun oynadı.", words: ["Çocuklar", "parkta", "oyun", "oynadı."] },
  { sentence: "Yağmur dinince gökkuşağı çıktı.", words: ["Yağmur", "dinince", "gökkuşağı", "çıktı."] },
  { sentence: "Meraklı kaplumbağa bahçeyi gezdi.", words: ["Meraklı", "kaplumbağa", "bahçeyi", "gezdi."] },
];

const STORIES: StoryCard[] = [
  { title: "Mavi Top", emoji: "⚽", text: "Ece'nin mavi bir topu vardı. Ece topunu bahçede kardeşi Can ile oynadı. Oyun bitince topu sepete koydu.", question: "Ece topu nereye koydu?", choices: ["Sepete", "Masaya", "Dolaba"], answer: "Sepete", dictation: "mavi" },
  { title: "Minik Kedi", emoji: "🐈", text: "Minik kedi sabah uyandı. Kabındaki sütü içti. Sonra pencerenin önünde güneşi izledi.", question: "Kedi sütü ne zaman içti?", choices: ["Sabah", "Akşam", "Gece"], answer: "Sabah", dictation: "kedi" },
  { title: "Kırmızı Elma", emoji: "🍎", text: "Ali pazardan üç elma aldı. Bir elmayı yıkayıp yedi. Kalan elmaları annesine verdi.", question: "Ali kaç elma aldı?", choices: ["İki", "Üç", "Dört"], answer: "Üç", dictation: "elma" },
  { title: "Yağmur Sonrası", emoji: "🌈", text: "Öğleden sonra yağmur yağdı. Deniz, camdaki damlaları saydı. Yağmur dinince gökyüzünde bir gökkuşağı belirdi.", question: "Gökkuşağı ne zaman belirdi?", choices: ["Yağmur dinince", "Gece olunca", "Kar yağınca"], answer: "Yağmur dinince", dictation: "yağmur" },
  { title: "Karınca ile Yaprak", emoji: "🐜", text: "Küçük karınca ağır bir yaprak taşıyordu. Arkadaşı ona yardım etti. İkisi yaprağı yuvaya birlikte götürdü.", question: "Karınca yaprağı nasıl götürdü?", choices: ["Arkadaşıyla", "Tek başına", "Rüzgârla"], answer: "Arkadaşıyla", dictation: "yaprak" },
  { title: "Kaybolan Uçurtma", emoji: "🪁", text: "Mert'in uçurtması ağaca takıldı. Mert, ağacı sallamak yerine babasından yardım istedi. Babası uzun bir çubukla uçurtmayı indirdi.", question: "Mert neden babasından yardım istedi?", choices: ["Uçurtma ağaca takıldığı için", "Eve gitmek için", "Yağmur yağdığı için"], answer: "Uçurtma ağaca takıldığı için", dictation: "uçurtma" },
  { title: "Kütüphane Günü", emoji: "📚", text: "Zeynep sınıfıyla kütüphaneye gitti. Hayvanlarla ilgili bir kitap seçti. Kitabı sessizce okudu ve zamanında yerine bıraktı.", question: "Zeynep nasıl bir kitap seçti?", choices: ["Hayvanlarla ilgili", "Uzayla ilgili", "Masallarla ilgili"], answer: "Hayvanlarla ilgili", dictation: "kitap" },
  { title: "Susayan Fidan", emoji: "🌱", text: "Bahçedeki fidanın yaprakları eğilmişti. Elif toprağın kuru olduğunu gördü. Fidanı sulayınca yapraklar yeniden canlandı.", question: "Yapraklar neden canlandı?", choices: ["Fidan sulandığı için", "Rüzgâr estiği için", "Gece olduğu için"], answer: "Fidan sulandığı için", dictation: "fidan" },
  { title: "Kuşun Yuvası", emoji: "🐦", text: "Bir serçe ince dalları topladı. Dalları ağacın güvenli bir yerine taşıdı. Sabırla çalışıp küçük bir yuva yaptı.", question: "Serçe dalları niçin topladı?", choices: ["Yuva yapmak için", "Oyun oynamak için", "Yemek için"], answer: "Yuva yapmak için", dictation: "serçe" },
  { title: "Paylaşılan Sandviç", emoji: "🥪", text: "Can teneffüste arkadaşının yiyeceğini unuttuğunu fark etti. Sandviçini ikiye böldü. İki arkadaş birlikte gülerek yedi.", question: "Can nasıl yardım etti?", choices: ["Sandviçini paylaştı", "Suyunu döktü", "Oyuna çağırdı"], answer: "Sandviçini paylaştı", dictation: "arkadaş" },
  { title: "Meraklı Tohum", emoji: "🌻", text: "Toprağa düşen küçük tohum yağmuru bekledi. Suya ve güneşe kavuşunca filizlendi. Günler sonra sarı bir çiçek açtı.", question: "Tohumun büyümesi için ne gerekti?", choices: ["Su ve güneş", "Kar ve rüzgâr", "Taş ve kum"], answer: "Su ve güneş", dictation: "güneş" },
  { title: "Sessiz Sürpriz", emoji: "🎁", text: "Ada, dedesine bir resim hazırladı. Sürpriz bozulmasın diye resmi dolabına sakladı. Akşam resmi verince dedesi çok sevindi.", question: "Ada resmi neden sakladı?", choices: ["Sürpriz bozulmasın diye", "Resmi sevmediği için", "Dolap boş olduğu için"], answer: "Sürpriz bozulmasın diye", dictation: "sürpriz" },
];

const REWARD_ITEMS: RewardItem[] = [
  { id: "pink-bow", emoji: "🎀", name: "Pembe Fiyonk", cost: 180, slot: "head", category: "Saç" },
  { id: "sun-hat", emoji: "👒", name: "Güneş Şapkası", cost: 260, slot: "head", category: "Saç" },
  { id: "hat", emoji: "🎩", name: "Sihirli Şapka", cost: 420, slot: "head", category: "Saç" },
  { id: "flower-crown", emoji: "🌸", name: "Çiçek Tacı", cost: 650, slot: "head", category: "Saç" },
  { id: "crown", emoji: "👑", name: "Okuma Ustası Tacı", cost: 1200, slot: "head", category: "Saç" },
  { id: "glasses", emoji: "👓", name: "Bilge Gözlük", cost: 300, slot: "eyes", category: "Aksesuar" },
  { id: "sunglasses", emoji: "🕶️", name: "Yıldız Gözlük", cost: 520, slot: "eyes", category: "Aksesuar" },
  { id: "earrings", emoji: "💎", name: "Işıltılı Küpe", cost: 480, slot: "ears", category: "Takı" },
  { id: "pearl-earrings", emoji: "⚪", name: "İnci Küpe", cost: 780, slot: "ears", category: "Takı" },
  { id: "necklace", emoji: "📿", name: "Renkli Kolye", cost: 430, slot: "neck", category: "Takı" },
  { id: "gem-necklace", emoji: "💠", name: "Yıldız Kolye", cost: 850, slot: "neck", category: "Takı" },
  { id: "bracelet", emoji: "🧿", name: "Şans Bilekliği", cost: 390, slot: "wrist", category: "Takı" },
  { id: "watch", emoji: "⌚", name: "Macera Saati", cost: 720, slot: "wrist", category: "Takı" },
  { id: "pink-dress", emoji: "👗", name: "Pembe Elbise", cost: 600, slot: "outfit", category: "Kıyafet" },
  { id: "raincoat", emoji: "🧥", name: "Sarı Yağmurluk", cost: 760, slot: "outfit", category: "Kıyafet" },
  { id: "cape", emoji: "🦸‍♀️", name: "Okur Pelerini", cost: 980, slot: "outfit", category: "Kıyafet" },
  { id: "ball-gown", emoji: "💃", name: "Yıldızlı Balo Elbisesi", cost: 1600, slot: "outfit", category: "Kıyafet" },
  { id: "shoes", emoji: "👟", name: "Renkli Spor Ayakkabı", cost: 520, slot: "shoes", category: "Ayakkabı" },
  { id: "boots", emoji: "👢", name: "Macera Botları", cost: 880, slot: "shoes", category: "Ayakkabı" },
  { id: "sparkle-shoes", emoji: "👠", name: "Işıltılı Ayakkabı", cost: 1400, slot: "shoes", category: "Ayakkabı" },
  { id: "star-bag", emoji: "👜", name: "Yıldızlı Çanta", cost: 900, slot: "bag", category: "Çanta" },
  { id: "backpack", emoji: "🎒", name: "Kâşif Sırt Çantası", cost: 1100, slot: "bag", category: "Çanta" },
  { id: "rocket", emoji: "🚀", name: "Kelime Roketi", cost: 1500, slot: "bag", category: "Çanta" },
  { id: "lip-balm", emoji: "💄", name: "Oyun Parlatıcısı", cost: 700, slot: "makeup", category: "Süs" },
  { id: "nail-art", emoji: "💅", name: "Tırnak Süsü", cost: 920, slot: "makeup", category: "Süs" },
  { id: "face-paint", emoji: "🎨", name: "Yıldız Yüz Boyası", cost: 1150, slot: "makeup", category: "Süs" },
  { id: "makeup-bag", emoji: "👝", name: "Sanal Süs Çantası", cost: 1800, slot: "makeup", category: "Süs" },
  { id: "pet", emoji: "🐣", name: "Minik Civciv", cost: 1250, slot: "friend", category: "Arkadaş" },
  { id: "cat", emoji: "🐱", name: "Okur Kedi", cost: 1750, slot: "friend", category: "Arkadaş" },
  { id: "unicorn", emoji: "🦄", name: "Gökkuşağı Dostu", cost: 2400, slot: "friend", category: "Arkadaş" },
];

const POSITIVE = ["Harika yakaladın!", "Süper okudun!", "Beynine bir yıldız daha!", "Tam isabet!", "Okuma gücün büyüyor!"];

function phaseFor(day: number) {
  return PHASES.find((phase) => day <= phase.end) ?? PHASES[PHASES.length - 1];
}

function shuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (seed * 17 + i * 13) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(total: number) {
  const minutes = Math.floor(total / 60).toString().padStart(2, "0");
  const seconds = (total % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function normalizeTurkish(value: string) {
  return value.trim().toLocaleLowerCase("tr-TR").replace(/[.,!?]/g, "");
}

export default function Home() {
  const [grade, setGrade] = useState<Grade | null>(null);
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const [view, setView] = useState<View>("home");
  const [selectedDay, setSelectedDay] = useState(1);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [seconds, setSeconds] = useState(40 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [breakSeconds, setBreakSeconds] = useState(20 * 60);
  const [toast, setToast] = useState("");
  const [showName, setShowName] = useState(false);
  const [showPlan, setShowPlan] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);

  function chooseGrade(value: Grade) {
    let next = { ...EMPTY_PROGRESS };
    try {
      const saved = localStorage.getItem(`okuma-macerasi-grade-${value}`) ?? (value === 2 ? localStorage.getItem("okuma-macerasi-progress") : null);
      if (saved) {
        next = { ...EMPTY_PROGRESS, ...JSON.parse(saved) } as Progress;
      }
    } catch { /* Bozuk yerel kayıt varsa temiz başlangıç kullanılır. */ }
    setProgress(next);
    setSelectedDay(Math.min(30, Math.max(1, next.currentDay)));
    setTimerRunning(false);
    setView("home");
    setGrade(value);
    setHydrated(true);
  }

  useEffect(() => {
    if (hydrated && grade) {
      try { localStorage.setItem(`okuma-macerasi-grade-${grade}`, JSON.stringify(progress)); }
      catch { /* Kayıt kapalıysa etkinlikler bellekte devam eder. */ }
    }
  }, [progress, hydrated, grade]);

  useEffect(() => {
    if (!timerRunning || view !== "lesson") return;
    const id = window.setInterval(() => setSeconds(value=>Math.max(0,value-1)),1000);
    return () => window.clearInterval(id);
  }, [timerRunning, view]);

  useEffect(() => { if (seconds === 0 && view === "lesson") finishLesson(70); }, [seconds, view]);

  useEffect(() => {
    if (view !== "break" || breakSeconds <= 0) return;
    const id = window.setInterval(() => setBreakSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(id);
  }, [view, breakSeconds]);

  useEffect(() => {
    if (view !== "break" || breakSeconds !== 0) return;
    ping(true);
    setToast("Mola bitti! Yeni görev seni bekliyor 🌟");
    const id = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(id);
  }, [view, breakSeconds]);

  const lessonKey = `${selectedDay}-${lessonIndex}`;
  const currentLesson = LESSONS[lessonIndex];
  const completedToday = LESSONS.filter((_, index) => progress.lessonDone[`${selectedDay}-${index}`]).length;
  const dayPack = lessonPack(grade ?? 1, selectedDay);

  function ping(success = true) {
    try {
      const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audioRef.current ?? new Ctx();
      audioRef.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(success ? 660 : 240, ctx.currentTime);
      if (success) osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } catch { /* Ses desteklenmiyorsa oyun sessiz devam eder. */ }
  }

  function celebrate(message?: string, stars = 1) {
    ping(true);
    setProgress((old) => ({ ...old, stars: old.stars + stars }));
    setToast(message ?? POSITIVE[(progress.stars + selectedDay) % POSITIVE.length]);
    window.setTimeout(() => setToast(""), 1900);
  }

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "tr-TR";
    utterance.rate = 0.76;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  }

  function startLesson(index: number) {
    if (grade === 2 && selectedDay === 2 && index === 3 && progress.lessonDone["2-2"] && !progress.lessonDone["2-storytime"]) {setLessonIndex(2);setView("storytime");return;}
    setLessonIndex(index);
    setSeconds(40 * 60);
    setTimerRunning(true);
    setView("lesson");
  }

  function finishLesson(score: number) {
    const isNew = !progress.lessonDone[lessonKey];
    const nextLessonDone = { ...progress.lessonDone, [lessonKey]: true };
    const allFinished = LESSONS.every((_, index) => nextLessonDone[`${selectedDay}-${index}`]);
    setProgress((old) => ({
      ...old,
      stars: old.stars + (isNew ? 5 : 1),
      lessonDone: nextLessonDone,
      dayScores: { ...old.dayScores, [lessonKey]: Math.max(old.dayScores[lessonKey] ?? 0, score) },
      currentDay: allFinished ? Math.min(30, Math.max(old.currentDay, selectedDay + 1)) : old.currentDay,
      streak: allFinished && selectedDay >= old.currentDay ? old.streak + 1 : old.streak,
    }));
    setTimerRunning(false);
    ping(true);

    if (grade === 2 && selectedDay === 2 && lessonIndex === 2) {
      setView("storytime");
    } else if (lessonIndex < 3) {
      setBreakSeconds(20 * 60);
      setView("break");
    } else {
      setView("home");
      setToast(allFinished ? "Günün rozeti senin! +5 yıldız ⭐" : "Ders tamamlandı! ⭐");
      window.setTimeout(() => setToast(""), 2500);
    }
  }

  function leaveBreak() {
    setView("home");
    setSelectedDay(Math.min(progress.currentDay, selectedDay));
  }

  function completeStoryTime() {
    const storyKey = "2-storytime";
    const isNew = !progress.lessonDone[storyKey];
    setProgress((old) => ({
      ...old,
      stars: old.stars + (isNew ? 3 : 0),
      lessonDone: { ...old.lessonDone, [storyKey]: true },
    }));
    setBreakSeconds(20 * 60);
    setView("break");
    ping(true);
    setToast(isNew ? "Hikâye tamamlandı! +3 yıldız 📖" : "Hikâye yeniden tamamlandı! 📖");
    window.setTimeout(() => setToast(""), 2200);
  }

  function buyReward(item: RewardItem) {
    if (progress.rewards.includes(item.id) || progress.stars < item.cost) return;
    setProgress((old) => ({ ...old, stars: old.stars - item.cost, rewards: [...old.rewards, item.id], equipped: { ...old.equipped, [item.slot]: item.id } }));
    setToast(`${item.name} alındı ve karakterine takıldı! ✨`);
    ping(true);
    window.setTimeout(() => setToast(""), 2200);
  }

  function equipReward(item: RewardItem) {
    if (!progress.rewards.includes(item.id)) return;
    setProgress((old) => ({ ...old, equipped: { ...old.equipped, [item.slot]: item.id } }));
    setToast(`${item.name} şimdi üzerinde!`);
    ping(true);
    window.setTimeout(() => setToast(""), 1600);
  }

  if (!grade) return <GradePicker choose={chooseGrade} />;
  if (!hydrated) return <main className="loading-screen"><span>🚀</span><p>Macera hazırlanıyor…</p></main>;

  return (
    <main className="app-shell">
      <div className="sky-dots" aria-hidden="true" />
      {toast && <div className="toast" role="status"><span>✨</span>{toast}<span>✨</span></div>}

      {view !== "break" && view !== "storytime" && (
        <header className="topbar">
          <button className="brand" onClick={() => setView("home")} aria-label="Ana sayfa">
            <span className="brand-mark">K</span>
            <span><b>Okuma Macerası</b><small>Her kelime yeni bir güç!</small></span>
          </button>
          <nav aria-label="Ana menü">
            <button onClick={()=>{setTimerRunning(false); window.speechSynthesis?.cancel();setGrade(null);setShowName(false);setShowPlan(false);}}>{grade}. sınıf ⇄</button>
            <button className={view === "home" ? "nav-active" : ""} onClick={() => setView("home")}>🗺️ Yolculuk</button>
            <button className={view === "rewards" ? "nav-active" : ""} onClick={() => setView("rewards")}>🎁 Ödüller</button>
            <button className={view === "parent" ? "nav-active" : ""} onClick={() => setView("parent")}>👨‍👩‍👧 Yetişkin</button>
          </nav>
          <div className="star-bank" aria-label={`${progress.stars} yıldız`}><span>⭐</span><b>{progress.stars}</b></div>
        </header>
      )}

      {view === "home" && (
        <HomeView
          grade={grade}
          progress={progress}
          selectedDay={selectedDay}
          setSelectedDay={setSelectedDay}
          completedToday={completedToday}
          pack={dayPack}
          startLesson={startLesson}
          setShowName={setShowName}
          setShowPlan={setShowPlan}
        />
      )}

      {view === "lesson" && (
        <LessonView
          grade={grade}
          day={selectedDay}
          lesson={currentLesson}
          lessonIndex={lessonIndex}
          seconds={seconds}
          timerRunning={timerRunning}
          toggleTimer={() => setTimerRunning((value) => !value)}
          speak={speak}
          celebrate={celebrate}
          finishLesson={finishLesson}
          leave={() => { setTimerRunning(false); setView("home"); }}
        />
      )}

      {view === "storytime" && (
        <StoryTimeView
          story={DAY_TWO_INTERLUDE_STORY}
          speak={speak}
          complete={completeStoryTime}
          leave={() => setView("home")}
        />
      )}

      {view === "break" && (
        <BreakView
          seconds={breakSeconds}
          nextActivity={activityFlowForDay(selectedDay, Math.min(lessonIndex + 1, 3), grade)[0]}
          continueNow={leaveBreak}
        />
      )}

      {view === "rewards" && <RewardsView progress={progress} buy={buyReward} equip={equipReward} />}
      {view === "parent" && <ParentView grade={grade} progress={progress} setProgress={setProgress} />}

      {showName && (
        <NameModal
          name={progress.childName}
          close={() => setShowName(false)}
          save={(childName) => { setProgress((old) => ({ ...old, childName: childName.trim() || "Minik Okur" })); setShowName(false); }}
        />
      )}
      {showPlan && <PlanModal grade={grade} close={() => setShowPlan(false)} />}
    </main>
  );
}

function HomeView({ grade, progress, selectedDay, setSelectedDay, completedToday, pack, startLesson, setShowName, setShowPlan }: {
  grade: Grade;
  progress: Progress;
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  completedToday: number;
  pack: DailyPack;
  startLesson: (index: number) => void;
  setShowName: (value: boolean) => void;
  setShowPlan: (value: boolean) => void;
}) {
  return (
    <div className="page-wrap home-page">
      <section className="hero-card">
        <div className="hero-copy">
          <button className="name-pill" onClick={() => setShowName(true)}>👋 {progress.childName} <span>✎</span></button>
          <p className="eyebrow">{grade}. SINIF · {selectedDay}. DURAK · {pack.icon} {pack.theme.toLocaleUpperCase("tr-TR")}</p>
          <h1>Bugünün görevi:<br /><em>{pack.mission}</em></h1>
          <p className="hero-note">{pack.skill}. Dinle, oku, düşün ve deneyerek öğren.</p>
          <div className="daily-content-peek"><span>{pack.icon}</span><div><small>BUGÜNÜN KELİME HAVUZU</small><b>{pack.words.slice(0, 5).map((word) => word.word).join(" · ")} · +{pack.words.length - 5} yeni kelime</b></div></div>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => startLesson(Math.min(completedToday, 3))}>
              {completedToday === 0 ? "Maceraya başla" : completedToday === 4 ? "Yeniden oyna" : "Sıradaki derse geç"}<span>→</span>
            </button>
            <button className="soft-button" onClick={() => setShowPlan(true)}>📅 Ders ve konu planı</button>
          </div>
          <div className="day-progress" aria-label={`${completedToday} / 4 ders tamamlandı`}>
            <div className="progress-label"><span>Bugünün ilerlemesi</span><b>{completedToday} / 4 ders</b></div>
            <div className="progress-track"><span style={{ width: `${completedToday * 25}%` }} /></div>
          </div>
        </div>
        <div className="hero-world" aria-hidden="true">
          <div className="cloud cloud-one">☁</div><div className="cloud cloud-two">☁</div>
          <div className="sun">☀️</div>
          <div className="book-planet"><span>📖</span><i>⭐</i><b>A</b></div>
          <div className="hero-mascot">🦊<span>OKU!</span></div>
          <div className="hills"><i /><b /><span /></div>
        </div>
      </section>

      <section className="today-section">
        <div className="section-heading">
          <div><p className="eyebrow">BUGÜNÜN ROTASI</p><h2>Türkçe, hayat bilgisi ve matematik</h2></div>
          <div className="schedule-chip">⏱️ 40 dk ders <span>•</span> 🌿 20 dk mola</div>
        </div>
        <div className="lesson-grid">
          {LESSONS.map((lesson, index) => {
            const done = progress.lessonDone[`${selectedDay}-${index}`];
            const locked = index > 0 && !progress.lessonDone[`${selectedDay}-${index - 1}`];
            const lessonFlow = activityFlowForDay(selectedDay, index, grade);
            const leadActivity = lessonFlow[0];
            return (
              <article className={`lesson-card ${lesson.color} ${locked ? "locked" : ""}`} key={lesson.title}>
                <div className="lesson-number">{done ? "✓" : index + 1}</div>
                <div className="lesson-icon">{leadActivity.icon}</div>
                <div className="lesson-meta"><small>DERS {index + 1} · {pack.theme.toLocaleUpperCase("tr-TR")}</small><h3>{leadActivity.label}</h3><p>{lessonFlow.map((activity) => activity.label).join(" · ")}</p></div>
                <button disabled={locked} onClick={() => startLesson(index)} aria-label={`${leadActivity.label} dersini aç`}>
                  {locked ? "🔒" : done ? "↻" : "→"}
                </button>
              </article>
            );
          })}
        </div>
        <p className="gentle-note">💡 40 dakika üst sınırdır. Yorulursa kısa bir hareket molası verin; sakin ve doğru okuma, hızdan önce gelir.</p>
      </section>

      <section className="map-section">
        <div className="section-heading">
          <div><p className="eyebrow">30 DURAKLIK MACERA HARİTASI</p><h2>Çalışacağın konudan başla</h2><p>Öğretmeninle öğrendiğin ses grubunu veya konuyu seçebilirsin.</p></div>
          <div className="streak-chip">🔥 {progress.streak} günlük seri</div>
        </div>
        <div className="day-map" role="list" aria-label="30 günlük çalışma planı">
          {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => {
            const locked = false;
            const mapPack = lessonPack(grade, day);
            const done = LESSONS.every((_, i) => progress.lessonDone[`${day}-${i}`]);
            const active = day === selectedDay;
            return (
              <button
                role="listitem"
                key={day}
                disabled={locked}
                className={`${done ? "day-done" : ""} ${active ? "day-active" : ""}`}
                onClick={() => setSelectedDay(day)}
                aria-label={`${day}. durak, ${mapPack.theme}`}
                title={`${day}. Durak · ${mapPack.theme} · ${mathTopic(grade,day)}`}
              >
                <small>{day}</small><span>{done ? "⭐" : mapPack.icon}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function LessonView({ grade, day, lesson, lessonIndex, seconds, timerRunning, toggleTimer, speak, celebrate, finishLesson, leave }: {
  grade: Grade;
  day: number;
  lesson: typeof LESSONS[number];
  lessonIndex: number;
  seconds: number;
  timerRunning: boolean;
  toggleTimer: () => void;
  speak: (text: string) => void;
  celebrate: (message?: string, stars?: number) => void;
  finishLesson: (score: number) => void;
  leave: () => void;
}) {
  const [earned, setEarned] = useState(0);
  const [round, setRound] = useState(0);
  const elapsed = 40 * 60 - seconds;
  const phaseIndex = Math.min(3, Math.floor(elapsed / (10 * 60)));
  const pack = lessonPack(grade, day, lessonIndex);
  const flow = activityFlowForDay(day, lessonIndex, grade);
  const activeStage = flow[phaseIndex];
  const canFinish = seconds <= 5 * 60;

  function roundComplete(stars: number) {
    setEarned((value) => value + stars);
    celebrate(undefined, stars);
    setRound((value) => value + 1);
  }

  return (
    <div className={`lesson-screen ${lesson.color}`}>
      <div className="lesson-topbar">
        <button className="round-back" onClick={leave}>← Haritaya dön</button>
        <div className="lesson-title-mini"><span>{activeStage.icon}</span><div><small>GÜN {day} · DERS {lessonIndex + 1}</small><b>{activeStage.label}</b></div></div>
        <button className={`timer ${timerRunning ? "running" : ""}`} onClick={toggleTimer} aria-label={timerRunning ? "Zamanlayıcıyı durdur" : "Zamanlayıcıyı başlat"}>
          <span>{timerRunning ? "Ⅱ" : "▶"}</span><b>{formatTime(seconds)}</b>
        </button>
      </div>

      <div className="lesson-progress-bar"><span style={{ width: `${Math.min(100, (elapsed / 2400) * 100)}%` }} /></div>
      <div className="game-area">
        <div className="lesson-phase-rail" aria-label="40 dakikalık ders bölümleri">
          {flow.map((stage, index) => (
            <div className={index < phaseIndex ? "phase-done" : index === phaseIndex ? "phase-active" : ""} key={`${stage.label}-${index}`}>
              <span>{index < phaseIndex ? "✓" : index + 1}</span>
              <div><small>{index * 10}–{(index + 1) * 10} DK</small><b>{stage.label}</b></div>
            </div>
          ))}
        </div>
        <div className="game-instruction">
          <span className="level-chip">{grade}. SINIF · {day}. DURAK · {lessonIndex===3?"MATEMATİK":pack.theme}</span>
          <h1>{pack.mission}: {activeStage.label}</h1>
          <p>{activeStage.note}</p>
        </div>
        {activeStage.kind === "language" && <CurriculumQuiz key={`${phaseIndex}-${round}`} quiz={languageQuiz(grade,day,round,pack)} seed={day+round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "life" && <CurriculumQuiz key={`${phaseIndex}-${round}`} quiz={lifeQuiz(grade,day,round)} seed={day+round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "curriculumMath" && <CurriculumQuiz key={`${phaseIndex}-${round}`} quiz={mathQuiz(grade,day,round)} seed={day+round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "syllable" && <SyllableGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "picture" && <PictureGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "sentence" && <SentenceGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "story" && <StoryGame key={`${phaseIndex}-${round}`} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "missing" && <MissingSyllableGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "firstLetter" && <FirstLetterGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "listenWrite" && <ListenWriteGame key={`${phaseIndex}-${round}`} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "cloze" && <ClozeGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {activeStage.kind === "memory" && <MemoryGame key={`${phaseIndex}-${round}`} day={day} pack={pack} round={round} done={roundComplete} speak={speak} />}
        {(activeStage.kind === "mathCount" || activeStage.kind === "mathCompare" || activeStage.kind === "mathEquation" || activeStage.kind === "mathProblem") && <MathGame key={`${phaseIndex}-${round}`} kind={activeStage.kind} day={day} round={round} done={roundComplete} speak={speak} />}
        {canFinish && <div className="finish-unlocked">🏁 Son 5 dakikadasın. İstersen bonus turlarına devam et, istersen dersi tamamla.</div>}
      </div>
      <div className="lesson-footer">
        <span>⭐ Bu derste: <b>{earned}</b></span>
        <span>Çözülen tur: <b>{round}</b></span>
        {canFinish
          ? <button className="finish-now" onClick={() => finishLesson(Math.min(100, 70 + Math.min(30, earned)))}>Dersi tamamla →</button>
          : <span className="finish-lock">🔒 Bitirme düğmesi <b>{formatTime(Math.max(0, seconds - 300))}</b> sonra açılır.</span>}
        <button className="early-finish" onClick={() => window.confirm("Çocuk yorulduğu için dersi erken bitirmek istiyor musunuz?") && finishLesson(Math.min(100, 65 + Math.min(25, earned)))}>Yetişkin: erken bitir</button>
      </div>
    </div>
  );
}

function SyllableGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const word = pack.words[round % pack.words.length];
  const [chosen, setChosen] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  const [builtCorrect, setBuiltCorrect] = useState(false);
  const [readCount, setReadCount] = useState(0);
  const options = useMemo(() => shuffle(word.syllables, day + round), [word, day, round]);
  useEffect(() => { setChosen([]); setWrong(false); setBuiltCorrect(false); setReadCount(0); }, [day, round]);

  function choose(part: string) {
    const next = [...chosen, part];
    setChosen(next);
    if (next.length === word.syllables.length) {
      if (next.join("") === word.word) {
        setBuiltCorrect(true);
      } else {
        setWrong(true);
        window.setTimeout(() => setChosen([]), 650);
      }
    }
  }

  return (
    <div className="game-card syllable-game">
      <div className="prompt-icon">{word.emoji}</div>
      <p className="prompt-label">Kelimeyi dinle. Heceleri sıraya koyarak oluştur.</p>
      <div className={`train-answer ${wrong ? "shake" : ""}`}>
        {word.syllables.map((_, index) => <span key={index}>{chosen[index] ?? "?"}</span>)}<i>🚂</i>
      </div>
      <div className="choice-row">
        {options.map((part, index) => <button key={`${part}-${index}`} disabled={builtCorrect || chosen.filter(value=>value===part).length > options.slice(0,index).filter(value=>value===part).length} onClick={() => choose(part)}>{part}</button>)}
      </div>
      <button className="listen-button" onClick={() => speak(word.word)}>🔊 Dene, sonra dinle</button>
      {builtCorrect && <div className="repeat-prompt"><b>Şimdi “{word.word}” kelimesini 2 kez sesli oku.</b><div>{[1, 2].map((count) => <button key={count} disabled={count !== readCount + 1} className={count <= readCount ? "read-done" : ""} onClick={() => { const next = readCount + 1; setReadCount(next); if (next === 2) window.setTimeout(() => done(wrong ? 1 : 2), 300); }}>{count <= readCount ? "✓" : count}</button>)}</div></div>}
      {wrong && <p className="hint-error">Bir daha bakalım. İlk hece hangisi?</p>}
    </div>
  );
}

function PictureGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const targetIndex = round % pack.words.length;
  const target = pack.words[targetIndex];
  const choices = useMemo(() => shuffle([target, pack.words[(targetIndex + 1) % pack.words.length], pack.words[(targetIndex + 3) % pack.words.length]], day + round), [target, targetIndex, day, round, pack.words]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [readCount, setReadCount] = useState(0);
  useEffect(() => { setWrong(null); setCorrect(false); setReadCount(0); }, [day, round]);

  function pick(choice: WordCard) {
    if (choice.word === target.word) {
      setCorrect(true);
    } else setWrong(choice.word);
  }
  return (
    <div className="game-card picture-game">
      <p className="prompt-label">Kelimeyi önce kendin oku. Sonra doğru resme dokun.</p>
      <div className="big-word">{target.word}</div>
      <button className="listen-button" onClick={() => speak(target.word)}>🔊 Okudum, kontrol et</button>
      <div className="picture-choices">
        {choices.map((choice) => <button disabled={correct} className={wrong === choice.word ? "wrong-choice" : correct && choice.word === target.word ? "correct-choice" : ""} key={choice.word} onClick={() => pick(choice)}><span>{choice.emoji}</span><small>{correct && choice.word === target.word ? "Doğru!" : wrong === choice.word ? "Bir daha düşün" : "Seç"}</small></button>)}
      </div>
      {correct && <div className="repeat-prompt"><b>Kelimeyi 2 kez sesli oku: “{target.word}”</b><div>{[1, 2].map((count) => <button key={count} disabled={count !== readCount + 1} className={count <= readCount ? "read-done" : ""} onClick={() => { const next = readCount + 1; setReadCount(next); if (next === 2) window.setTimeout(() => done(wrong ? 1 : 2), 300); }}>{count <= readCount ? "✓" : count}</button>)}</div></div>}
    </div>
  );
}

function MissingSyllableGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const target = pack.words[round % pack.words.length];
  const missingIndex = round % target.syllables.length;
  const answer = target.syllables[missingIndex];
  const syllablePool = Array.from(new Set(pack.words.flatMap((word) => word.syllables).filter((part) => part !== answer)));
  const options = useMemo(() => shuffle([answer, ...syllablePool.slice(0, 3)], day + round).slice(0, 4), [answer, day, round, syllablePool]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  return <div className="game-card missing-game">
    <div className="prompt-icon">{target.emoji}</div>
    <p className="prompt-label">Soru işaretinin yerine gelecek heceyi bul.</p>
    <div className="missing-word">{target.syllables.map((part, index) => <span className={index === missingIndex ? "missing-slot" : ""} key={`${part}-${index}`}>{index === missingIndex ? correct ? answer : "?" : part}</span>)}</div>
    <div className="choice-row">{options.map((part) => <button className={wrong === part ? "wrong-mini" : ""} disabled={correct} key={part} onClick={() => { if (part === answer) setCorrect(true); else setWrong(part); }}>{part}</button>)}</div>
    {correct && <div className="repeat-prompt"><b>Kelime tamamlandı: “{target.word}”</b><button className="round-continue" onClick={() => { speak(target.word); window.setTimeout(() => done(wrong ? 1 : 2), 350); }}>Sesli oku ve devam et →</button></div>}
  </div>;
}

function FirstLetterGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const target = pack.words[round % pack.words.length];
  const letters = Array.from(new Set(pack.words.map((word) => Array.from(word.word)[0].toLocaleUpperCase("tr-TR"))));
  const answer = Array.from(target.word)[0].toLocaleUpperCase("tr-TR");
  const extras = ["A", "E", "K", "M", "S", "T"].filter((letter) => letter !== answer && !letters.includes(letter));
  const options = useMemo(() => shuffle(Array.from(new Set([answer, ...letters, ...extras])).slice(0, 4), day + round), [answer, day, round, letters, extras]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const rest = Array.from(target.word).slice(1).join("");
  return <div className="game-card first-letter-game">
    <div className="prompt-icon">{target.emoji}</div>
    <p className="prompt-label">Resimdeki kelime hangi harfle başlıyor?</p>
    <div className="first-letter-word"><span>{correct ? answer : "_"}</span>{rest}</div>
    <div className="letter-options">{options.map((letter) => <button className={wrong === letter ? "wrong-mini" : ""} disabled={correct} key={letter} onClick={() => { if (letter === answer) setCorrect(true); else setWrong(letter); }}>{letter}</button>)}</div>
    {correct && <div className="repeat-prompt"><b>Harika! “{target.word}” kelimesini oku.</b><button className="round-continue" onClick={() => { speak(target.word); window.setTimeout(() => done(wrong ? 1 : 2), 350); }}>Dinle ve devam et →</button></div>}
  </div>;
}

function ListenWriteGame({ pack, round, done, speak }: { pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const target = pack.words[round % pack.words.length];
  const [typed, setTyped] = useState("");
  const [wrong, setWrong] = useState(false);
  const [correct, setCorrect] = useState(false);
  function check() {
    if (normalizeTurkish(typed) === normalizeTurkish(target.word)) setCorrect(true);
    else setWrong(true);
  }
  return <div className="game-card listen-write-game">
    <div className="headphone-orb">🎧</div>
    <h2>Kelimeyi dinle ve yaz</h2>
    <p className="prompt-label">İstersen hoparlöre birkaç kez dokunabilirsin.</p>
    <button className="listen-big" onClick={() => speak(target.word)}>🔊 Kelimeyi dinle</button>
    <div className="listen-input"><input disabled={correct} value={typed} onChange={(event) => setTyped(event.target.value)} onKeyDown={(event) => event.key === "Enter" && check()} placeholder="Duyduğun kelime…" aria-label="Duyduğun kelimeyi yaz" /><button disabled={correct || !typed.trim()} onClick={check}>Kontrol et</button></div>
    {wrong && !correct && <p className="hint-error">Kelimeyi yavaşça yeniden dinle ve harfleri kontrol et.</p>}
    {correct && <div className="repeat-prompt"><b>Doğru yazdın: {target.word} {target.emoji}</b><button className="round-continue" onClick={() => done(wrong ? 2 : 3)}>Devam et →</button></div>}
  </div>;
}

function ClozeGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const sentence = pack.sentences[round % pack.sentences.length];
  const missingIndex = (round + 1) % sentence.words.length;
  const answer = sentence.words[missingIndex];
  const otherWords = pack.sentences.flatMap((item) => item.words).filter((word) => word !== answer);
  const options = useMemo(() => shuffle(Array.from(new Set([answer, ...otherWords, ...pack.words.map((word) => word.word)])).slice(0, 4), day + round), [answer, day, round, otherWords, pack.words]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  return <div className="game-card cloze-game">
    <span className="question-emoji">🛠️</span>
    <p className="prompt-label">Cümleyi anlamlı tamamlayan sözcüğü seç.</p>
    <div className="cloze-sentence">{sentence.words.map((word, index) => <span className={index === missingIndex ? "cloze-blank" : ""} key={`${word}-${index}`}>{index === missingIndex ? correct ? answer : "______" : word}</span>)}</div>
    <div className="cloze-options">{options.map((word) => <button className={wrong === word ? "wrong-mini" : ""} disabled={correct} key={word} onClick={() => { if (word === answer) setCorrect(true); else setWrong(word); }}>{word}</button>)}</div>
    {correct && <div className="repeat-prompt"><b>Cümleyi baştan sona sesli oku.</b><button className="round-continue" onClick={() => { speak(sentence.sentence); window.setTimeout(() => done(wrong ? 1 : 2), 450); }}>Örneği dinle ve devam et →</button></div>}
  </div>;
}

function MemoryGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const cards = Array.from({ length: 3 }, (_, index) => pack.words[(round * 3 + index) % pack.words.length]);
  const wordCards = useMemo(() => shuffle(cards, day + round), [cards, day, round]);
  const imageCards = useMemo(() => shuffle(cards, day + round + 11), [cards, day, round]);
  const [selected, setSelected] = useState<WordCard | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  function pickImage(card: WordCard) {
    if (!selected) return;
    if (selected.word === card.word) {
      const next = [...matched, card.word];
      setMatched(next);
      speak(card.word);
      setSelected(null);
      if (next.length === cards.length) window.setTimeout(() => done(wrong ? 2 : 4), 450);
    } else {
      setWrong(true);
      setSelected(null);
    }
  }
  return <div className="game-card memory-game">
    <span className="question-emoji">🧠</span>
    <p className="prompt-label">Önce bir kelimeye, sonra doğru hece dizisine dokun.</p>
    <div className="memory-board"><div>{wordCards.map((card) => <button className={`${selected?.word === card.word ? "selected" : ""} ${matched.includes(card.word) ? "matched" : ""}`} disabled={matched.includes(card.word)} key={card.word} onClick={() => setSelected(card)}>{card.word}</button>)}</div><div>{imageCards.map((card) => <button className={matched.includes(card.word) ? "matched" : ""} disabled={matched.includes(card.word)} key={card.word} onClick={() => pickImage(card)}>{card.syllables.join(" · ")}</button>)}</div></div>
    <p className={wrong ? "hint-error" : "memory-hint"}>{wrong ? "Bu ikili eşleşmedi. Yeniden deneyebilirsin." : selected ? `“${selected.word}” kelimesinin hecelerini bul.` : `${matched.length} / 3 eşleşme tamamlandı`}</p>
  </div>;
}

function MathGame({ kind, day, round, done, speak }: { kind: "mathCount" | "mathCompare" | "mathEquation" | "mathProblem"; day: number; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const limit = day <= 5 ? 10 : day <= 10 ? 20 : day <= 15 ? 30 : day <= 20 ? 50 : 100;
  const seed = day * 7 + round * 3;
  const a = Math.max(1, (seed % Math.max(2, limit - 3)) + 1);
  const bRaw = Math.max(1, ((seed * 2 + 3) % Math.max(2, limit - 2)) + 1);
  const isSubtract = day > 5 && round % 2 === 1;
  const b = isSubtract ? Math.min(a, bRaw) : Math.min(bRaw, Math.max(1, limit - a));
  const equationAnswer = isSubtract ? a - b : a + b;
  const compareAnswer = a === bRaw ? "=" : a > bRaw ? ">" : "<";
  const count = Math.min(day <= 5 ? 10 : 18, Math.max(2, (seed % (day <= 5 ? 9 : 17)) + 2));
  const objectEmoji = ["⭐", "🍎", "🐞", "🔵", "🌼"][(day + round) % 5];
  const answer: number | string = kind === "mathCount" ? count : kind === "mathCompare" ? compareAnswer : equationAnswer;
  const numberOptions = useMemo(() => shuffle(Array.from(new Set([Number(answer), Math.max(0, Number(answer) - 2), Number(answer) + 1, Number(answer) + 3])), seed).slice(0, 4), [answer, seed]);
  const [wrong, setWrong] = useState<string | number | null>(null);
  const [correct, setCorrect] = useState(false);
  const problemText = isSubtract
    ? `Ada'nın ${a} yıldızı vardı. ${b} yıldızını kullandı. Kaç yıldızı kaldı?`
    : `Mert ${a} kitap okudu. Sonra ${b} kitap daha okudu. Toplam kaç kitap okudu?`;
  const spoken = kind === "mathCount" ? `${count} tane nesne var.` : kind === "mathCompare" ? `${a} ile ${bRaw} sayısını karşılaştır.` : kind === "mathEquation" ? `${a} ${isSubtract ? "eksi" : "artı"} ${b} kaç eder?` : problemText;
  function choose(value: number | string) {
    if (String(value) === String(answer)) setCorrect(true);
    else setWrong(value);
  }
  return <div className="game-card math-game">
    <div className="math-badge">MATEMATİK · GÜN {day}</div>
    {kind === "mathCount" && <><div className="counting-field" aria-label={`${count} nesne`}>{Array.from({ length: count }, (_, index) => <span key={index}>{objectEmoji}</span>)}</div><h2>Kaç tane var?</h2></>}
    {kind === "mathCompare" && <><div className="compare-numbers"><b>{a}</b><span>{correct ? compareAnswer : "?"}</span><b>{bRaw}</b></div><h2>Doğru işareti seç.</h2></>}
    {kind === "mathEquation" && <><div className="equation-line">{a} {isSubtract ? "−" : "+"} {b} = <b>{correct ? equationAnswer : "?"}</b></div><h2>İşlemin sonucu kaç?</h2></>}
    {kind === "mathProblem" && <><span className="question-emoji">🧮</span><p className="math-problem-text">{problemText}</p><button className="listen-button" onClick={() => speak(problemText)}>🔊 Problemi dinle</button></>}
    <div className="math-options">{kind === "mathCompare" ? ["<", "=", ">"].map((value) => <button className={wrong === value ? "wrong-mini" : ""} disabled={correct} key={value} onClick={() => choose(value)}>{value}</button>) : numberOptions.map((value) => <button className={wrong === value ? "wrong-mini" : ""} disabled={correct} key={value} onClick={() => choose(value)}>{value}</button>)}</div>
    {wrong !== null && !correct && <p className="hint-error">Bir kez daha düşün. İstersen parmaklarınla veya nesneleri gruplayarak çöz.</p>}
    {correct && <div className="repeat-prompt"><b>Doğru cevap! {spoken}</b><button className="round-continue" onClick={() => done(wrong !== null ? 2 : 4)}>Yeni matematik sorusu →</button></div>}
  </div>;
}

function SentenceGame({ day, pack, round, done, speak }: { day: number; pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const sentence = pack.sentences[round % pack.sentences.length];
  const options = useMemo(() => shuffle(sentence.words, day * 2 + round), [sentence, day, round]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [readCount, setReadCount] = useState(0);
  const [wrong, setWrong] = useState(false);
  useEffect(() => { setChosen([]); setReadCount(0); setWrong(false); }, [day, round]);
  const correct = chosen.length === sentence.words.length && chosen.join(" ") === sentence.sentence;

  function choose(word: string) {
    if (chosen.length >= sentence.words.length) return;
    const next = [...chosen, word];
    setChosen(next);
    if (next.length === sentence.words.length && next.join(" ") !== sentence.sentence) {
      setWrong(true);
      window.setTimeout(() => { setChosen([]); setWrong(false); }, 700);
    }
  }
  function markRead() {
    const next = readCount + 1;
    setReadCount(next);
    if (next === 3) window.setTimeout(() => done(wrong ? 2 : 3), 350);
  }
  return (
    <div className="game-card sentence-game">
      <p className="prompt-label">Cümleyi kur. Sonra parmağınla takip ederek üç kez sesli oku.</p>
      <div className={`sentence-answer ${wrong ? "shake" : ""}`}>{chosen.length ? chosen.join(" ") : "Kelimeler buraya gelecek…"}</div>
      {!correct && <div className="word-bank">{options.map((word, index) => <button key={`${word}-${index}`} disabled={chosen.filter(value=>value===word).length > options.slice(0,index).filter(value=>value===word).length} onClick={() => choose(word)}>{word}</button>)}</div>}
      {correct && <div className="read-aloud-box"><button className="listen-button" onClick={() => speak(sentence.sentence)}>🔊 Örnek okumayı dinle</button><div><span>Sesli okuma</span>{[1, 2, 3].map((count) => <button key={count} className={count <= readCount ? "read-done" : ""} disabled={count !== readCount + 1} onClick={markRead}>{count <= readCount ? "✓" : count}</button>)}</div></div>}
      {chosen.length > 0 && !correct && <button className="mini-reset" onClick={() => setChosen([])}>Baştan sırala ↻</button>}
    </div>
  );
}

function StoryGame({ pack, round, done, speak }: { pack: DailyPack; round: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const stories = pack.stories?.length ? pack.stories : [pack.story];
  const story = stories[round % stories.length];
  const answerChoices = useMemo(()=>shuffle(story.choices,round+17),[story,round]);
  const [step, setStep] = useState<"read" | "question" | "write">("read");
  const [readCount, setReadCount] = useState(0);
  const [answerWrong, setAnswerWrong] = useState(false);
  const [typed, setTyped] = useState("");
  const [writeWrong, setWriteWrong] = useState(false);

  function pickAnswer(choice: string) {
    if (choice === story.answer) setStep("write");
    else setAnswerWrong(true);
  }
  function checkWriting() {
    if (normalizeTurkish(typed) === normalizeTurkish(story.dictation)) done(answerWrong || writeWrong ? 3 : 5);
    else setWriteWrong(true);
  }
  return (
    <div className="game-card story-game">
      <div className="story-steps"><span className={step === "read" ? "active" : "done"}>1 Oku</span><i /><span className={step === "question" ? "active" : step === "write" ? "done" : ""}>2 Düşün</span><i /><span className={step === "write" ? "active" : ""}>3 Yaz</span></div>
      {step === "read" && <>
        <div className="story-title"><span>{story.emoji}</span><div><small>KISA ÖYKÜ</small><h2>{story.title}</h2></div></div>
        <p className="story-text">{story.text}</p>
        <div className="story-actions"><button className="listen-button" onClick={() => speak(story.text)}>🔊 Örnek okumayı dinle</button><button className="primary-button small" onClick={() => { const next = readCount + 1; setReadCount(next); if (next >= 2) setStep("question"); }}>Sesli okudum {readCount}/2</button></div>
      </>}
      {step === "question" && <div className="question-box"><span className="question-emoji">🤔</span><h2>{story.question}</h2><button className="listen-button" onClick={()=>speak(story.question)}>🔊 Soruyu dinle</button><div>{answerChoices.map((choice) => <button key={choice} onClick={() => pickAnswer(choice)}>{choice}</button>)}</div>{answerWrong && <><p>Metne bir kez daha göz atıp yeniden düşün.</p><button className="soft-button" onClick={()=>setStep("read")}>Metne dön</button></>}</div>}
      {step === "write" && <div className="writing-box"><span className="question-emoji">✍️</span><p>Önce hoparlöre dokun, sonra duyduğun kelimeyi yaz.</p><button className="listen-button" onClick={() => speak(story.dictation)}>🔊 Kelimeyi dinle</button><div><input value={typed} onChange={(event) => setTyped(event.target.value)} onKeyDown={(event) => event.key === "Enter" && checkWriting()} placeholder="Buraya yaz…" autoFocus aria-label="Duyduğun kelimeyi yaz" /><button onClick={checkWriting}>Kontrol et →</button></div>{writeWrong && <p>Çok yaklaştın. Kelimeyi yavaşça yeniden dinle.</p>}</div>}
    </div>
  );
}

function StoryTimeView({ story, speak, complete, leave }: { story: StoryCard; speak: (text: string) => void; complete: () => void; leave: () => void }) {
  const [readCount, setReadCount] = useState(0);
  const [answerState, setAnswerState] = useState<"waiting" | "wrong" | "correct">("waiting");

  function chooseAnswer(choice: string) {
    setAnswerState(choice === story.answer ? "correct" : "wrong");
  }

  return (
    <div className="storytime-screen">
      <div className="storytime-sky" aria-hidden="true">☁️　✦　☁️</div>
      <button className="storytime-back" onClick={leave}>← Haritaya dön</button>
      <article className="storytime-card">
        <div className="storytime-label">📖 3. DERS BİTTİ · HİKÂYE ZAMANI</div>
        <div className="storytime-heading"><span>{story.emoji}</span><div><small>MATEMATİKTEN ÖNCE OKUMA MOLASI</small><h1>{story.title}</h1></div></div>
        <div className="storytime-words" aria-label="Hikâyedeki zor kelimeler">
          <span><small>3 HECE</small>öğ-ren-mek</span>
          <span><small>4 HECE</small>a-raş-tır-ma</span>
          <span><small>5 HECE</small>kü-tüp-ha-ne-ci</span>
          <span><small>5 HECE</small>de-ğer-len-dir-me</span>
        </div>
        <p className="storytime-text">{story.text}</p>
        <div className="storytime-read-actions">
          <button className="listen-button" onClick={() => speak(story.text)}>🔊 Örnek okumayı dinle</button>
          {[1, 2].map((count) => (
            <button key={count} className={count <= readCount ? "read-complete" : ""} disabled={count !== readCount + 1} onClick={() => setReadCount(count)}>
              {count <= readCount ? "✓" : count}. sesli okuma
            </button>
          ))}
        </div>
        {readCount >= 2 && (
          <div className="storytime-question">
            <small>ŞİMDİ DÜŞÜN</small>
            <h2>{story.question}</h2>
            <div>{story.choices.map((choice) => <button key={choice} disabled={answerState === "correct"} onClick={() => chooseAnswer(choice)}>{choice}</button>)}</div>
            {answerState === "wrong" && <p>Hikâyenin son iki cümlesini yeniden okuyup bir daha düşün.</p>}
            {answerState === "correct" && <div className="storytime-success"><span>🌟</span><div><b>Harika anladın!</b><p>Hikâye tamamlandı. Şimdi dinlenip matematik dersine hazırlanabilirsin.</p></div><button onClick={complete}>Hikâyeyi tamamla, molaya geç →</button></div>}
          </div>
        )}
      </article>
    </div>
  );
}

function BreakView({ seconds, nextActivity, continueNow }: { seconds: number; nextActivity: { label: string; icon: string }; continueNow: () => void }) {
  const done = seconds === 0;
  const progress = Math.min(360, Math.max(0, (1 - seconds / 1200) * 360));
  const movementIndex = Math.min(3, Math.floor((1200 - seconds) / 300));
  const movements = [
    ["🐸", "10 kez kurbağa gibi zıpla!"],
    ["💧", "Bir bardak su iç ve derin nefes al."],
    ["🪟", "Uzağa bakıp gözlerini 20 saniye dinlendir."],
    ["🙆", "Kollarını uzatıp omuzlarını yavaşça çevir."],
  ];
  return (
    <div className="break-screen">
      <div className="break-clouds" aria-hidden="true">☁️　　☁️</div>
      <div className={`break-card ${done ? "break-done" : ""}`}>
        <span className="break-label">{done ? "🔔 MOLA BİTTİ" : "🌿 TENEFFÜS ZAMANI"}</span>
        <div className="break-mascot">🦊</div>
        <h1>{done ? <>Yeni göreve<br />hazırsın!</> : <>Beynin yıldızları<br />yerine yerleştiriyor!</>}</h1>
        <p>{done ? "20 dakikalık teneffüs tamamlandı. Hazır olduğunda sıradaki derse geç." : "Sayaç otomatik ilerliyor. Ekrandan uzaklaş, biraz su iç ve gözlerini dinlendir."}</p>
        <div
          className={`break-countdown-ring ${done ? "ring-done" : ""}`}
          style={{ "--break-progress": `${progress}deg` } as CSSProperties}
          role="timer"
          aria-live="polite"
          aria-label={done ? "Mola süresi tamamlandı" : `Molada ${formatTime(seconds)} kaldı`}
        >
          <div><small>{done ? "TAMAMLANDI" : "KALAN MOLA"}</small><b>{formatTime(seconds)}</b><span>{done ? "✓" : seconds <= 60 ? "Son dakika" : "Geri sayıyor"}</span></div>
        </div>
        {!done && <div className="movement-card"><span>{movements[movementIndex][0]}</span><div><small>MİNİ MOLA GÖREVİ</small><b>{movements[movementIndex][1]}</b></div></div>}
        <p className="next-up">Sırada: <b>{nextActivity.icon} {nextActivity.label}</b></p>
        <button className={done ? "primary-button break-continue" : "soft-button parent-skip"} onClick={continueNow}>{done ? <>Mola bitti, devam et <span>→</span></> : "Yetişkin: molayı erken bitir"}</button>
      </div>
    </div>
  );
}

function RewardsView({ progress, buy, equip }: { progress: Progress; buy: (item: RewardItem) => void; equip: (item: RewardItem) => void }) {
  const equippedItems = REWARD_ITEMS.filter((item) => progress.equipped?.[item.slot] === item.id);
  return (
    <div className="page-wrap simple-page">
      <div className="page-title"><p className="eyebrow">GARDIROP & YILDIZ DÜKKÂNI</p><h1>Oku, biriktir, karakterini süsle</h1><p>Ödüller artık daha değerli. Aldığın eşya otomatik olarak karakterinin üzerine takılır.</p></div>
      <div className="reward-balance"><span>⭐</span><div><small>YILDIZ KUMBARAN</small><b>{progress.stars} yıldız</b></div></div>
      <div className="rewards-layout">
        <aside className="avatar-card">
          <div className="avatar-room">
            <div className="avatar-stars">✦　⭐　✦</div>
            <div className="girl-avatar" aria-label={`${progress.childName} karakteri`}>
              <span className="girl-base">👧</span>
              {equippedItems.map((item) => <span className={`worn-item worn-${item.slot}`} key={item.id} title={item.name}>{item.emoji}</span>)}
            </div>
            <div className="avatar-floor" />
          </div>
          <h2>{progress.childName}</h2>
          <p>{equippedItems.length ? `${equippedItems.length} ödül üzerinde` : "İlk ödülünü bekliyor"}</p>
          <div className="wearing-list">{equippedItems.map((item) => <span key={item.id}>{item.emoji} {item.name}</span>)}</div>
          <small>Bir bölümden başka eşya seçersen aynı türdeki önceki eşya gardıropta saklanır.</small>
        </aside>
        <div className="rewards-grid expanded">
          {REWARD_ITEMS.map((item) => {
            const owned = progress.rewards.includes(item.id);
            const equippedNow = progress.equipped?.[item.slot] === item.id;
            return <article key={item.id} className={`${owned ? "owned" : ""} ${equippedNow ? "equipped" : ""}`}>
              <small className="reward-category">{item.category}</small><span>{item.emoji}</span><h2>{item.name}</h2><p>{owned ? equippedNow ? "Şu an üzerinde" : "Gardırobunda" : `${item.cost} yıldız`}</p>
              <button disabled={!owned && progress.stars < item.cost} onClick={() => owned ? equip(item) : buy(item)}>{owned ? equippedNow ? "Takılı ✓" : "Üzerine tak" : progress.stars < item.cost ? `${item.cost - progress.stars} yıldız kaldı` : "Satın al ve tak"}</button>
            </article>;
          })}
        </div>
      </div>
      <div className="reward-tip">💛 <b>Sabır hedefi:</b> En ucuz ödül bile birkaç çalışma turu ister; büyük taçlar ve özel dostlar uzun süreli emekle açılır.</div>
    </div>
  );
}

function ParentView({ grade, progress, setProgress }: { grade: Grade; progress: Progress; setProgress: React.Dispatch<React.SetStateAction<Progress>> }) {
  const completedLessons = Object.entries(progress.lessonDone).filter(([key,value])=>value&&/^\d+-[0-3]$/.test(key)).length;
  const scores = Object.values(progress.dayScores);
  const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  return (
    <div className="page-wrap simple-page parent-page">
      <div className="page-title"><p className="eyebrow">YETİŞKİN KÖŞESİ</p><h1>Küçük adımları görünür kılın</h1><p>Hedef hız yarışı değil; doğru, anlamlı ve giderek daha akıcı okumadır.</p></div>
      <CurriculumGuide grade={grade} />
      <div className="stats-grid"><article><span>📚</span><small>TAMAMLANAN DERS</small><b>{completedLessons}</b></article><article><span>⭐</span><small>TOPLANAN YILDIZ</small><b>{progress.stars}</b></article><article><span>🎯</span><small>ORTALAMA BAŞARI</small><b>{average}%</b></article><article><span>🔥</span><small>GÜNLÜK SERİ</small><b>{progress.streak}</b></article></div>
      <div className="parent-layout">
        <section className="guide-card">
          <h2>Her derste aynı sakin rutin</h2>
          <ol><li><b>Önce o okusun.</b><span>Bir kelimede 3–4 saniye bekleyin.</span></li><li><b>İpucu verin.</b><span>İlk sesi söyleyin veya kelimeyi hecelerine ayırın.</span></li><li><b>Doğru modeli sunun.</b><span>Kelimeyi siz okuyun, ardından ona tekrar ettirin.</span></li><li><b>Anlamı sorun.</b><span>“Burada ne oldu?” diye kendi sözüyle anlatmasını isteyin.</span></li><li><b>Çabayı övün.</b><span>“Vazgeçmeden yeniden denedin” gibi somut geri bildirim verin.</span></li></ol>
        </section>
        <section className="week-card">
          <h2>30 günlük gelişim basamakları</h2>
          {PHASES.map((phase, index) => <div key={phase.name}><span>{phase.icon}</span><div><small>GÜN {index * 5 + 1}–{phase.end}</small><b>{phase.name}</b><p>{phase.note}</p></div></div>)}
        </section>
      </div>
      <section className="safety-note"><span>🧭</span><div><h3>Ne zaman destek istemeli?</h3><p>Bir ay düzenli çalışmaya rağmen harf–ses eşleştirmede, çok kısa kelimeleri okumada veya duyduğu kelimeyi yazmada belirgin güçlük sürerse sınıf öğretmeni ve okul rehberlik servisiyle görüşün. Bu uygulama tanı koymaz; çocuğun öğrenmesini destekler.</p></div></section>
      <button className="reset-link" onClick={() => { if (window.confirm("Tüm ilerleme ve yıldızlar silinsin mi?")) setProgress(EMPTY_PROGRESS); }}>İlerlemeyi sıfırla</button>
    </div>
  );
}

function NameModal({ name, close, save }: { name: string; close: () => void; save: (name: string) => void }) {
  const [value, setValue] = useState(name === "Minik Okur" ? "" : name);
  return <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal"><button className="modal-close" onClick={close}>×</button><span className="modal-emoji">👋</span><h2>Okurumuza nasıl seslenelim?</h2><p>İsim yalnızca bu cihazda saklanır.</p><input autoFocus maxLength={18} value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => event.key === "Enter" && save(value)} placeholder="Adı" /><button className="primary-button" onClick={() => save(value)}>Kaydet <span>→</span></button></div></div>;
}

function PlanModal({ grade, close }: { grade: Grade; close: () => void }) {
  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Ders ve konu planı"><div className="modal plan-modal"><button className="modal-close" onClick={close} aria-label="Kapat">×</button><CurriculumGuide grade={grade}/><p className="plan-foot">4 × 40 dk ders • Aralarda 20 dk teneffüs • Erken bitirme yetişkin denetiminde kullanılabilir. İlerleme bu sınıf için bu cihazda saklanır.</p></div></div>;
}
