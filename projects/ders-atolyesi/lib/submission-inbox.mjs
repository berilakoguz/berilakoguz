const courseIdOf=s=>s.courseId||'system-programming';
const timeOf=s=>Date.parse(s.created)||0;
export const submissionPending=s=>s.status!=='completed'||!Number.isFinite(s.total);
export function studentSubmissions(submissions,users,studentId='all'){
 const roles=new Map(users.map(u=>[u.id,u.role]));
 return submissions.filter(s=>roles.get(s.userId)!=='admin'&&(studentId==='all'||s.userId===studentId));
}
export function latestSubmissions(submissions){
 const seen=new Set();return [...submissions].sort((a,b)=>timeOf(b)-timeOf(a)||(b.version||0)-(a.version||0)||b.id.localeCompare(a.id)).filter(s=>{const key=JSON.stringify([s.userId,courseIdOf(s),s.assignmentId]);if(seen.has(key))return false;seen.add(key);return true;});
}
export function submissionMetrics(submissions){
 const pending=submissions.filter(submissionPending),graded=submissions.filter(s=>!submissionPending(s));
 return {total:submissions.length,pending:pending.length,graded:graded.length,average:graded.length?Math.round(graded.reduce((n,s)=>n+s.total,0)/graded.length*100)/100:null};
}
export function buildSubmissionInbox(submissions,users,courses,studentId='all'){
 const history=studentSubmissions(submissions,users,studentId),latest=latestSubmissions(history);
 return {history,latest,...submissionMetrics(latest),queue:latest.filter(submissionPending).sort((a,b)=>timeOf(a)-timeOf(b)||a.id.localeCompare(b.id)),courses:courses.map(course=>{const rows=latest.filter(s=>courseIdOf(s)===course.id);return {course,...submissionMetrics(rows)};})};
}
export function inboxRows(inbox,{courseId='all',status='all',search='',history=false,users=[]}={}){
 const query=search.trim().toLocaleLowerCase('tr-TR'),names=new Map(users.map(u=>[u.id,u.name||'']));
 return (history?inbox.history:inbox.latest).filter(s=>(courseId==='all'||courseIdOf(s)===courseId)&&(status==='all'||(status==='pending'?submissionPending(s):!submissionPending(s)))&&(!query||[s.title,s.topic,names.get(s.userId)].join(' ').toLocaleLowerCase('tr-TR').includes(query))).sort((a,b)=>timeOf(b)-timeOf(a)||b.id.localeCompare(a.id));
}
