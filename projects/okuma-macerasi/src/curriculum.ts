import { packForDay, packForLesson, type DailyPack, type WordCard, type StoryCard } from "./daily-content";

export type Grade = 1 | 2;
export type Quiz = { topic: string; prompt: string; choices: string[]; answer: string; explanation: string; visual?: string; listenFirst?: boolean };
export const SOUND_GROUPS = ["a n e t i l", "o k u r ı m", "ü s ö y d z", "ç b g c ş", "p h v ğ f j"];
export const CURRICULUM_SOURCES = [
  { title: "MEB • Güncel öğretim programları", url: "https://mufredat.meb.gov.tr/Programlar.aspx" },
  { title: "Türkçe • 1. sınıf ses grupları", url: "https://tymm.meb.gov.tr/ilkokul-turkce-dersi/unite/265" },
  { title: "Türkçe • 2. sınıf", url: "https://tymm.meb.gov.tr/ilkokul-turkce-dersi/unite/353" },
  { title: "Matematik • 1. sınıf", url: "https://tymm.meb.gov.tr/ilkokul-matematik-dersi/unite/99" },
  { title: "Matematik • 2. sınıf", url: "https://tymm.meb.gov.tr/ilkokul-matematik-dersi/unite/164" },
  { title: "Hayat bilgisi", url: "https://tymm.meb.gov.tr/ogretim-programlari/hayat-bilgisi-dersi/2" },
];
const word = (text: string, emoji: string, parts: string): WordCard => ({ word: text, emoji, syllables: parts.split("-") });
const WORD_GROUPS: WordCard[][] = [
  [word("at","🐴","at"),word("el","✋","el"),word("et","🥩","et"),word("tel","🧵","tel"),word("nal","🧲","nal"),word("anne","👩","an-ne"),word("nane","🌿","na-ne"),word("tane","🔵","ta-ne"),word("nine","👵","ni-ne"),word("aile","👪","a-i-le"),word("alet","🛠️","a-let"),word("lale","🌷","la-le")],
  [word("okul","🏫","o-kul"),word("kalem","✏️","ka-lem"),word("elma","🍎","el-ma"),word("armut","🍐","ar-mut"),word("orman","🌳","or-man"),word("kule","🗼","ku-le"),word("limon","🍋","li-mon"),word("kutu","📦","ku-tu"),word("kilim","🧶","ki-lim"),word("mantar","🍄","man-tar"),word("ekmek","🍞","ek-mek"),word("kilit","🔐","ki-lit")],
  [word("üzüm","🍇","ü-züm"),word("yüzük","💍","yü-zük"),word("ördek","🦆","ör-dek"),word("yıldız","⭐","yıl-dız"),word("deniz","🌊","de-niz"),word("oyun","🎲","o-yun"),word("simit","🥯","si-mit"),word("masa","🪑","ma-sa"),word("sandalye","🪑","san-dal-ye"),word("koyun","🐑","ko-yun"),word("süt","🥛","süt"),word("öykü","📖","öy-kü")],
  [word("çiçek","🌷","çi-çek"),word("balık","🐟","ba-lık"),word("gemi","🚢","ge-mi"),word("ceket","🧥","ce-ket"),word("şemsiye","☂️","şem-si-ye"),word("güneş","☀️","gü-neş"),word("çanta","🎒","çan-ta"),word("bebek","👶","be-bek"),word("bisiklet","🚲","bi-sik-let"),word("çekirdek","🌻","çe-kir-dek"),word("bayrak","🇹🇷","bay-rak"),word("bulut","☁️","bu-lut")],
  [word("papatya","🌼","pa-pat-ya"),word("havuç","🥕","ha-vuç"),word("vapur","⛴️","va-pur"),word("yağmur","🌧️","yağ-mur"),word("fil","🐘","fil"),word("jet","✈️","jet"),word("kelebek","🦋","ke-le-bek"),word("portakal","🍊","por-ta-kal"),word("penguen","🐧","pen-gu-en"),word("fener","🔦","fe-ner"),word("havlu","🧺","hav-lu"),word("tavşan","🐰","tav-şan")],
];

