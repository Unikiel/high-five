import { psychologyWritten as studies } from '../../base44/shared/psychWritten.js';
const methods = `## Research methods and evidence throughout the course
An operational definition specifies how a variable is measured or manipulated, allowing replication. Experiments manipulate an independent variable and measure a dependent variable; random assignment helps distribute participant differences across conditions. Random sampling selects people from a population and supports generalizability. These are different operations. A confound changes systematically with the independent variable and offers an alternative explanation. Control conditions, placebo controls, and single- or double-blind procedures can reduce expectancy effects when appropriate.
Case studies provide depth but limited representativeness; naturalistic observation records behavior in its setting; surveys depend on wording, sampling, and honest reporting; correlational studies examine association without establishing causation. A correlation coefficient ranges from −1 to +1: sign indicates direction and absolute magnitude indicates linear association strength. Third variables and reverse causality remain possible. Qualitative data describe experiences or categories; quantitative data use numerical measurements. Peer review, transparent methods, replication, and falsifiable hypotheses help evaluate scientific claims. Hindsight bias, confirmation bias, and overconfidence can distort interpretation.
The mean is the sum divided by count; the median is the middle ordered observation; the mode is the most frequent value. Range and standard deviation describe variation. In 2, 3, 3, 4, 18, the mean is 6, median 3, mode 3, and range 16; the high outlier pulls the mean upward. A positive skew has a longer right tail; a negative skew has a longer left tail. Percentile rank describes relative standing, not percentage correct. Normal distributions are symmetric, with about 68%, 95%, and 99.7% within one, two, and three standard deviations. Regression toward the mean makes unusually extreme measurements often less extreme on repetition without proving treatment effectiveness.
Statistical significance concerns how compatible data are with a specified null model; a p-value is not the probability that the hypothesis is true. Effect size concerns magnitude, and statistical significance does not ensure practical importance. Evaluate sample size, variability, design, and uncertainty together. Research ethics include informed consent or appropriate assent/permission, protection from harm, voluntary withdrawal, confidentiality, and debriefing when deception is justified. Animal research also requires ethical review and humane care. In an AAQ, name an ethical principle and explain its application; in an EBQ, cite evidence and explain its connection using two distinct psychological concepts.`;

export function addPsychologyAssessment(course) {
  const topics=course.units.flatMap((unit)=>unit.topics);
  topics.find((topic)=>topic.id==='1.1').lesson += `\n\n${methods}`;
  for (const question of studies) topics.find((topic)=>topic.id===question.topic).freeResponse.unshift(question);
  course.retiredQuestions = [];
  for (const topic of topics) {
    topic.objectives = topic.lesson.split('\n').filter((line)=>line && !line.startsWith('#')).map((line)=>line.split(/(?<=[.!?])\s/)[0]);
    const excluded = topic.questions.filter((question)=>/(psychosexual|oral stage|anal stage|phallic|Maslow|hierarchy of needs|James.Lange|Cannon.Bard|Schachter.Singer|Zajonc)/i.test(question.question_text));
    course.retiredQuestions.push(...excluded.map(q=>q.id));
    topic.questions=topic.questions.filter(q=>!excluded.includes(q));
  }
  return course;
}
