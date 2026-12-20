import { Platform } from 'react-native';

// Only the static Pages build uses in-memory sample data. No submission leaves the tab.
export const demo = Platform.OS === 'web' && typeof window !== 'undefined' &&
  window.location?.hostname === 'nix177.github.io';
const examples = [
  {id:1,title:'Finding a quiet study space near campus',description:'Library listings do not show which rooms still have seats.',score:18,tags:['campus','access'],isFounding:true,voted:false},
  {id:2,title:'Keeping track of borrowed tools',description:'Who has the shared drill, and when will it be back?',score:12,tags:['sharing'],isFounding:false,voted:false},
  {id:3,title:'Comparing accessible walking routes',description:'A short route can include stairs or inaccessible crossings.',score:9,tags:['access','travel'],isFounding:false,voted:false}
];
export function readExamples(){return examples.map(item=>({...item}));}
export function addExample(title:string,description:string){
  examples.unshift({id:Date.now(),title,description,score:0,tags:['local'],isFounding:false,voted:false});
}
export function voteExample(id:number){
  const entry=examples.find(item=>item.id===id);
  if(entry && !entry.voted){entry.voted=true;entry.score++;}
}