// Each row is an original practice text; early text uses only its cumulative sound group.
const FIRST_STORIES: [string,string,string,string,string,string,string][] = [
  ["Lale","Ela, lale al. Ali, lale ile nane al.","Ela ne alsın?","Lale","Nane","Alet","lale"],
  ["Nane","Anne, nane al. Nine, nane ile lale al.","Nane alan kim?","Anne","Ali","Ela","nane"],
  ["Alet","Ali, alet al. Ela, tel al.","Teli kim alsın?","Ela","Nine","Anne","alet"],
  ["At","Ali, ata el et. Ela, ata el et.","Ali neye el etsin?","Ata","Laleye","Nane ile tele","at"],
  ["Aile","Anne ile nine el ele. Ali ile Ela el ele.","Anne kiminle el ele?","Nine","Ali","Ela","anne"],
  ["El Ele","Ela ile Ali el ele. Anne ile nine el ele.","Ela kiminle el ele?","Ali","Anne","Nine","nine"],
  ["Elma","Ela, on elma al. Anne, elmaları kokla.","Ela ne alsın?","Elma","Armut","Limon","elma"],
  ["Okul","Ali erken kalkar. Okula kalem alır.","Ali okula ne alır?","Kalem","Armut","Limon","okul"],
  ["Limon","Nine iki limon alır. Ali limonları koklar.","Nine ne alır?","Limon","Elma","Kilim","limon"],
  ["Kutu","Ela kutu alır. Kalemleri kutular.","Ela neyi kutular?","Kalemleri","Armutları","Kilimleri","kutu"],
  ["Kilim","Anne kilim alır. Ela kilimi anneme anlatır.","Kilimi kim anlatır?","Ela","Ali","Nine","kilim"],
  ["Orman","Ali ormana iner. Ormanı anneme anlatır.","Ali nereyi anlatır?","Ormanı","Okulu","Kuleyi","orman"],
  ["Üzüm","Deniz üzüm alır. Üzümleri yıkar. Sonra üzüm yer.","Deniz yemeden önce ne yapar?","Üzümleri yıkar","Uyur","Oyun oynar","üzüm"],
  ["Ördek","Ördek suda yüzer. Deniz ördeklere uzaktan el sallar.","Ördek nerede yüzer?","Suda","Kumda","Masada","ördek"],
  ["Simit","Oya simit alır. Simidi annesi ile yer.","Oya simidi kiminle yer?","Annesi ile","Ali ile","Nine ile","simit"],
  ["Yıldız","Deniz yıldızları izler. Sonra annesine anlatır.","Deniz neyi izler?","Yıldızları","Ördekleri","Kilimleri","yıldız"],
  ["Masa","Mert masayı düzenler. Kalemini masaya koyar.","Mert kalemini nereye koyar?","Masaya","Kutuya","Kuleye","masa"],
  ["Öykü","Oya öykü okur. Sonra öyküyü annesine anlatır.","Oya ne okur?","Öykü","Menü","Not","öykü"],
  ["Çiçek","Ece çiçek ekti. Çiçekleri suladı. Çiçekler büyüdü.","Çiçekler neden büyüdü?","Ece suladı","Ece uyudu","Ece kitap okudu","çiçek"],
  ["Gemi","Can gemiyi izledi. Gemi denizde ilerledi.","Gemi nerede ilerledi?","Denizde","Karada","Gökte","gemi"],
  ["Çanta","Ece çantasını düzenledi. Kitabını çantasına koydu.","Ece kitabını nereye koydu?","Çantasına","Masaya","Dolaba","çanta"],
  ["Güneş","Bulutlar uzaklaştı. Güneş çıktı. Çocuklar neşelendi.","Çocuklar neden neşelendi?","Güneş çıktı","Çanta kayboldu","Kitap yırtıldı","güneş"],
  ["Bisiklet","Can bisikletine bindi. Kaskını taktıktan sonra yola çıktı.","Can yola çıkmadan ne yaptı?","Kaskını taktı","Oyun oynadı","Resim çizdi","bisiklet"],
  ["Bayrak","Okulda bayrak asıldı. Çocuklar saygıyla bayrak izledi.","Okulda ne asıldı?","Bayrak","Kilim","Çanta","bayrak"],
  ["Yağmur","Yağmur başlayınca Elif şemsiyesini açtı. Arkadaşını da yanına çağırdı.","Elif neden şemsiyesini açtı?","Yağmur başladı","Güneş battı","Ders bitti","yağmur"],
  ["Papatya","Efe bahçede bir papatya gördü. Çiçeği koparmadan resmini çizdi.","Efe papatyayı ne yaptı?","Resmini çizdi","Kopardı","Sakladı","papatya"],
  ["Havuç","Tavşan havucu kokladı. Sonra küçük küçük yemeye başladı.","Tavşan önce ne yaptı?","Havucu kokladı","Uyudu","Zıpladı","havuç"],
  ["Kelebek","Bir kelebek çiçeğe kondu. Efe kelebeği sessizce izledi.","Efe kelebeği nasıl izledi?","Sessizce","Bağırarak","Koşarak","kelebek"],
  ["Vapur","Elif ailesiyle vapura bindi. Denizden şehri izlemek onu sevindirdi.","Elif kiminle vapura bindi?","Ailesiyle","Öğretmeniyle","Komşusuyla","vapur"],
  ["Paylaşım","Efe portakalını ikiye ayırdı. Yarısını arkadaşına verdi. İkisi de gülümsedi.","Efe portakalını ne yaptı?","Paylaştı","Sakladı","Düşürdü","portakal"],
];

