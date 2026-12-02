import { base44 } from '@/api/base44Client';
import { fetchFiltered } from '@/lib/fetchAll';
import { loadCedCourse, buildQuestionBank, mergeCurriculum } from '@/content/curriculum';

async function courseFilter(code) {
  const [course] = await base44.entities.Course.filter({ code });
  const keys = [{ course_code:code },{ course_id:code }];
  if (course?.id) keys.push({ course_id:course.id });
  return { $or:keys };
}

async function readOutline(code, filter) {
  const [units, topics] = await Promise.all([
    fetchFiltered(base44.entities.Unit, filter),
    fetchFiltered(base44.entities.Topic, filter),
    loadCedCourse(code),
  ]);
  return mergeCurriculum(code, units, topics);
}

export async function loadCurriculum(code) {
  return readOutline(code, await courseFilter(code));
}

export async function loadQuestionBank(code) {
  const filter=await courseFilter(code);
  const [stored, curriculum]=await Promise.all([
    fetchFiltered(base44.entities.Question, { ...filter, is_active:true }),
    readOutline(code, filter)
  ]);
  return buildQuestionBank(code,stored,curriculum);
}

export async function loadExamBank(exam) {
  const code=exam.course_code || exam.course_id;
  if (exam.questions?.length && !exam.ced_revision) {
    // Earlier attempts used database IDs and the answers that were stored with those questions.
    return fetchFiltered(base44.entities.Question,await courseFilter(code));
  }
  return loadQuestionBank(code);
}
