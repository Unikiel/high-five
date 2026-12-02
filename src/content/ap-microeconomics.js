import { addEconomicsCompletion } from './economics-completion.js';
import { microRows } from './micro-applications.js';
import baseline from './baseline-microeconomics.json';
const course = structuredClone(baseline);
const topics = new Map(course.units.flatMap(u => u.topics.map(t => [t.id, t])));
const question = (id, text, answer, wrong, explanation, skill = '2') => {
  const options = [answer, ...wrong];
  const shift = [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % options.length;
  return { id, type: 'mcq', question_text: text, options: [...options.slice(shift), ...options.slice(0, shift)], correct_answer: 'ABCDE'[(options.length - shift) % options.length], explanation, skill, difficulty: skill === '3' ? 'hard' : 'medium', provenance: 'ced-audit-2026' };
};
const revise = (id, pages, objective, lesson, item, replace = false) => {
  const topic = topics.get(id);
  topic.cedPages = pages;
  topic.objectives = replace ? objective.split('|') : [...topic.objectives, ...objective.split('|')];
  topic.lesson = replace ? lesson : `${topic.lesson}\n\n## Model conditions and application\n${lesson}`;
  topic.questions.unshift(question(`micro-gap-${id.replace('.', '-')}`, ...item));
};
const repairQuestion = (id, ...item) => {
  for (const topic of topics.values()) {
    const index = topic.questions.findIndex(q => q.id === id);
    if (index !== -1) { topic.questions[index] = question(id, ...item); return; }
  }
  throw new Error(`Missing economics question ${id}`);
};

revise('1.1','34','Distinguish scarcity from shortage and poverty.|Explain the non-rival nature of established knowledge.',
`## Resources and competing uses
Scarcity means available resources cannot satisfy every competing use. Land includes natural resources, labor is human effort, and physical capital is produced equipment and buildings. Entrepreneurship organizes production and bears risk. Human capital is the skills embodied in people; money finances purchases but is not itself a productive machine.
Most factors are scarce, but established knowledge can be non-rival: using an existing formula does not prevent another producer from using it. Developing that knowledge, teaching it, and building equipment that applies it still use scarce resources. A zero money price does not establish that production has no opportunity cost.
## Choice and opportunity cost
Using a town's only available site for a clinic sacrifices its next-best alternative, perhaps a library. Opportunity cost is that forgone alternative, not every imaginable project combined. A wealthy town still faces limited land and time. Scarcity applies even when no market shortage exists.
A shortage means quantity demanded exceeds quantity supplied at a particular price. Price adjustment can remove a shortage without removing scarcity. On a PPC, producing more of one good requires a trade-off. Inside it, using idle resources may raise both outputs without that immediate sacrifice.`,
['Which illustrates a non-rival productive input?','An established formula used by two laboratories simultaneously',['A machine operating in two factories simultaneously','A worker spending the same hour in two locations','A mineral deposit renewing as it is extracted','Printing money creating additional surgeons'],'Using established knowledge need not reduce another producer’s access; supporting labor and equipment remain scarce.','1'],true);
revise('1.2','35','Compare what, how, and for whom to produce.|Qualify the conditions under which price signals support efficient allocation.',
`## Three allocation questions
Every economic system decides what to produce, how to combine resources, and who receives the output. In a market system, decentralized households and firms respond to prices, profits, costs, and property rights. In a command system, public authorities make central production and allocation decisions. A mixed system combines market exchange with public provision, regulation, taxation, or transfers; it need not be an equal split.
## Institutions and incentives
When demand rises with supply unchanged, a higher price encourages additional production. A higher price alone does not prove demand increased: reduced supply also raises price. Prices reflect both willingness and ability to pay, so market allocation does not directly measure need or fairness.
Markets coordinate dispersed information when competition, information, and property rights support exchange. Externalities, market power, or asymmetric information can prevent efficiency. Central allocation can pursue distribution and public-service goals but faces information and incentive problems. Evaluate the stated institution rather than assuming either mechanism always succeeds. In a hospital system, medical need, public budgets, professional rules, and prices may all influence allocation.`,
['Private markets allocate food while taxes finance emergency services. The system is:','Mixed',['Pure command because any tax eliminates markets','Pure market because food has a price','Unclassifiable unless public and private outputs are equal','Traditional because all services follow custom'],'Both decentralized exchange and public decisions allocate resources.','1'],true);
revise('1.3','36','Explain decreasing, constant, and increasing opportunity cost.',
`A straight PPC has constant opportunity cost; one bowed away from the origin has increasing opportunity cost; one bowed toward the origin has decreasing opportunity cost. The absolute slope measures forgone vertical-axis output per extra horizontal-axis output. Two intercepts alone do not establish the cost of an intermediate movement unless a straight frontier is specified. An interior point can represent unemployment or inefficient allocation. A point on the frontier is productively efficient, but its desirability depends on society's benefits. A technology improvement specific to one output can rotate the frontier.`,
['Extra units of X require sacrificing 6, then 4, then 2 units of Y. The PPC in this range is:','Bowed toward the origin with decreasing opportunity cost',['Straight with increasing opportunity cost','Bowed away from the origin with increasing opportunity cost','Vertical with zero opportunity cost','Shifting inward because demand rises'],'The sacrifice per extra X falls, so the frontier becomes flatter.','4']);
revise('1.4','37','Calculate comparative advantage from input data and strict gains from trade.',
`In an output table, cost of X is maximum Y divided by maximum X. In an input table of hours per unit, cost of X is hours per X divided by hours per Y. If a vase requires 6 hours and a bowl 2 hours, the vase costs 3 bowls. Terms of trade strictly between the two partners' opportunity costs give both a strict gain; at an endpoint one is indifferent. Trade expands consumption possibilities without itself shifting domestic production capacity. Identical opportunity costs remove this particular specialization gain.`,
['Ava needs 2 hours per bowl and 6 per vase; Ben needs 3 per bowl and 6 per vase. Who has comparative advantage in vases?','Ben: his vase costs 2 bowls rather than Ava’s 3',['Ava because she makes bowls faster','Both because their vase hours are equal','Neither because absolute advantage is required','Ava because her vase costs one-third of a bowl'],'Input requirements give 6/3=2 bowls for Ben and 6/2=3 for Ava.','3']);
revise('1.5','38','Calculate total economic costs including implicit and explicit costs.|Compare total net benefits and distinguish sunk costs.',
`## Evaluate the entire decision
Cost-benefit analysis compares benefits and opportunity costs on a common basis. Firms measure benefits through revenue; consumers use utility to represent satisfaction. Explicit costs are payments to others. Implicit costs are the best alternative use of owned resources, such as forgone earnings, rent, or interest. Total economic cost includes both without counting the same sacrifice twice.
For mutually exclusive projects, compare total benefits minus total economic costs under the stated budget and time constraints. The highest percentage return need not give the largest total net benefit. If A returns 1,200 after costing 1,000, its net benefit is 200. If B returns 650 after costing 500, its net benefit is 150. With resources for either and no alternative use for unspent funds, A is preferable.
## Sunk versus avoidable costs
A payment already made and impossible to recover is sunk in the continuation decision. It remains part of the original project's historical cost. Marginal analysis evaluates the next increment using its additional benefits and costs. Total data remain useful: differences between consecutive totals give marginal values. Never compare unlike units, such as exam points and hours of sleep, without a common valuation.`,
['A workshop earns 900, pays 500 for materials, and uses an owner’s day that could earn 250 elsewhere. Economic net benefit is:','150',['400','650','900','−150'],'Subtract both explicit and implicit costs: 900−500−250=150.','3'],true);
revise('1.6','39–40','Apply utility per dollar and the budget together.|Handle indivisible units, diminishing utility, and sunk costs.',
`## Choosing an affordable bundle
The consumer-choice model assumes people choose affordable combinations to maximize total utility, with diminishing marginal utility as more is consumed. Marginal utility is the change in total utility from an extra unit; it can fall while total utility rises. A budget I permits Px×Qx+Py×Qy≤I.
Compare MUx/Px with MUy/Py. If the last dollar on X produces less utility, shifting spending from X toward Y can improve the bundle. At an interior optimum with divisible goods and positive marginal utility, these ratios are equal and the budget is exhausted. Equality alone cannot make an unaffordable or incomplete bundle optimal.
## Discrete choices
Exact equality may be impossible with indivisible units. Compare affordable bundles and select the greatest total utility. A unit with marginal benefit above marginal cost adds net benefit; a unit with equal values adds zero and may create a tie. Sunk costs and benefits already determined by past choices do not change this marginal decision.
For example, X and Y each cost 2. Their first three marginal utilities are X:12,8,4 and Y:10,6,2. With budget 8, two X and two Y give 36 utility; three X and one Y give 34. The former is better. Indifference curves are outside this course's required scope.`,
['X and Y each cost 2. First-three-unit marginal utilities are X:12,8,4 and Y:10,6,2. With income 8, which bundle is best?','2 X and 2 Y',['3 X and 1 Y','1 X and 3 Y','1 X and 1 Y','3 X and 3 Y'],'Two of each yields 36 utility; the other affordable four-unit bundles give 34 and 30. Three of each is unaffordable.','3'],true);

addEconomicsCompletion(course, microRows);
export default { ...course, color:'#0D9488', icon:'MI', description:'Markets, consumer choice, production, competition and government policy.', ced:{url:'https://apcentral.collegeboard.org/media/pdf/ap-microeconomics-course-and-exam-description.pdf',effective:'Fall 2026',verified:'2026-12-01'}, skills:[{id:'1',title:'Principles and Models'},{id:'2',title:'Interpretation'},{id:'3',title:'Manipulation'},{id:'4',title:'Graphing and Visuals'}], exam:{questions:60,minutes:70,unitWeights:[8,14,14,11,7,6],frqMinutes:60} };
