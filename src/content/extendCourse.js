/** Retain the live instruction and question bank; replace explicitly rewritten lessons. */
export function extendCourse(baseline, supplement) {
  const additions = new Map(supplement.units.flatMap((unit) => unit.topics.map((topic) => [topic.id, topic])));
  return { ...baseline, ...supplement, units: baseline.units.map((unit) => ({ ...unit,
    topics: unit.topics.map((topic) => {
      const replacement = additions.get(topic.id);
      if (!replacement) return topic;
      return { ...topic, ...replacement,
        questions: [...replacement.questions, ...topic.questions],
        freeResponse: [...(replacement.freeResponse || []), ...topic.freeResponse],
      };
    }),
  })) };
}