export function lessonPack(grade: Grade, day: number, index = 0): DailyPack {
  if (grade === 2) return packForLesson(day, index);
  const d = Math.min(29, Math.max(0, day - 1));
  const group = Math.floor(d / 6);
  const pool = [...WORD_GROUPS[group], ...(group ? WORD_GROUPS[group - 1] : [])];
  const offset = (d % 6) * 2;
  const words = [...pool.slice(offset), ...pool.slice(0, offset)];
  const [title, text, question, answer, wrong1, wrong2, dictation] = FIRST_STORIES[d];
  const story: StoryCard = {title, text, question, choices:[answer,wrong1,wrong2],answer,dictation,emoji:words[0].emoji};
  return {theme:`${group + 1}. ses grubu`,icon:"🔤",mission:`${title} Macerası`,skill:`${SOUND_GROUPS[group]} sesleriyle okuma ve yazma`,words,sentences:text.split(/(?<=[.!?])\s+/).map(sentence=>({sentence,words:sentence.split(" ")})),story};
}

export const MATH_TOPICS: Record<Grade, string[]> = {
  1: ["Nesneleri sayıyorum", "Sayıları karşılaştırıyorum", "Ritmik sayıyorum", "Toplama yapıyorum", "Çıkarma yapıyorum", "Problemi çözüyorum", "Şekilleri keşfediyorum", "Ölçüp karşılaştırıyorum", "Paraları tanıyorum", "Verileri okuyorum"],
  2: ["Onluk ve birlik", "Sayı örüntüleri", "Toplama yapıyorum", "Çıkarma yapıyorum", "Çarpma bahçesi", "Eşit paylaşıyorum", "Şekiller ve simetri", "Ölçme atölyesi", "Saat ve para", "Veri dedektifi"],
};
export function mathTopic(grade: Grade, day: number) { return MATH_TOPICS[grade][Math.min(9, Math.floor((day - 1) / 3))]; }

function q(topic: string, prompt: string, answer: string | number, wrong: (string|number)[], explanation: string, visual?: string): Quiz {
  return {topic,prompt,answer:String(answer),choices:[...new Set([answer,...wrong].map(String))],explanation,visual};
}
function numeric(topic: string, prompt: string, answer: number, explanation: string, visual?: string) {
  return q(topic,prompt,answer,[answer+1, Math.max(0,answer-1),answer+2].filter(x=>x!==answer),explanation,visual);
}

