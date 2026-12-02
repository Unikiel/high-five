import { applyFourCourseReview } from './four-review.js';
import outlines from './outlines.json';
import references from './references.json';
import { writtenForms } from '../../base44/shared/cedWritten.js';
import { legacyFrameworks, legacyCurriculum, legacyBank } from './legacy/curriculum.js';

export const CED_VERSION = '2026-12-01';
export const CED_COURSES = outlines;
const imports = {
  AP_MACRO: () => import('./ap-macroeconomics.js'),
  AP_MICRO: () => import('./ap-microeconomics.js'),
  AP_PSYCH: () => import('./ap-psychology.js'),
  AP_USH: () => import('./ap-us-history.js'),
};
const loading = new Map();
const loaded = new Map();
export const getCedCourse = code => loaded.get(code) || outlines.find(course => course.code === code);

// Load a subject's baseline and supplemental material only when a student opens it.
export async function loadCedCourse(code) {
  if (!imports[code]) return null;
  if (!loading.has(code)) {
    const request = imports[code]().then(async ({default:course}) => {
      const topics = new Map(course.units.flatMap(unit => unit.topics.map(t => [t.id,t])));
      if (code === 'AP_MICRO' || code === 'AP_MACRO') {
        const { addEconomicsForm } = await import('./economics-form.js');
        addEconomicsForm(course, topics);
      }
      for (const question of writtenForms.filter(q => q.course === code)) {
        topics.get(question.topic).freeResponse.push(question);
      }
      applyFourCourseReview(course);
      loaded.set(code,course);
      return course;
    }).catch(error => { loading.delete(code); throw error; });
    loading.set(code,request);
  }
  return loading.get(code);
}

export const unitKey = (code, number) => `ced:${code}:unit:${number}`;
export const topicKey = (code, number) => `ced:${code}:topic:${number}`;

// Keep real record IDs so existing bookmarks, progress and instructor material survive.
// The checked-in curriculum is also usable before a database content migration.
export function mergeCurriculum(code, storedUnits = [], storedTopics = []) {
  const course = getCedCourse(code);
  if (legacyFrameworks[code]) return legacyCurriculum(code, storedUnits, storedTopics);
  if (!course) return { units: storedUnits, topics: storedTopics };
  const units = course.units.map((unit) => {
    const stored = storedUnits.find((row) => Number(row.unit_number) === unit.number);
    return { ...stored, id: stored?.id || unitKey(code, unit.number), course_id: stored?.course_id || code,
      course_code: code, unit_number: unit.number, title: unit.title, order: unit.number };
  });
  const topics = course.units.flatMap((unit, unitIndex) => unit.topics.map((topic, index) => {
    const stored = storedTopics.find((row) => String(row.topic_number) === topic.id);
    const reference = references[code]?.[topic.id];
    return { ...stored, id: stored?.id || topicKey(code, topic.id), course_id: stored?.course_id || code,
      course_code: code, unit_id: units[unitIndex].id, topic_number: topic.id, title: topic.title,
      description: topic.objectives.join(' '), key_concepts: topic.objectives,
      lesson_content: stored?.ced_lesson_revision === CED_VERSION ? stored.lesson_content : topic.lesson,
      worked_examples: stored?.ced_lesson_revision === CED_VERSION ? stored.worked_examples : topic.examples,
      latex_formulas: stored?.ced_lesson_revision === CED_VERSION ? stored.latex_formulas : topic.formulas || [],
      cheatsheet: stored?.ced_lesson_revision === CED_VERSION ? stored.cheatsheet : topic.objectives.join('\n'), order: index + 1, ced: reference ? {...course.ced,url:course.ced.url+'#page='+reference.page} : course.ced,
      knowledge:reference?.knowledge || [],
      content_source: 'ced', content_revision: CED_VERSION,
      stored_id: stored?.id };
  }));
  // Custom instructor topics remain available after the required CED topics.
  const expected = new Set(topics.map((topic) => topic.topic_number));
  topics.push(...storedTopics.filter((row) => !expected.has(String(row.topic_number))));
  units.push(...storedUnits.filter((row) => !units.some((unit) => unit.id === row.id)));
  return { units, topics };
}

export function getCedQuestions(code, units = [], topics = []) {
  const course = getCedCourse(code);
  if (!course) return [];
  const merged = mergeCurriculum(code, units, topics);
  return course.units.flatMap((unit) => unit.topics.flatMap((topic) => {
    const entity = merged.topics.find((row) => row.topic_number === topic.id);
    return [...topic.questions, ...(topic.freeResponse || [])].map((question) => {
      const written = question.type !== 'mcq';
      const rubric = (question.scoring || []).flatMap(({ points, criterion }) =>
        Array.from({ length: points }, (_, index) => points > 1 ? `${criterion} (point ${index + 1} of ${points})` : criterion));
      return { ...question, type: written ? 'free_response' : 'multiple_choice', response_type: written ? question.type : null,
        course_id: code, course_code: code, unit_id: entity.unit_id, unit_number: unit.number,
        topic_id: entity.id, topic_number: topic.id, is_active: true,
        correct_answer: written ? question.sample_response : question.correct_answer,
        rubric, content_source: 'ced', content_revision: CED_VERSION,
        tags: [`ced:${topic.id}`, `skill:${question.skill}`, ...(question.tags || [])] };
    });
  }));
}

export function curriculumSummary(course) {
  return course.units.flatMap((unit) => unit.topics.map((topic) => ({
    course: course.code, unit: unit.number, topic: topic.id, title: topic.title,
    objectives: topic.objectives.length, lessonWords: topic.lesson.split(/\s+/).length,
    mcq: topic.questions.length, written: (topic.freeResponse || []).length,
    skills: [...new Set(topic.questions.map((question) => question.skill))],
    questionIds: topic.questions.map((question) => question.id),
  })));
}

export function buildQuestionBank(code, stored, curriculum) {
  if (legacyFrameworks[code]) return legacyBank(code, stored, curriculum);
  const course=getCedCourse(code);
  if (!course) return stored;
  const curated=getCedQuestions(code,curriculum.units,curriculum.topics);
  const active=new Map(stored.map(row=>[row.id,row]));
  // The captured bank supplies topic metadata. Base44 controls edits and retirement.
  const reviewed=curated.flatMap(q=>{
    if (q.provenance==='ced-repair') return active.has(q.id)?[q]:[];
    if (q.provenance!=='existing-live-bank') return [q];
    const current=active.get(q.id);
    return current?[{...q,...current,unit_number:q.unit_number,topic_number:q.topic_number,content_source:'ced'}]:[];
  });
  const curatedIds=new Set(curated.map(q=>q.id));
  return [...reviewed,...stored.filter(q=>!curatedIds.has(q.id) && !course.retiredQuestions?.includes(q.id))];
}
