import { getCedCourse } from '../content/curriculum.js';

export const WRITTEN_BLUEPRINT = {
  AP_MACRO: { count: 3, minutes: 60, types: ['frq', 'frq', 'frq'] },
  AP_MICRO: { count: 3, minutes: 60, types: ['frq', 'frq', 'frq'] },
  AP_PSYCH: { count: 2, minutes: 70, types: ['aaq', 'ebq'] },
  AP_USH: { count: 5, minutes: 140, types: ['saq', 'saq', 'saq', 'dbq', 'leq'] },
};

export function shuffled(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Within a unit prioritize topics and skills not yet represented. No duplication,
// silent short forms, or cross-course substitutions when a bank is insufficient.
export function selectDiverse(bank, count, random = Math.random) {
  const remaining = shuffled(bank, random);
  const selected = [];
  const topics = new Map();
  const skills = new Map();
  while (selected.length < count) {
    if (!remaining.length) throw new Error(`Not enough questions: need ${count}, found ${selected.length}.`);
    const cost = (q) => (topics.get(q.topic_number || q.topic_id) || 0) * 10 + (skills.get(q.skill) || 0);
    let best = 0;
    for (let i = 1; i < remaining.length; i++) if (cost(remaining[i]) < cost(remaining[best])) best = i;
    const [question] = remaining.splice(best, 1);
    selected.push(question);
    const topic = question.topic_number || question.topic_id;
    topics.set(topic, (topics.get(topic) || 0) + 1);
    skills.set(question.skill, (skills.get(question.skill) || 0) + 1);
  }
  return selected;
}

export function selectWrittenForm(code, bank, form = 'A') {
  const blueprint = WRITTEN_BLUEPRINT[code];
  if (!blueprint) return [];
  const pool = bank.filter((q) => q.type === 'free_response' && q.examForm === form).sort((a,b)=>a.writtenOrder-b.writtenOrder);
  const chosen = [];
  for (const type of blueprint.types) {
    const question = pool.find((q) => q.response_type === type && !chosen.some((item) => item.id === q.id));
    if (!question) throw new Error(`The ${form} written form is missing a ${type.toUpperCase()} question.`);
    chosen.push(question);
  }
  if (/AP_(MACRO|MICRO)/.test(code)) chosen.sort((a, b) => b.rubric.length - a.rubric.length);
  return chosen;
}

// Integer allocations approximate the official unit-weight ranges at the current form length.
const legacyUnitCounts = {
  AP_CALC_AB: [5,5,3,5,7,8,3,6], AP_CALC_BC: [3,3,3,3,5,7,3,3,5,7],
  AP_PRECALC: [15,13,14], AP_STATS: [11,9,9,7,6], AP_CSA: [8,13,6,15],
  AP_CSP: [8,14,23,9,16], AP_PHYSICS_1: [5,8,8,5,5,3,3,5],
  AP_PHYSICS_2: [7,7,7,5,5,5,6], AP_PHYSICS_CM: [5,9,7,6,5,5,5],
  AP_PHYSICS_CE: [8,6,5,8,7,8],
};

function psychologyForm(bank, random) {
  // 49 concept applications, 19 methods/design and 7 data interpretations. Keep related items together.
  const targets = [[10,4,1],[9,4,2],[10,3,2],[10,4,1],[10,4,1]];
  const blocks = new Map();
  targets.forEach((counts,index)=>{
    const pool = bank.filter(q=>q.unit_number===index+1);
    const group = shuffled(pool.filter(q=>q.studyOrder===1),random)[0]?.stimulusGroup;
    const selected = group ? pool.filter(q=>q.stimulusGroup===group) : [];
    counts.forEach((count,i)=>{
      const skill=String(i+1);
      const needed = count-selected.filter(q=>q.skill===skill).length;
      selected.push(...selectDiverse(pool.filter(q=>q.skill===skill && !selected.includes(q)),needed,random));
    });
    for (const q of selected) {
      const key=q.stimulusGroup || q.id;
      if (!blocks.has(key)) blocks.set(key,[]);
      blocks.get(key).push(q);
    }
  });
  return shuffled([...blocks.values()],random).flatMap(group=>group.sort((a,b)=>(a.studyOrder||0)-(b.studyOrder||0)));
}

export function practicePercent(exam, choice, essays, correct, results) {
  const earned = qs => qs.reduce((s,q)=>s+(results[q.id]?.score || 0),0);
  const possible = qs => qs.reduce((s,q)=>s+q.rubric.length,0);
  const mcq = correct / Math.max(1,choice.length);
  if (!essays.length) return Math.round(100*mcq);
  const code = exam?.course_code || exam?.course_id;
  if (exam?.type === 'full' && code==='AP_USH' && essays.every(q=>q.response_type)) {
    const weights = {saq:.20, dbq:.25, leq:.15};
    let fraction=.40*mcq;
    for (const [type,weight] of Object.entries(weights)) {
      const group=essays.filter(q=>q.response_type===type);
      fraction+=weight*earned(group)/Math.max(1,possible(group));
    }
    return Math.round(100*fraction);
  }
  if (exam?.type === 'full' && ['AP_MACRO','AP_MICRO','AP_PSYCH'].includes(code)) {
    return Math.round(100*(2*mcq+earned(essays)/Math.max(1,possible(essays)))/3);
  }
  return Math.round(100*(correct+earned(essays))/(choice.length+possible(essays)));
}

export function selectExamQuestions(exam, bank, random = Math.random) {
  const code = exam.course_code || exam.course_id;
  const course = getCedCourse(code);
  const full = exam.type === 'full';
  const pool = bank.filter((q) => q.is_active !== false && (!q.course_code || q.course_code === code));
  // New CED mocks use the reviewed bank; historical attempts retain their stored IDs.
  const scoped = (course ? pool.filter((q) => q.content_source === 'ced') : pool)
    .filter((q) => full || !exam.unit_id || q.unit_id === exam.unit_id);
  const mcq = scoped.filter((q) => q.type === 'multiple_choice');
  let selected;
  if (code === 'AP_USH' && full) {
    selected = mcq.filter(q=>Number.isInteger(q.stimulusOrder)).sort((a,b)=>a.stimulusOrder-b.stimulusOrder);
    if (selected.length!==course.exam.questions) throw new Error('The complete U.S. History stimulus form is unavailable.');
  } else if (code==='AP_PSYCH' && full) {
    selected=psychologyForm(mcq,random);
  } else if (full && (code==='AP_MACRO' || code==='AP_MICRO')) {
    const form = mcq.filter(q=>q.economicsForm);
    if (form.length !== course.exam.questions) throw new Error('The complete economics multiple-choice form is unavailable.');
    selected = shuffled(form, random);
  } else if (course && full) {
    selected = course.units.flatMap((unit, index) => selectDiverse(
      mcq.filter((q) => q.unit_number === unit.number), course.exam.unitWeights[index], random));
    if (selected.length !== course.exam.questions) throw new Error('The CED exam blueprint has an invalid question count.');
    selected = shuffled(selected, random);
  } else if (full && legacyUnitCounts[code]) {
    const firstUnit = code==='AP_PHYSICS_CE' ? 8 : code==='AP_PHYSICS_2' ? 9 : 1;
    selected=shuffled(legacyUnitCounts[code].flatMap((count,i)=>selectDiverse(
      mcq.filter(q=>q.canonical && q.unit_number===firstUnit+i),count,random)),random);
  } else {
    const eligible = full ? mcq.filter(q=>q.canonical && !(code==='AP_PRECALC' && q.unit_number===4)) : mcq;
    selected = selectDiverse(eligible, exam.total_questions || 10, random);
  }
  if (exam.free_response_count) {
    const written = course && full
      ? selectWrittenForm(code, scoped, random() < 0.5 ? 'A' : 'B')
      : selectDiverse(scoped.filter(q => q.type === 'free_response' && (!full || (q.canonical && !(code==='AP_PRECALC' && q.unit_number===4)))), exam.free_response_count, random);
    selected.push(...written);
  }
  return selected;
}

export function restoreExamQuestions(ids, bank) {
  const byId = new Map(bank.map((question) => [question.id, question]));
  if (new Set(ids).size !== ids.length) throw new Error('This saved exam contains duplicate questions.');
  return ids.map((id) => {
    const question = byId.get(id);
    if (!question) throw new Error('A saved exam question is unavailable. The original exam cannot be resumed accurately.');
    return question;
  });
}
