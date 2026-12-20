import { Platform } from 'react-native';

// Only the static Pages build uses session data. No submission leaves the tab.
export const demo = Platform.OS === 'web' && typeof window !== 'undefined' &&
  window.location?.hostname === 'nix177.github.io';
const examples = [
  {id:1,title:'Finding a quiet study space near campus',description:'Library listings do not show which rooms still have seats.',score:18,tags:['campus','access'],isFounding:true,voted:false},
  {id:2,title:'Keeping track of borrowed tools',description:'Who has the shared drill, and when will it be back?',score:12,tags:['sharing'],isFounding:false,voted:false},
  {id:3,title:'Comparing accessible walking routes',description:'A short route can include stairs or inaccessible crossings.',score:9,tags:['access','travel'],isFounding:false,voted:false}
];
const key='frustra.local.examples.1';
if(demo){
  try{
    const saved=JSON.parse(sessionStorage.getItem(key)||'null');
    if(Array.isArray(saved)&&saved.length&&saved.every(row=>row && Number.isSafeInteger(row.id) && typeof row.title==='string' && typeof row.description==='string' && Array.isArray(row.tags) && row.tags.every((x:unknown)=>typeof x==='string') && Number.isSafeInteger(row.score) && typeof row.voted==='boolean' && typeof row.isFounding==='boolean')){
      examples.splice(0,examples.length,...saved);
    }
  }catch{}
}
function remember(){
  if(demo)try{sessionStorage.setItem(key,JSON.stringify(examples))}catch{}
}
export function exportExamples(){
  if(!demo)return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(examples,null,2)],{type:'application/json'}));
  const anchor=document.createElement('a');
  anchor.href=url;anchor.download='frustra.json';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
export function readExamples(){return examples.map(item=>({...item}));}
export function addExample(title:string,description:string){
  examples.unshift({id:Date.now(),title,description,score:0,tags:['local'],isFounding:false,voted:false});
  remember();
}
export function voteExample(id:number){
  const entry=examples.find(item=>item.id===id);
  if(entry && !entry.voted){entry.voted=true;entry.score++;remember();}
}
