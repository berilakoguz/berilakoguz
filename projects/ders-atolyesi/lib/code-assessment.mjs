export const codeGradingPolicy='behavior-rubric-v2';
export const rubricWeights={input:20,algorithm:50,output:20,robustness:10};
export const rubricLabels={input:'Girdiyi kullanma',algorithm:'İstenen işlemi yapan algoritma',output:'Sonucu üretme',robustness:'Belirtilen sınırlar ve genellik'};
const round=n=>Math.round(n*100)/100;
export function rubricScore(task){return round(Object.entries(rubricWeights).reduce((sum,[key,weight])=>sum+Number(task.criteria[key].score)*weight/100,0));}
export function testCredit(result){return Number.isFinite(result?.assessment?.credit)?Math.max(0,Math.min(1,result.assessment.credit)):result?.passed?1:0;}
const clean=s=>String(s??'').replace(/\x1b\[[0-9;]*m/g,'').replace(/\r\n?/g,'\n').trim();
const numbers=s=>s.match(/[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?/g)||[];
const result=(credit,formatMatched,message)=>({policy:codeGradingPolicy,credit,passed:credit===1,formatMatched,message});
/** Compares observable values, never source text or the reference algorithm. */
export function assessProgramOutput(task,actual,expected,input=''){
 const out=clean(actual),want=clean(expected),kind=task.simulator;
 if(kind==='caesar'){
  const text=s=>String(s??'').replace(/\r\n?/g,'\n').replace(/\n+$/,'');const got=text(actual),target=text(expected);
  if(got===target)return result(1,true,'Dönüştürülen metin ve anlamlı boşluklar doğru.');
  const prefix=got.slice(0,got.length-target.length);if(target&&got.endsWith(target)&&/(?:giriniz|girin|enter|input|sonuç|sonuc|output|result)\s*[:!?>-]?\s*$/i.test(prefix))return result(1,false,'Dönüştürülmüş metin doğru; istem etiketi puanı düşürmedi.');
  return result(0,false,'Dönüştürülen metinde anlamlı karakter veya boşluk farkı var.');
 }
 if(out===want)return result(1,true,'İstenen çıktı sağlandı.');
 if(kind==='binary'||kind==='convert'&&Number(input.trim().split(/\s+/)[0])===1){
  const tokens=numbers(out.replace(/\b8\s*bit(?:lik)?\b/gi,''));
  if(tokens.length&&tokens.every(t=>/^[01]+$/.test(t))){const bits=tokens.join('');if(bits===want)return result(1,false,'Bitler doğru; açıklama veya boşluk farkı puanı düşürmedi.');if(bits.length<8&&bits.length>0&&parseInt(bits,2)===parseInt(want,2))return result(.8,false,'Sayının ikilik değeri doğru; istenen sekiz basamağa tamamlama eksik.');}
  return result(0,false,'İstenen ikilik gösterim sağlanmadı.');
 }
 if(kind==='convert'){
  const match=out.match(/(?:^|[:=\s])([0-9a-fA-F]{1,2})\s*$/);if(match&&parseInt(match[1],16)===parseInt(want,16))return result(match[1].length===2?1:.8,false,match[1].length===2?'Hex değeri doğru; sunum farkı puanı düşürmedi.':'Hex değeri doğru; istenen iki basamaklı gösterim eksik.');
  return result(0,false,'İstenen hexadecimal gösterim sağlanmadı.');
 }
 if(['array','minimax','reverse','frequency','stats','search','sort','unique','gradebook','textstats'].includes(kind)){
  const got=numbers(out),target=numbers(want),decimal=kind==='stats'||kind==='gradebook'&&Number(input.trim().split(/\s+/).at(-1))===1;
  const same=got.length===target.length&&target.every((v,i)=>Number.isFinite(Number(got[i]))&&(decimal&&i===2?Math.abs(Number(got[i])-Number(v))<.005:Number(got[i])===Number(v)));
  return same?result(1,false,'Sonuç değerleri ve sıraları doğru; etiket, boşluk veya satır farkı puanı düşürmedi.'):result(0,false,'Sonuç değerleri, sayıları veya gerekli sıraları farklı.');
 }
 if(kind==='palindrome'){
  const words=out.toLocaleUpperCase('tr').match(/\b(?:EVET|HAYIR|YES|NO|TRUE|FALSE)\b/g)||[];const yes=['EVET','YES','TRUE'];if(words.length===1&&yes.includes(words[0])===(want==='EVET'))return result(1,false,'Palindrom kararı doğru; eşdeğer ifade kabul edildi.');
  return result(0,false,'Palindrom kararı sağlanmadı.');
 }
 const normalize=s=>task.normalization==='tokens'?s.split(/\s+/).join(' '):s;
 return normalize(out)===normalize(want)?result(1,false,'İstenen çıktı sağlandı.'):result(0,false,'İstenen çıktı sağlanmadı.');
}
export function assessExecution(task,test,execution){const assessment=execution.status==='ok'?assessProgramOutput(task,execution.output,test.expected,test.input):result(0,false,execution.status==='not_submitted'?'Kod gönderilmedi.':execution.status==='compile_error'?'Kod derlenmedi; algoritma için kısmi kredi ayrıca değerlendirilir.':'Program bu testte normal tamamlanmadı.');return {...execution,passed:assessment.passed,assessment};}
