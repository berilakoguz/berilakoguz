import {latestSubmissions,studentSubmissions} from './submission-inbox.mjs';
export const SYSTEM_ID='system-programming';
export const systemSections=[{page:'dashboard',label:'Genel bakış'},{page:'calendar',label:'Ödevlerim'},{page:'lab',label:'Kod laboratuvarı'},{page:'resources',label:'Ders notları'},{page:'progress',label:'Gelişim ve sonuçlar'}];
const systemPages=new Set(['dashboard','calendar','lab','resources','progress','assistant','assignment','report']);
export const inSystemWorkspace=(courseId,page)=>courseId===SYSTEM_ID&&systemPages.has(page);
export function navigationDestination(page,currentCourse){
 if(page==='admin')return {page:'dashboard',courseId:null};
 if(systemPages.has(page))return {page,courseId:SYSTEM_ID};
 if(page==='course')return {page,courseId:currentCourse};
 return {page,courseId:null};
}
export function systemCourseSubmissions(rows,users,studentId='all'){
 return latestSubmissions(studentSubmissions(rows,users,studentId).filter(s=>(s.courseId||SYSTEM_ID)===SYSTEM_ID));
}
export function currentSystemAssignment(assignments,today){return assignments.filter(a=>(a.courseId||SYSTEM_ID)===SYSTEM_ID&&a.state==='published'&&a.date<=today).sort((a,b)=>b.date.localeCompare(a.date)||(b.version||0)-(a.version||0))[0]||null;}