export function mathQuiz(grade: Grade, day: number, round: number): Quiz {
  const unit = Math.min(9,Math.floor((day-1)/3));
  const seed=day*13+round*11;
  const topic=mathTopic(grade,day);
  if (grade === 1) {
    const n=1+seed%20;
    if(unit===0) return numeric(topic,"Kaç yıldız var?",n,`Her yıldızı bir kez say: toplam ${n}.`,"⭐ ".repeat(n));
    if(unit===1) { const b=(seed*3)%20; return q(topic,`${n} ile ${b} sayısını karşılaştır.`, n===b?"Eşit":n>b?"İlk sayı daha büyük":"İlk sayı daha küçük",["Eşit","İlk sayı daha büyük","İlk sayı daha küçük"],`${n}, ${b} sayısından ${n===b?"ne büyük ne küçüktür; eşittir":n>b?"büyüktür":"küçüktür"}.`); }
    if(unit===2) { const step=[1,2,5,10][round%4]; const start=(seed%(step===2?7:8))*step; const next=start+step*3; return numeric(topic,`${start}, ${start+step}, ${start+step*2}, ?`,next,`Her adımda ${step} ekliyoruz.`); }
    if(unit<=5) {
      const a=1+seed%18; const subtract=unit===4||(unit===5&&round%2===1);
      const b=subtract ? seed%(a%10+1) : seed%(Math.min(9-a%10,20-a)+1);
      const ans=subtract?a-b:a+b;
      const prompt=unit===5 ? (subtract?`Sepette ${a} elma var. ${b} elma yenirse kaç elma kalır?`:`Kutuda ${a} kalem var. ${b} kalem daha konursa kaç kalem olur?`) : `${a} ${subtract?"−":"+"} ${b} = ?`;
      return numeric(topic,prompt,ans,`${a} ${subtract?"−":"+"} ${b} = ${ans}. Nesneleri ${subtract?"azaltarak":"birleştirerek"} kontrol edebilirsin.`);
    }
    if(unit===6) { const shapes=[["Üçgen","3"],["Kare","4"],["Dikdörtgen","4"],["Çember","0"]]; const [shape,count]=shapes[(round+day)%4]; const feature=round%2===0?"kenarı":"köşesi";return q(topic,`${shape} şeklinin kaç ${feature} vardır?`,count,["0","3","4"],`${shape} şeklinin ${count} ${feature} vardır.`); }
    if(unit===7) { const a=3+seed%5,b=2+(seed*3)%7; return q(topic,`Mavi şerit ${a} ataç, sarı şerit ${b} ataç uzunluğunda. Hangisi daha uzun?`,a===b?"Uzunlukları eşit":a>b?"Mavi şerit":"Sarı şerit",["Mavi şerit","Sarı şerit","Uzunlukları eşit"],`Aynı büyüklükte ataçlarla ölçtük. ${a} ile ${b} sayılarını karşılaştırırız.`); }
    if(unit===8) { const values=[1,5,10,20];const price=values[round%4];return q(topic,`Üzerinde ${price} TL yazan paranın değeri kaç Türk lirasıdır?`,price,values.filter(v=>v!==price),`TL, Türk lirasının kısaltmasıdır. Bu paranın değeri ${price} Türk lirasıdır.`,`${price} TL`); }
    const a=1+seed%8,b=a+1;
    return q(topic,`Sınıf oylaması: elma ${a} oy, armut ${b} oy. En çok hangisi seçildi?`,"Armut",["Elma","Oylar eşit"],`Armut ${b} oy aldı; ${b}, ${a} sayısından büyük.`,`${"🍎".repeat(a)}\n${"🍐".repeat(b)}`);
  }
  const a=10+seed%80,b=1+(seed*3)%Math.min(100-a,a);
  if(unit===0) {const tens=Math.floor(a/10),ones=a%10;return q(topic,`${a} sayısında kaç onluk ve birlik var?`,`${tens} onluk ${ones} birlik`,[`${ones} onluk ${tens} birlik`,`${tens+1} onluk ${ones} birlik`],`${tens} × 10 + ${ones} = ${a}.`);}
  if(unit===1) {const step=[2,3,4,5,10][round%5],start=(seed%5)*step;return numeric(topic,`${start}, ${start+step}, ${start+2*step}, ?`,start+3*step,`Örüntüde ${step}'er artış var.`);}
  if(unit===2) return numeric(topic,`${a} + ${b} = ?`,a+b,`Önce onluk ve birlikleri düşün: ${a} + ${b} = ${a+b}.`);
  if(unit===3) return numeric(topic,`${a} − ${b} = ?`,a-b,`${a} sayısından ${b} eksiltiriz. Sonuç ${a-b}.`);
  if(unit===4) {const groups=1+seed%5,count=1+(seed*3)%10;return numeric(topic,`${groups} sepette ${count}'ar elma var. Toplam kaç elma var?`,groups*count,`${Array(groups).fill(count).join(" + ")} = ${groups*count}. ${count} × ${groups} = ${groups*count}.`,"🧺 ".repeat(groups));}
  if(unit===5) {const divisor=[2,3,4,5][round%4],quotient=1+seed%Math.floor(20/divisor),total=divisor*quotient;return numeric(topic,`${total} boncuğu ${divisor} çocuğa eşit paylaştır. Her çocuk kaç boncuk alır?`,quotient,`${total} ÷ ${divisor} = ${quotient}. Her çocuk aynı sayıda boncuk alır.`);}
  if(unit===6) { const shapes=[q(topic,"Bir kareyi ortadan katlayınca iki taraf çakışıyor. Bu neyi gösterir?","Simetriyi",["Toplamayı","Uzunluğu"],"Simetrik bir şeklin iki parçası katlandığında üst üste çakışabilir."),q(topic,"Bir küpün kaç yüzü vardır?",6,[4,5,8],"Küpün 6 yüzü vardır. Bir zarın yüzlerini sayabilirsin.","🎲"),q(topic,"Bir top hangi geometrik cisme benzer?","Küre",["Küp","Silindir"],"Küre top gibi yuvarlak bir geometrik cisimdir.","⚽"),q(topic,"Bir konserve kutusu hangi geometrik cisme benzer?","Silindir",["Küre","Küp"],"Silindirin iki dairesel tabanı bulunur."),q(topic,"Dikdörtgenin kaç köşesi vardır?",4,[3,5,6],"Dikdörtgenin dört kenarı ve dört köşesi vardır."),q(topic,"Üçgenin kaç kenarı vardır?",3,[4,0,6],"Üçgenin üç kenarı ve üç köşesi vardır."),q(topic,"Dairenin köşesi var mıdır?","Yoktur",["3 köşesi vardır","4 köşesi vardır"],"Daire yuvarlak bir bölgedir; köşesi yoktur.")];return shapes[(round+day)%shapes.length]; }
  if(unit===7) {const cases=[q(topic,"Bir kalemin uzunluğunu hangi birimle ölçmek daha uygun?","Santimetre",["Kilogram","Gram"],"Santimetre kısa uzunlukları ölçmek için uygundur."),q(topic,"Bir karpuzun kütlesi için hangi birim uygundur?","Kilogram",["Metre","Santimetre"],"Kütleyi kilogram ile ifade edebiliriz."),q(topic,"Bir sürahi 4 bardak, diğeri 6 aynı bardak su alıyor. Hangisi daha çok su alır?","6 bardak alan sürahi",["4 bardak alan sürahi","İkisi eşit"],"Aynı bardaklarla ölçtüğümüz için 6 bardak alan sürahi daha çok su alır."),q(topic,"Bir bütün 4 eş parçaya ayrılıyor. Bir parçası nedir?","Çeyrek",["Yarım","Bütün"],"Bütünün dört eş parçasından her biri çeyrektir.")];return cases[round%cases.length];}
  if(unit===8) {const hour=1+seed%12; const minutes=["00","15","30","45"][Math.floor(round/2)%4]; const label=minutes==="00"?`${hour} tam`:minutes==="15"?`${hour} çeyrek geçiyor`:minutes==="30"?`${hour} buçuk`:`${hour===12?1:hour+1} çeyrek var`;if(round%2===0)return q(topic,`Saat ${hour}.${minutes}. Nasıl söyleriz?`,label,[`${hour===12?1:hour+1} buçuk`,`${hour} beş geçiyor`],`Saat ${hour}.${minutes}: ${label}.`);const price=5+seed%15;return numeric(topic,`${price} TL'lik defter için 20 TL verdin. Para üstün kaç TL?`,20-price,`20 − ${price} = ${20-price} TL.`);}
  const cats=2+seed%8,dogs=2+(seed*3)%7;return numeric(topic,`Hayvan anketi: kedi ${cats} oy, köpek ${dogs} oy. Toplam kaç oy var?`,cats+dogs,`Tablodaki oyları toplarız: ${cats} + ${dogs} = ${cats+dogs}.`,`🐱 ${cats} oy\n🐶 ${dogs} oy`);
}

