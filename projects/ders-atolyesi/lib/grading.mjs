import {codeGradingPolicy,rubricWeights,rubricScore,testCredit} from './code-assessment.mjs';
export function normalize(value,mode='trim'){const s=String(value??'').replace(/\r\n/g,'\n');return mode==='exact'?s:mode==='tokens'?s.trim().split(/\s+/).join(' '):s.trim();}
export function gradeKnowledge(a,d){const answers=a.questions.map((q,i)=>({index:i,selected:d.answers[i]??null,correct:q.correct,ok:d.answers[i]===q.correct,explanation:q.explanation,topic:q.topic,text:q.text,options:q.options}));const correct=answers.filter(x=>x.ok).length;const empty=answers.filter(x=>x.selected===null).length;const outputOk=d.predictionType===a.output.type&&(a.output.type==='normal'?normalize(d.prediction)===normalize(a.output.expected):true);return {answers,correct,empty,wrong:10-correct-empty,outputOk,quizScore:correct/10*a.weights.quiz,outputScore:outputOk?a.weights.output:0};}
export function scores(a,k,results,review,manual){
 const round=n=>Math.round(n*100)/100,tasks=[a.programming,a.programming2].filter(Boolean),tests=tasks.flatMap((task,taskIndex)=>task.tests.map(t=>({...t,taskIndex}))),completed=results.length===tests.length;
 const modern=review?.policy===codeGradingPolicy,modernPending=modern||results.some(r=>r.assessment?.policy===codeGradingPolicy);
 const taskScores=tasks.map((task,index)=>{
  const indices=tests.map((t,i)=>t.taskIndex===index?i:-1).filter(i=>i>=0),done=indices.every(i=>results[i]!==undefined),total=indices.reduce((sum,i)=>sum+tests[i].weight,0),credit=indices.reduce((sum,i)=>sum+testCredit(results[i])*tests[i].weight,0),rubric=review?.taskReviews?.find(t=>t.taskIndex===index);
  let codeScore=modern&&rubric&&(done||review.evidenceMode==='static')?rubricScore(rubric):null,capReason=null;
  if(codeScore!==null&&done&&indices.every(i=>results[i].status==='not_submitted')){codeScore=0;capReason='Kod gönderilmedi.';}
  else if(codeScore!==null&&done&&indices.every(i=>results[i].status==='compile_error')&&codeScore>60){codeScore=60;capReason='Derlenmeyen kodda kısmi kredi üst sınırı 60.';}
  return {title:task.title,correctness:done?round(credit/total*100):null,...(modern?{codeScore,criteria:rubric?.criteria||null,summary:rubric?.summary||'',capReason}:{} )};
 });
 const correctness=completed?round(taskScores.reduce((sum,t)=>sum+t.correctness,0)/tasks.length):null,cw=a.codeWeights;
 const automatic=modern?taskScores.every(t=>t.codeScore!==null)?round(taskScores.reduce((s,t)=>s+t.codeScore,0)/tasks.length):null:completed&&review?Math.round(correctness*cw.tests+review.logic*cw.logic+review.quality*cw.quality+review.safety*cw.safety)/100:null;
 const codeScore=manual!==null&&manual!==undefined?manual:automatic;
 return {correctness,taskScores,codeScore,total:codeScore===null?null:round(k.quizScore+k.outputScore+codeScore*a.weights.code/100),knownPoints:round(k.quizScore+k.outputScore+(modernPending?codeScore??0:(correctness??0)*cw.tests/100)*a.weights.code/100),...(modern?{gradingPolicy:codeGradingPolicy,rubricWeights,assessmentSource:review.source,evidenceMode:review.evidenceMode,gradedAt:review.gradedAt}:{})};
}
