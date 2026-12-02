import { describe, expect, it } from 'vitest';
import { buildQuestionBank, getCedQuestions, loadCedCourse, mergeCurriculum } from '../content/curriculum.js';
import { practicePercent, restoreExamQuestions, selectExamQuestions, selectWrittenForm } from './cedExam.js';
import { REAL_EXAM_CONFIG } from './examConfig.js';
import { legacyFrameworks } from '../content/legacy/curriculum.js';
import extraPractice from '../content/legacy/practice.js';

const expected = { AP_MACRO:42, AP_MICRO:36, AP_PSYCH:35, AP_USH:105 };
const earlier = { AP_CALC_AB:81, AP_CALC_BC:111, AP_PRECALC:58, AP_STATS:55, AP_CSA:53,
  AP_CSP:35, AP_PHYSICS_1:43, AP_PHYSICS_2:46, AP_PHYSICS_CM:41, AP_PHYSICS_CE:31 };

describe('CED lessons and mock exams',()=>{
  for (const [code,count] of Object.entries(earlier)) {
    it(code+' keeps all official topic links and independently teaches newly mapped topics',()=>{
      const source=legacyFrameworks[code].units.flatMap(u=>u.topics);
      const curriculum=mergeCurriculum(code);
      const bank=buildQuestionBank(code,[],curriculum);
      expect(source.length).toBe(count);
      expect(new Set(source.map(t=>t.id)).size).toBe(count);
      for (const t of source) {
        const lesson=curriculum.topics.find(row=>row.topic_number===t.id);
        expect(lesson.ced.url).toMatch(/#page=\d+$/);
        expect(lesson.knowledge.length,t.id).toBeGreaterThan(0);
        if (!t.legacyTopics.length) {
          expect(lesson.lesson_content.length,t.id).toBeGreaterThan(80);
          expect(bank.some(q=>q.topic_id===lesson.id),t.id).toBe(true);
        }
      }
      for (const key of Object.keys(extraPractice).filter(k=>k.startsWith(code+'/'))) {
        expect(source.some(t=>key===code+'/'+t.id),key).toBe(true);
        for (const row of extraPractice[key]) expect(row,key).toHaveLength(6);
      }
    });
  }
  for (const [code,count] of Object.entries(expected)) {
    it(code+' covers the official topic list and constructs both written forms',async()=>{
      const course=await loadCedCourse(code);
      const {units,topics}=mergeCurriculum(code);
      const bank=getCedQuestions(code,units,topics);
      expect(topics).toHaveLength(count);
      expect(topics.every(t=>t.lesson_content && t.ced.url.includes('#page='))).toBe(true);
      expect(new Set(bank.map(q=>q.id)).size).toBe(bank.length);
      for (const topic of topics) expect(bank.some(q=>q.topic_id===topic.id && q.type==='multiple_choice')).toBe(true);
      for (const q of bank.filter(q=>q.type==='multiple_choice')) {
        expect(q.options[q.correct_answer.charCodeAt(0)-65],q.id).toBeTruthy();
      }
      for (const form of ['A','B']) {
        const written=selectWrittenForm(code,bank,form);
        expect(written).toHaveLength(REAL_EXAM_CONFIG[code].written);
        expect(written.map(q=>q.rubric.length)).toEqual(code==='AP_USH'?[3,3,3,7,6]:code==='AP_PSYCH'?[7,7]:[10,5,5]);
      }
      const mock=selectExamQuestions({course_code:code,type:'full',free_response_count:REAL_EXAM_CONFIG[code].written},bank);
      const mcq=mock.filter(q=>q.type==='multiple_choice');
      expect(mcq).toHaveLength(course.exam.questions);
      expect(course.units.map(u=>mcq.filter(q=>q.unit_number===u.number).length)).toEqual(course.exam.unitWeights);
      if (code==='AP_PSYCH') expect(['1','2','3'].map(skill=>mcq.filter(q=>q.skill===skill).length)).toEqual([49,19,7]);
      if (code==='AP_MACRO' || code==='AP_MICRO') {
        expect(mcq.every(q=>q.options.length===5)).toBe(true);
        const macro=code==='AP_MACRO';
        expect(['1','2','3'].map(skill=>mcq.filter(q=>q.skill===skill).length)).toEqual(macro?[20,18,22]:[21,27,12]);
        expect(mcq.filter(q=>q.numericalAnalysis)).toHaveLength(macro?11:14);
      }
      if (code==='AP_USH') {
        expect(mcq.map(q=>q.stimulusOrder)).toEqual(Array.from({length:55},(_,i)=>i+1));
        expect([...new Set(mcq.map(q=>q.skill))].sort()).toEqual(['1','2','3','4','5']);
      }
      expect(restoreExamQuestions(mock.map(q=>q.id),bank)).toEqual(mock);
    });
  }
  it('retains backend edits and respects retired questions',async()=>{
    const course=await loadCedCourse('AP_PSYCH');
    const original=course.units[0].topics[0].questions.find(q=>q.provenance==='existing-live-bank');
    const curriculum=mergeCurriculum(course.code);
    const changed={...original,type:'multiple_choice',is_active:true,question_text:'Teacher revision'};
    expect(buildQuestionBank(course.code,[changed],curriculum).find(q=>q.id===original.id).question_text).toBe('Teacher revision');
    expect(buildQuestionBank(course.code,[],curriculum).some(q=>q.id===original.id)).toBe(false);
  });
  it('uses distinct U.S. History section weights',()=>{
    const essays=['saq','saq','saq','dbq','leq'].map((response_type,i)=>({id:String(i),response_type,rubric:Array([3,3,3,7,6][i])}));
    expect(practicePercent({type:'full',course_code:'AP_USH'},Array(55),essays,0,{'3':{score:7}})).toBe(25);
  });
});