const OPPOSITES=[["büyük","küçük"],["uzun","kısa"],["sıcak","soğuk"],["hızlı","yavaş"],["açık","kapalı"],["gece","gündüz"],["eski","yeni"],["az","çok"],["temiz","kirli"],["ağır","hafif"]];
const SYNONYMS=[["okul","mektep"],["öğrenci","talebe"],["öğretmen","muallim"],["cevap","yanıt"],["soru","sual"],["kelime","sözcük"],["öykü","hikâye"],["yıl","sene"],["hediye","armağan"],["doktor","hekim"]];
export function languageQuiz(grade: Grade, day: number, round: number, pack: DailyPack): Quiz {
  const target=pack.words[round%pack.words.length];
  if(grade===1) {
    const mode=round%3;
    if(mode===0) {const answer=target.word[0].toLocaleUpperCase("tr-TR");return q("Ses ve harf",`“${target.word}” sözcüğünün ilk harfi hangisi?`,answer,SOUND_GROUPS.slice(0,Math.ceil(day/6)).join(" ").toLocaleUpperCase("tr-TR").split(" ").filter(x=>x!==answer).slice(0,3),`“${target.word}” ${answer} harfiyle başlar. Sözcüğü bir de sen söyle.`);}
    if(mode===1) return numeric("Hece ritmi",`“${target.word}” kaç hece?`,target.syllables.length,`${target.syllables.join(" – ")}: ${target.syllables.length} hece. Her hecede bir kez alkışla.`);
    const upper=target.word.toLocaleUpperCase("tr-TR");return q("Büyük ve küçük harf",`${upper} sözcüğünün küçük harfle yazılışı hangisi?`,target.word,pack.words.filter(x=>x.word!==target.word).slice(0,3).map(x=>x.word),`${upper} → ${target.word}`);
  }
  const mode=(round+day)%5;
  if(mode===0) {const pair=OPPOSITES[(round+day)%OPPOSITES.length];return q("Zıt anlam",`“${pair[0]}” sözcüğünün zıt anlamlısı hangisi?`,pair[1],OPPOSITES.filter(p=>p[1]!==pair[1]).slice(0,3).map(p=>p[1]),`${pair[0]} ve ${pair[1]} birbirinin zıt anlamlısıdır.`);}
  if(mode===1) { const items=[["Yağmur başladı. Ece ıslanmamak için ... açtı.","şemsiyesini","kitabını","defterini"],["Ali yorulunca biraz ... .","dinlendi","hızlandı","koştu"],["Karanlık odada görmek için ... yaktık.","ışığı","suyu","masayı"],["Saksının toprağı kuruduğu için ... .","suladık","boyadık","kapattık"]];const [prompt,answer,w1,w2]=items[Math.floor(round/5)%items.length];return q("Anlamlı tamamla",prompt,answer,[w1,w2],`Cümledeki ipucu doğru sözcüğü buldurur: ${answer}.`); }
  if(mode===2) {const question=(round%2===0);return q("Noktalama",question?"Nereye gidiyorsun__  Hangi işaret gelmeli?":"Ece kitabını okudu__  Hangi işaret gelmeli?",question?"?":".",[".","?",","],question?"Soru cümlesinin sonuna soru işareti gelir.":"Tamamlanmış bildirme cümlesinin sonuna nokta gelir.");}
  if(mode===3) { const sentence=pack.sentences[Math.floor(round/5)%pack.sentences.length].sentence;return q("Yazım", "Hangi cümle doğru yazılmış?",sentence,[sentence[0].toLocaleLowerCase("tr-TR")+sentence.slice(1),sentence.replace(/[.!?]$/,"")],"Cümle ve özel ad büyük harfle başlar. Cümle sonuna uygun noktalama işareti gelir."); }
  return numeric("Hece ve sözcük",`“${target.word}” kaç heceden oluşur?`,target.syllables.length,`${target.syllables.join(" – ")} → ${target.syllables.length} hece.`);
}

