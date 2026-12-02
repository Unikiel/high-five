import { useState, useEffect } from "react";
import shuffle from "lodash/shuffle";
import { Target } from "lucide-react";
import QuickCheckQuestion from "@/components/practice/QuickCheckQuestion";
import FreeResponseCard from "@/components/practice/FreeResponseCard";
import { loadQuestionBank } from '@/lib/cedRepository';

const CHOICE_COUNT = 3;
const WRITTEN_COUNT = 1;

/** End-of-lesson practice: a few multiple-choice questions and a written one, drawn at random from this topic. */
export default function TopicPractice({ topicId, courseCode }) {
  const [questions, setQuestions] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setQuestions(null);
    setError('');
    const request = loadQuestionBank(courseCode).then(rows => rows.filter(q => q.topic_id === topicId));
    request.then((rows) => {
      if (cancelled) return;
      const mixed = shuffle(rows);
      setQuestions([
        ...mixed.filter((q) => q.type === "multiple_choice").slice(0, CHOICE_COUNT),
        ...mixed.filter((q) => q.type === "free_response").slice(0, WRITTEN_COUNT),
      ]);
    }).catch(() => { if (!cancelled) { setError('Practice could not be loaded. Please reload this lesson.'); setQuestions([]); } });
    return () => { cancelled = true; };
  }, [topicId, courseCode]);

  return (
    <section className="space-y-4">
      <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
        <Target className="w-5 h-5 text-primary" /> Check Your Understanding
      </h2>
      {questions === null && (
        <div className="flex justify-center py-6">
          <div className="w-6 h-6 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {!error && questions?.length === 0 && (
        <p className="text-sm text-muted-foreground">Practice questions for this topic are still being prepared.</p>
      )}
      {questions?.map((question, index) => (
        question.type === "free_response"
          ? <FreeResponseCard key={question.id} question={question} />
          : <QuickCheckQuestion key={question.id} question={question} number={index + 1} />
      ))}
    </section>
  );
}
