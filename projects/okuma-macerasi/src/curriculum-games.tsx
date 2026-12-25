import { useMemo, useState } from "react";
import { CURRICULUM_SOURCES, GRADE_NOTES, MATH_TOPICS, SOUND_GROUPS, type Grade, type Quiz } from "./curriculum";

export function GradePicker({ choose }: { choose: (grade: Grade) => void }) {
  return <main className="grade-picker">
    <header className="grade-brand"><span className="brand-mark">K</span><b>Okuma Macerası</b></header>
    <div className="grade-intro"><span className="grade-kicker">OKU • KEŞFET • OYNA</span><h1>Bugün hangi<br/><em>sınıftayız?</em></h1><p>Sınıfını seç, maceran başlasın.</p></div>
    <div className="grade-choices">
      <button className="grade-choice grade-one" onClick={()=>choose(1)}>
        <span className="grade-number">1<span>. sınıf</span></span><span className="grade-art" aria-hidden="true">🔤</span>
        <strong>Harflerden dünyaya</strong><span>Sesleri tanı, heceleri birleştir.<br/>Say, keşfet, ilk öykünü oku.</span>
        <span className="grade-tags"><i>Türkçe</i><i>Matematik</i><i>Hayat bilgisi</i></span><b className="grade-enter">1. sınıfa başla →</b>
      </button>
      <button className="grade-choice grade-two" onClick={()=>choose(2)}>
        <span className="grade-number">2<span>. sınıf</span></span><span className="grade-art" aria-hidden="true">🚀</span>
        <strong>Merakla bir adım ileri</strong><span>Öyküleri çöz, cümleler kur.<br/>İşlemleri ve problemleri keşfet.</span>
        <span className="grade-tags"><i>Türkçe</i><i>Matematik</i><i>Hayat bilgisi</i></span><b className="grade-enter">2. sınıfa başla →</b>
      </button>
    </div>
    <p className="grade-footnote">Her açılışta sınıfını seçebilirsin. Her sınıfın ilerlemesi bu tarayıcıda ayrı saklanır.</p>
    <details className="grade-about"><summary>Program hakkında</summary><p>MEB’in yayımladığı 2026 öğretim programları esas alınarak hazırlanmış, 30 duraklık bağımsız destek çalışmasıdır. Tam yıllık ders programının veya öğretmenin yerini almaz; MEB onaylı resmî bir ürün değildir. Duraklar zorunlu günlük hedef değildir.</p><a href="https://mufredat.meb.gov.tr/Programlar.aspx" target="_blank" rel="noreferrer">MEB öğretim programlarını incele ↗</a></details>
  </main>;
}

export function CurriculumQuiz({ quiz, seed, done, speak }: { quiz: Quiz; seed: number; done: (stars: number) => void; speak: (text: string) => void }) {
  const [choice,setChoice]=useState<string|null>(null);
  const [mistakes,setMistakes]=useState(false);
  const correct=choice===quiz.answer;
  const options=useMemo(()=>{
    const values=[...quiz.choices];let state=seed+17;
    for(let i=values.length-1;i>0;i--){state=(state*1664525+1013904223)>>>0;const j=state%(i+1);[values[i],values[j]]=[values[j],values[i]];}
    return values;
  },[quiz.choices,seed]);
  function pick(value:string){if(correct)return;setChoice(value);if(value!==quiz.answer)setMistakes(true);}
  return <section className="game-card curriculum-quiz">
    <span className="quiz-topic">{quiz.topic}</span>
    {quiz.visual&&<div className="quiz-visual">{quiz.visual}</div>}
    <h2>{quiz.prompt}</h2>
    <button className="listen-button" onClick={()=>speak(quiz.prompt)}>🔊 Soruyu dinle</button>
    <div className="quiz-options">{options.map(option=><button key={option} disabled={correct} className={choice===option?(correct?"quiz-correct":"quiz-retry"):""} onClick={()=>pick(option)}>{option}</button>)}</div>
    <div role="status" aria-live="polite">{choice&&!correct&&<p className="quiz-hint">Birlikte düşünelim. Soruyu yeniden dinleyebilir ve başka bir cevap deneyebilirsin.</p>}
      {correct&&<div className="quiz-feedback"><b>✓ Buldun!</b><p>{quiz.explanation}</p><button className="primary-button small" onClick={()=>done(mistakes?2:3)}>Yeni görev →</button></div>}
    </div>
  </section>;
}

export function CurriculumGuide({ grade }: { grade: Grade }) {
  return <section className="curriculum-guide">
    <h2>{grade}. sınıfta neler çalışıyoruz?</h2>
    {GRADE_NOTES[grade].map(note=><p key={note}>{note}</p>)}
    {grade===1&&<div className="sound-groups">{SOUND_GROUPS.map((group,i)=><div key={group}><small>{i*6+1}–{i*6+6}. durak</small><strong>{group}</strong></div>)}</div>}
    <h3>Matematik rotası</h3><ol>{MATH_TOPICS[grade].map((topic,i)=><li key={topic}><b>{i*3+1}–{i*3+3}. durak</b> {topic}</li>)}</ol>
    <p className="curriculum-disclaimer">MEB’in 2026 öğretim programları temel alınmıştır. Bu site bağımsız bir destek materyalidir; MEB onayı anlamına gelmez. Öğretmeninizin işlediği ses grubundan veya konudan başlayın. Bir durak gerektiğinde birkaç güne yayılabilir.</p>
    <div className="curriculum-links">{CURRICULUM_SOURCES.map(source=><a href={source.url} key={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>)}</div>
  </section>;
}