const LIFE: [string,string,string,string[],string][] = [
  ["Okulum ve ben","Arkadaşın konuşurken ne yaparsın?","Sözünü bitirmesini beklerim",["Sözünü keserim","Bağırırım"],"Dinlemek ve sırayla konuşmak birbirimizi anlamamızı sağlar."],
  ["Sağlığım ve güvenliğim","Yemekten önce ne yaparsın?","Ellerimi yıkarım",["Oyuncakları dağıtırım","Koşarım"],"Ellerimizi su ve sabunla yıkamak temizlik alışkanlığıdır."],
  ["Ailem ve toplum","Evde yapabileceğin bir sorumluluk hangisi?","Oyuncaklarımı toplamak",["Eşyaları kırmak","Musluğu açık bırakmak"],"Yaşımıza uygun görevleri paylaşarak ailemize yardımcı oluruz."],
  ["Yaşadığım yer","Yolun karşısına nereden geçmeliyiz?","Yaya geçidinden",["Araçların arasından","Rastgele bir yerden"],"Yaya geçidini kullanır, ışıkları ve yolu kontrol ederiz. Küçük çocuklar yetişkinle geçer."],
  ["Ülkem ve bayramlar","23 Nisan hangi bayramdır?","Ulusal Egemenlik ve Çocuk Bayramı",["Cumhuriyet Bayramı","Zafer Bayramı"],"23 Nisan, Ulusal Egemenlik ve Çocuk Bayramı'dır."],
  ["Doğa ve çevre","Dişlerini fırçalarken suyu korumak için ne yaparsın?","Kullanmadığımda musluğu kapatırım",["Musluğu hep açık tutarım","Suyu yere dökerim"],"İhtiyacımız kadar su kullanmak kaynakları korur."],
  ["Duygularım","Bir oyunu kaybettiğinde ne yapabilirsin?","Derin nefes alıp yeniden deneyebilirim",["Arkadaşıma vurabilirim","Oyunu kırabilirim"],"Üzülmek doğal. Duygularımızı konuşarak ve sakinleşerek ifade edebiliriz."],
  ["Güvenli yaşam","Tanımadığın biri senden adresini istiyor. Ne yaparsın?","Güvendiğim yetişkine söylerim",["Hemen adresimi veririm","Onunla giderim"],"Kişisel bilgilerimizi tanımadığımız kişilerle paylaşmayız."],
  ["Dayanışma","Yeni arkadaşın oyunun kuralını bilmiyor. Ne yaparsın?","Kuralları anlatıp oyuna çağırırım",["Onunla alay ederim","Onu dışlarım"],"Herkesin katılmasına yardımcı olmak dayanışmadır."],
  ["Doğa gözlemi","Bitkinin büyümesini nasıl izleyebilirsin?","Düzenli gözlem yapıp çizerek",["Her gün yapraklarını kopararak","Susuz bırakarak"],"Gözlemlerimizi kaydetmek değişimleri fark etmemize yardımcı olur."],
  ["Cumhuriyet","Türkiye Cumhuriyeti'nin kurucusu kimdir?","Mustafa Kemal Atatürk",["Mehmet Âkif Ersoy","Nasrettin Hoca"],"Türkiye Cumhuriyeti'nin kurucusu Mustafa Kemal Atatürk'tür."],
  ["Tasarruf","Boş odadan çıkarken ne yaparsın?","Işığı kapatırım",["Tüm lambaları açarım","Pencereye kâğıt atarım"],"Gereksiz yanan lambaları kapatmak enerji tasarrufu sağlar."],
];
export function lifeQuiz(grade: Grade, day: number, round: number): Quiz {
  const row=LIFE[(day-1+round+(grade===2?3:0))%LIFE.length];
  return q(row[0],row[1],row[2],row[3],row[4]);
}

export const GRADE_NOTES: Record<Grade,string[]> = {
  1:["Türkçe: beş ses grubu, hece birleştirme, sözcük yazma, dinleme ve kısa metni anlama.","Matematik: 20'ye kadar sayılar; 100'e kadar birer, beşer, onar, 20'ye kadar ikişer sayma; 20 içinde eldesiz toplama ve onluk bozmadan çıkarma; şekil, ölçme, para ve veri çalışmaları.","Hayat bilgisi: okul, aile, sağlıklı ve güvenli yaşam, ülkemiz, doğa ve kaynakları koruma."],
  2:["Türkçe: akıcı okuma, metin soruları, sözcük anlamı, hece, yazım ve noktalama çalışmaları.","Matematik: 100'e kadar sayılar ve toplama–çıkarma, sınıf düzeyinde çarpma ve kalansız bölme, şekiller, ölçme, zaman, para ve veri çalışmaları.","Hayat bilgisi: sorumluluk, dayanışma, güvenlik, millî değerler, çevre ve tasarruf."],
};
