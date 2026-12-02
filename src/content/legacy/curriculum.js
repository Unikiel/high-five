import frameworks from './frameworks.json';
import statistics from './stats-framework.json';
import { applications } from './applications.js';
import practice from './practice.js';
import { explanations } from './explanations.js';

export const legacyFrameworks = { ...frameworks, AP_STATS:statistics };

function courseRows(code, source, storedUnits, storedTopics) {
  const byNumber = new Map(storedTopics.map(t => [String(t.topic_number),t]));
  const used = new Set();
  const units = source.units.map(u => {
    const old = storedUnits.find(row=>Number(row.unit_number)===u.number);
    return {...old,id:old?.id || 'ced:'+code+':unit:'+u.number, course_code:code, unit_number:u.number, order:u.number, title:u.title};
  });
  const topics = source.units.flatMap((u,i)=>u.topics.map((t,j)=>{
    const originals = t.legacyTopics.map(n=>byNumber.get(n)).filter(Boolean);
    const assignedIds = originals.filter(row=>!used.has(row.id)).map(row=>row.id);
    const primary = originals.find(row=>row.id===assignedIds[0]);
    for (const row of originals) used.add(row.id);
    const app=applications[code+'/'+t.id];
    const paragraphs = [t.lesson, app?.lesson, explanations[code+'/'+t.id], ...originals.map(row=>row.lesson_content)].filter(Boolean);
    const id=primary?.id || 'ced:'+code+':topic:'+t.id;
    const override=primary?.ced_lesson_revision === '2026-12-01' && primary.ced_topic === t.id;
    return {...primary, id, course_code:code, course_id:primary?.course_id || code, unit_id:units[i].id, unit_number:u.number,
      topic_number:t.id,title:t.title, order:j+1, original_ids:originals.map(x=>x.id), progress_ids:assignedIds, canonical:true, stored_id:primary?.id,
      lesson_content:override?primary.lesson_content:paragraphs.join('\n\n'),
      worked_examples:override?primary.worked_examples:[...(app?[{problem:app.prompt,solution:app.answer+'. '+app.explanation}]:[]),...originals.flatMap(row=>row.worked_examples || [])],
      ced:{...source.ced,url:source.ced.url+'#page='+t.page},knowledge:t.knowledge || []};
  }));
  const extra = storedTopics.filter(row=>!used.has(row.id));
  if (extra.length) {
    const nextNumber=Math.max(...units.map(u=>u.unit_number))+1;
    const id='ced:'+code+':additional';
    units.push({id,course_code:code,unit_number:nextNumber,title:'Additional study',order:nextNumber,additional:true});
    topics.push(...extra.map(row=>({...row,unit_id:id,original_ids:[row.id],canonical:false,stored_id:row.id})));
  }
  return {units,topics};
}
export function legacyCurriculum(code, storedUnits, storedTopics) {
  return courseRows(code,legacyFrameworks[code],storedUnits,storedTopics);
}
export function legacyBank(code, bank, curriculum) {
  const lookup=new Map();
  for (const t of curriculum.topics) {
    for (const old of t.original_ids) if (!lookup.has(old)) lookup.set(old,t);
  }
  const mapped=bank.map(q=>{
    const t=lookup.get(q.topic_id);
    return t?{...q,course_code:code, unit_id:t.unit_id,unit_number:t.unit_number,topic_id:t.id,topic_number:t.topic_number,canonical:t.canonical}:q;
  });
  for (const t of curriculum.topics) {
    if (!t.canonical) continue;
    const key=code+'/'+t.topic_number;
    const app=applications[key];
    const baseId='ced:'+code+':mcq:'+t.topic_number;
    const add=(id,prompt,answer,distractors,explanation,offset)=>{
      const options=[...distractors];
      const pos=(t.unit_number+t.order+offset)%(options.length+1);
      options.splice(pos,0,answer);
      mapped.push({id,course_code:code,unit_id:t.unit_id,unit_number:t.unit_number,
        topic_id:t.id,topic_number:t.topic_number,question_text:prompt,options,correct_answer:'ABCDE'[pos],
        explanation,type:'multiple_choice',canonical:true,is_active:true});
    };
    if (app) add(baseId,app.prompt,app.answer,app.distractors,app.explanation,0);
    (practice[key] || []).forEach(([prompt,answer,b,c,d,explanation],i)=>
      add(baseId+':practice:'+(i+1),prompt,answer,[b,c,d],explanation,i+1));
  }
  return mapped;
}
