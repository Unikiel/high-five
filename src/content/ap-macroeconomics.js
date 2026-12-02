import { addEconomicsCompletion, macroCompletion } from './economics-completion.js';
import baseline from './baseline-macroeconomics.json';
import { extendCourse } from './extendCourse.js';
// Original teaching and assessment material; scope verified against the linked CED.
// Page references are printed CED pages, not PDF viewer page numbers.
const Q = (question_text, answer, distractors, explanation, skill = '1', difficulty = 'medium') => ({ question_text, answer, distractors, explanation, skill, difficulty });
const T = (id, title, pages, objectives, lesson, example, questions, freeResponse = []) => ({
  id, title, cedPages: pages, objectives, lesson,
  examples: [example],
  questions: questions.map((q, i) => {
    const options = [q.answer, ...q.distractors];
    const shift = (Number(id.split('.')[0]) + Number(id.split('.')[1]) + i) % options.length;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    return { id: `macro-${id.replace('.', '-')}-${i + 1}`, type: 'mcq', skill: q.skill, difficulty: q.difficulty, question_text: q.question_text, options: rotated, correct_answer: 'ABCD'[rotated.indexOf(q.answer)], explanation: q.explanation };
  }), freeResponse,
});
const E = (problem, solution) => ({ problem, solution });

const units = [
  { number: 1, title: 'Basic Economic Concepts', weight: '5-10%', topics: [
    T('1.1', 'Scarcity', '34', ['Explain why scarce productive resources require choices.', 'Distinguish resources from money and scarcity from a temporary shortage.'],
`## Scarcity and choice
Scarcity means available resources cannot satisfy every competing use. It applies to wealthy societies as well as poor ones: even with abundant money, a surgeon has limited hours and a city has limited land. A shortage is different: at a particular price, buyers want more than sellers offer. Raising the price can remove a shortage without removing scarcity.
Land includes natural resources; labor is human effort; physical capital consists of produced tools, buildings, and equipment; entrepreneurship organizes production and bears risk. Money finances purchases but is not itself a machine or worker. Human capital is knowledge and skill embodied in people. Some established knowledge is non-rival: one person's use need not prevent another's use.
## Applying the principle
Building a clinic uses land, labor, and materials that could produce something else. The opportunity cost is the value of the best alternative forgone, not every possible alternative added together. Identify the actual resource constraint before evaluating a policy; printing money does not instantly create additional nurses.`,
E('A town can use its only available site for a school or park. Does receiving a grant remove the choice?', 'No. The land remains scarce. If the school is built, the park is the forgone alternative; the grant changes financing, not the physical constraint.'), [
Q('A wealthy household cannot attend two simultaneous concerts. What explains the trade-off?', 'Scarcity of time', ['A market shortage of money','An absence of wants','A failure of comparative advantage'], 'Time has competing uses even when income is high.'),
Q('Which is physical capital in a bakery?', 'An oven', ['The bank balance','The baker’s effort','The wheat field'], 'The oven is a produced input; money is a financial asset.'),
Q('A price increase eliminates a shortage of seats. What remains?', 'Scarcity because seats still have competing uses', ['Unlimited seats','No opportunity cost','A permanent shortage'], 'Scarcity concerns resource limits, not only excess demand at one price.', '2'),
Q('A city chooses flood defenses instead of its next-best option, a library. What is the opportunity cost?', 'The value of the forgone library', ['All rejected projects combined','Only the construction payroll','The value of the flood defenses'], 'Opportunity cost is the next-best alternative sacrificed.'),
Q('Which resource category includes a mineral deposit?', 'Land', ['Labor','Physical capital','Entrepreneurship'], 'Land includes natural resources, not only surface area.'),
Q('Why can printing money alone fail to increase medical services?', 'Productive capacity still requires workers and equipment', ['Money is the only scarce input','Every price is fixed permanently','Scarcity disappears when nominal spending rises'], 'More purchasing power does not itself create real productive resources.', '2'),
]),
    T('1.2', 'Opportunity Cost and the Production Possibilities Curve (PPC)', '35', ['Calculate opportunity costs from a table or PPC.', 'Distinguish efficiency, unemployment, unattainability, and growth.', 'Explain constant, increasing, or decreasing opportunity cost and shifts in capacity.'],
`## Reading a PPC
A production possibilities curve places quantities of two outputs on its axes. With current technology and resources, a point on the frontier is productively efficient, an interior point leaves resources unemployed or inefficiently used, and an exterior point is currently unattainable. Moving from an interior point to the frontier raises actual production without increasing productive capacity.
Opportunity cost of extra X is the Y sacrificed divided by the extra X obtained. A straight frontier has constant opportunity cost. A frontier bowed away from the origin has increasing opportunity cost because resources are not equally suited to both products; the absolute slope rises as X increases. A frontier bowed toward the origin illustrates decreasing opportunity cost.
## Growth and graphing
More resources or improved productivity shift the frontier outward; destruction of productive resources shifts it inward. A technology change useful only for X can rotate the frontier outward along the X axis while leaving the Y intercept unchanged. Draw and label both axes, old and new curves, and any point of unemployment. Productive efficiency alone does not tell us which combination society values most.`,
E('Output changes from 20 meals and 10 coats to 28 meals and 6 coats. Find the opportunity cost of one additional meal.', 'Four coats are sacrificed for eight meals: 4/8 = 0.5 coat per meal. The reciprocal is two meals per coat.'), [
Q('A PPC table moves from (X=4,Y=18) to (X=7,Y=12). Cost of one extra X?', '2 Y', ['0.5 Y','6 Y','3 Y'], 'Six Y are sacrificed for three X: 6/3 = 2.', '3'),
Q('An economy moves from inside its unchanged PPC onto the frontier. What occurred?', 'Better use of existing resources', ['An outward shift of capacity','Necessarily higher technology','Production beyond capacity'], 'An interior-to-frontier movement reduces underutilization.', '4'),
Q('A bowed-out PPC reflects which condition?', 'Resources have differing suitability for the two goods', ['All resources transfer equally well','No resources are scarce','Opportunity cost is always zero'], 'As production expands, increasingly unsuitable resources must be transferred.', '2'),
Q('A new method improves only wheat production. Which PPC change is appropriate?', 'The wheat intercept rises; the other intercept can stay unchanged', ['Both intercepts must fall','Only an interior point moves','The frontier becomes unattainable everywhere'], 'Product-specific technology expands capacity asymmetrically.', '4'),
Q('What does a point beyond the present PPC mean?', 'Unattainable with present resources and technology', ['Efficient and currently attainable','Unemployed resources','A market surplus'], 'Growth or trade can change future production or consumption possibilities; current production is constrained.'),
Q('Which event shifts a production frontier inward?', 'Destruction of productive machinery', ['Reemployment of idle workers','Movement toward capital goods on the frontier','Consumers choosing different goods'], 'Losing productive resources reduces maximum feasible output.', '3'),
]),
    T('1.3', 'Comparative Advantage and Gains from Trade', '36', ['Compute absolute and comparative advantage using input and output data.', 'Find mutually beneficial terms of trade and explain specialization.'],
`## Productivity versus opportunity cost
Absolute advantage means producing more with the same inputs, or using fewer inputs for the same output. Comparative advantage means a lower opportunity cost. A producer can have absolute advantage in both goods but, when opportunity costs differ, cannot have comparative advantage in both.
For an output table, divide forgone output by gained output. If one worker can make 12 shirts or 6 shoes, a shirt costs 0.5 shoe. For an input table, compare time requirements: if a shirt requires 2 hours and a shoe 3 hours, a shirt costs 2/3 of a shoe. Do not invert these two procedures accidentally.
## Specialization and exchange
Specializing according to comparative advantage can raise combined output. A mutually advantageous trading price lies strictly between the two producers' opportunity costs. At an endpoint one trader is indifferent; outside the interval one is better off producing domestically. Trade can let consumption occur outside a domestic PPC without shifting that country's production frontier. Gains describe total possibilities, not a promise that every individual benefits equally.`,
E('A can make 12 rice or 6 cloth; B can make 8 rice or 8 cloth. Who exports rice?', 'A sacrifices 0.5 cloth per rice; B sacrifices 1 cloth. A has comparative advantage in rice. Any price strictly between 0.5 and 1 cloth per rice benefits both.'), [
Q('A makes 20 X or 10 Y; B makes 12 X or 12 Y. Who has comparative advantage in X?', 'A', ['B','Both equally','Neither can trade'], 'A costs 0.5 Y per X; B costs 1 Y.', '3'),
Q('If domestic opportunity costs of one X are 2 Y and 5 Y, which trading price benefits both?', '3 Y per X', ['1 Y per X','6 Y per X','0 Y per X'], 'The trading price must lie between the two opportunity costs.', '3'),
Q('One worker needs 3 hours per chair and 6 per desk. Cost of a desk?', '2 chairs', ['0.5 chair','6 chairs','3 chairs'], 'Six hours could produce two chairs.', '3'),
Q('A producer is absolutely more productive in both goods. Which conclusion follows?', 'Comparative advantage still depends on relative opportunity costs', ['It must export both goods','Trade cannot help it','It has comparative advantage in both'], 'Absolute productivity and relative sacrifice are distinct.'),
Q('After trade a country consumes beyond its domestic PPC. What is implied?', 'Exchange expands consumption possibilities', ['Domestic resources must have doubled','Its PPC definition is invalid','It produced outside its own capacity'], 'Imports allow consumption to differ from domestic production.', '4'),
Q('Two countries have identical opportunity costs. What does the basic comparative-advantage model predict?', 'No gains from specialization based on differing opportunity costs', ['Unlimited gains','Both have comparative advantage in both goods','Only the larger country gains'], 'The standard specialization gain requires different relative costs.', '2'),
]),
    T('1.4', 'Demand', '37–38', ['Distinguish movements along demand from demand shifts.', 'Predict demand effects of income, related prices, preferences, expectations, and buyers.'],
`## Demand is an entire relationship
Demand records the quantity consumers are willing and able to buy at each price, holding other factors constant. A lower own price raises quantity demanded, producing movement down the same demand curve. It does not shift demand. The inverse relationship reflects substitution toward the cheaper product and the increased purchasing power of income.
A rightward shift means more is wanted at every given price. Demand can rise with more buyers, stronger preferences, or expected future price increases. Higher income increases demand for a normal good but decreases demand for an inferior good. If the price of a substitute rises, demand for this good increases; if the price of a complement rises, demand decreases. Market demand combines individual quantities at each price.
## Building an explanation
For a coffee price increase, distinguish a movement on coffee demand from a possible rightward shift of tea demand. State the changed nonprice determinant, identify its relationship to the product, and then draw the correct curve. Price belongs on the vertical axis and quantity on the horizontal axis.`,
E('Income rises and consumers buy fewer bus trips at every fare. Classify the good and show the change.', 'Bus travel is an inferior good in this scenario. Demand shifts left; this is not movement caused by a fare change.'), [
Q('The price of a good falls, with all other conditions unchanged. What occurs?', 'Quantity demanded rises along the same curve', ['Demand shifts right','Demand shifts left','Supply necessarily shifts right'], 'Own-price changes produce movements along demand.', '4'),
Q('Tea and coffee are substitutes. Coffee becomes more expensive. Tea demand will:', 'Shift right', ['Shift left','Remain fixed by definition','Move downward along its curve only'], 'Some buyers substitute tea for relatively more expensive coffee.', '3'),
Q('Printers and ink are complements. A printer price increase will tend to:', 'Reduce demand for ink', ['Increase demand for ink','Increase ink supply','Leave ink purchases unaffected by definition'], 'Fewer printers purchased reduces demand for the complementary input.', '2'),
Q('Income rises and demand for used clothing falls. Used clothing is:', 'Inferior in this setting', ['Necessarily a complement','Necessarily a public good','A normal good'], 'An inferior good has demand that decreases when income rises.'),
Q('Which change shifts market demand for housing right?', 'More households enter the city', ['The price of this housing rises','Builders pay higher wages','Construction technology worsens'], 'More buyers raises demand at each housing price.', '3'),
Q('At $5, buyer A demands 3 units and B demands 7. Market quantity demanded is:', '10 units', ['4 units','21 units','5 units'], 'Market demand horizontally sums individual quantities at a common price.', '3'),
]),
    T('1.5', 'Supply', '39–40', ['Explain the law of supply and distinguish supply shifts from quantity supplied.', 'Predict supply effects of input costs, technology, expectations, policy, and sellers.'],
`## Suppliers and prices
Supply shows quantities sellers are willing and able to sell at each price. A higher own price normally increases quantity supplied because it covers the greater opportunity cost of expanding production. This is movement up an unchanged curve. Market supply adds firms' quantities at each price.
An increase in supply is a rightward shift: more output is offered at every price. Lower input costs, improved technology, additional sellers, and per-unit subsidies can increase supply. Higher input costs or per-unit taxes decrease it. Producers' expectations also matter: expecting higher future prices can reduce today's supply when goods can be stored. Changes in the profitability of other outputs can divert shared resources away from this market.
## Graphing and causal chains
Label price and quantity, then identify whether the shock changes the product's own price or a supply determinant. A wage increase shifts supply left; the subsequent higher market price creates movement on demand. Do not call a higher price an increase in supply. Distinguish shifts in a curve from the new equilibrium that results.`,
E('A bakery installs equipment that lowers unit cost. What changes on its bread supply graph?', 'Supply shifts right because it can offer more bread at each price. Bread’s own price need not rise for supply to increase.'), [
Q('A higher price of apples causes growers to offer more apples. This is:', 'An increase in quantity supplied', ['An increase in supply','A decrease in supply','A demand shift'], 'The cause is the product’s own price, so movement occurs on supply.', '4'),
Q('A decrease in energy costs for steelmakers will:', 'Shift steel supply right', ['Shift steel demand right','Move upward on unchanged supply only','Shift steel supply left'], 'Lower input costs make more steel profitable at each price.', '3'),
Q('A per-unit tax on sellers shifts supply:', 'Left or upward by the tax', ['Right or downward by the tax','Only along the existing curve','Demand left by definition'], 'The tax increases the cost of supplying each unit.', '4'),
Q('If firms can store grain and expect a much higher future price, current supply may:', 'Decrease', ['Increase necessarily','Become perfectly elastic','Equal demand at every price'], 'Sellers may withhold stock for future sale.', '2'),
Q('Which event directly increases market supply?', 'Entry of additional producers', ['Higher consumer income','A larger population of buyers','A higher own-market price alone'], 'More sellers raises total quantity offered at each price.'),
Q('At $8, firms supply 6, 9, and 5 units. Market supply at $8 is:', '20 units', ['8 units','10 units','270 units'], 'Add firm quantities at the same price: 6 + 9 + 5.', '3'),
]),
    T('1.6', 'Market Equilibrium, Disequilibrium, and Changes in Equilibrium', '41–42', ['Find equilibrium and calculate shortages or surpluses.', 'Predict price and quantity changes from single and simultaneous shifts.'],
`## Equilibrium and adjustment
Equilibrium occurs where quantity demanded equals quantity supplied. A price above equilibrium produces surplus: unsold output encourages sellers to cut price. A price below equilibrium produces shortage: competition among buyers puts upward pressure on price. A surplus or shortage is measured horizontally, as the difference between quantities at the specified price.
With upward supply and downward demand, increased demand raises both equilibrium price and quantity; decreased demand lowers both. Increased supply lowers price and raises quantity; decreased supply raises price and lowers quantity. These statements hold other determinants constant.
## Simultaneous changes
When both curves shift, one outcome may be uncertain. Demand and supply increasing together definitely raise quantity, but price depends on the relative shifts. Demand increasing while supply decreases definitely raises price, but quantity is ambiguous. Draw each shift separately before combining them, and state “indeterminate” when the information cannot establish magnitudes. Equilibrium is a positive description of a market outcome, not an automatic judgment that its distribution is fair.`,
E('At $4, Qd=90 and Qs=50. What is the imbalance and expected price pressure?', 'There is a shortage of 40 units. Buyers compete for scarce output, tending to raise price toward equilibrium.'), [
Q('At a price of $9, Qs=70 and Qd=45. Which imbalance exists?', 'A surplus of 25', ['A shortage of 25','A surplus of 115','Equilibrium'], 'Surplus is quantity supplied minus quantity demanded at that price.', '3'),
Q('Demand increases while supply is unchanged. What happens to equilibrium?', 'Price and quantity increase', ['Price falls and quantity rises','Price rises and quantity falls','Both decrease'], 'The new demand curve intersects supply at a higher price and quantity.', '4'),
Q('Supply increases while demand is unchanged. What happens?', 'Price falls and quantity rises', ['Price and quantity rise','Both fall','Price rises and quantity falls'], 'Additional supply lowers price and expands quantity traded.', '4'),
Q('Demand and supply both decrease. Which result is certain?', 'Equilibrium quantity falls', ['Equilibrium price falls','Equilibrium price rises','Quantity rises'], 'Both shifts reduce quantity; their price effects oppose one another.', '3'),
Q('Demand rises and supply falls. Which result is certain?', 'Price rises', ['Quantity rises','Quantity falls','Price falls'], 'Both changes put upward pressure on price, while quantity effects conflict.', '3'),
Q('Why does a market shortage tend to disappear in an unrestricted market?', 'Price rises, reducing quantity demanded and increasing quantity supplied', ['Demand automatically shifts left','Supply automatically shifts left','Price falls and increases excess demand'], 'Price adjustment causes movements on both existing curves.', '2'),
]),
  ] },
  { number: 2, title: 'Economic Indicators and the Business Cycle', weight: '12-17%', topics: [
    T('2.1', 'The Circular Flow and GDP', '48–49', ['Trace real and monetary flows among households, firms, government, and foreign participants.', 'Calculate GDP using expenditures, incomes, or value added; distinguish included production.'],
`## Counting production once
Gross domestic product is the market value of final goods and services produced inside a country during a period. “Domestic” concerns location, not the producer’s nationality. Final goods are purchased for final use; intermediate inputs are embodied in other products. Summing value added at every stage gives the same total without double counting.
In the circular flow, households supply factors to firms in resource markets and receive wages, rent, interest, and profit. Firms sell output in product markets and receive household spending. Government collects taxes and buys output; financial markets connect saving to investment; foreign participants trade goods and assets. Real resources and goods flow opposite the corresponding money payments.
The expenditure identity is GDP = C + I + G + (X − M). Investment includes new capital, residential construction, and inventory changes, not purchases of existing stocks. Government purchases count; transfers are not payments for current production. Imports are subtracted because imported spending may already be inside C, I, or G. Used goods are excluded, though newly produced dealer services count.`,
E('C=600, I=140, G=220, X=70, M=90. Calculate GDP.', 'GDP = 600+140+220+(70−90) = 940. Subtracting imports removes foreign production already included in expenditure categories.'), [
Q('C=500, I=100, G=150, exports=40, imports=60. GDP is:', '730', ['850','750','690'], '500+100+150+40−60 = 730.', '3'),
Q('Which transaction is investment in GDP accounting?', 'A business buys a newly produced machine', ['An investor buys existing shares','A household receives a pension transfer','A dealer resells an old machine without services'], 'Investment is new productive capital, inventories, or residential construction.'),
Q('A mill buys grain for $3 and sells flour for $8. Its value added is:', '$5', ['$11','$8','$3'], 'Value added equals output value less purchased intermediate inputs.', '3'),
Q('Why are imports subtracted in the expenditure identity?', 'To exclude foreign production already counted in spending', ['Because trade always reduces welfare','Because all imports are government spending','To count imports twice'], 'GDP measures domestic production, regardless of where buyers spend.', '2'),
Q('In the resource market, households usually:', 'Supply labor and receive wages', ['Buy final products from firms','Receive taxes from firms','Supply imports to foreign governments'], 'Households own factors; firms demand them.'),
Q('Unsold newly produced goods at year end enter GDP as:', 'Inventory investment', ['A transfer payment','Nothing until sold','An import'], 'Current production counts when produced; inventory change balances expenditure accounting.', '2'),
]),
    T('2.2', 'Limitations of GDP', '50', ['Explain omitted nonmarket and underground activity.', 'Evaluate why real GDP is an imperfect indicator of welfare and living standards.'],
`## Output is not complete well-being
GDP is useful for tracking market production, but it does not directly measure happiness, distribution, leisure, health, safety, or environmental quality. Two economies with equal real GDP can allocate resources and income very differently. Real GDP per capita divides inflation-adjusted output by population; it is more informative about average material resources than total GDP, but an average does not reveal inequality.
Unpaid household work and many volunteer services are omitted because no market transaction records their value. Underground activity is hard to observe, so measured GDP may understate production. Environmental damage can accompany counted output without an equal subtraction; cleanup expenditures can themselves raise GDP. A shift from unpaid family care to paid care can increase measured GDP even if broadly similar care is provided.
## Use evidence carefully
For comparisons across years, remove price changes; across population sizes, use per capita values. Then qualify the conclusion: higher real output can support higher living standards, but it does not establish that every person is better off. Distinguish a measurement omission from a moral judgment about an activity.`,
E('Real GDP rises 2% while population rises 4%. Does average real output increase?', 'No. Real GDP per capita changes by 1.02/1.04−1, about −1.9%. Total production rose, but production per person fell.'), [
Q('Which activity is normally omitted from GDP?', 'Unpaid care provided within a household', ['A paid nursing visit','A new factory','Public school salaries'], 'Nonmarket household services typically have no recorded market value.'),
Q('Real GDP doubles while population doubles. Real GDP per capita:', 'Is unchanged', ['Doubles','Halves','Rises by 4 times'], 'Both numerator and denominator change by the same factor.', '3'),
Q('Why can pollution make GDP an incomplete welfare measure?', 'Environmental harm is not fully deducted from market output', ['All polluting production is excluded','Cleanup can never count','Pollution is always an export'], 'Counted production and environmental costs need not move together.', '2'),
Q('Two countries have the same real GDP per capita. What remains unknown?', 'How income is distributed', ['Their identical average measured output','Whether their populations can be counted','Whether GDP contains final output'], 'Per capita figures are averages and do not show inequality.'),
Q('Previously unpaid childcare becomes paid care with unchanged hours and quality. Measured GDP tends to:', 'Rise', ['Fall necessarily','Remain unchanged by definition','Become negative'], 'The service now appears as a market transaction.', '2'),
Q('Which claim is justified by rising real GDP alone?', 'Measured inflation-adjusted production increased', ['Every household gained','Leisure increased','Environmental quality improved'], 'GDP supports a production claim, not every dimension of welfare.'),
]),
    T('2.3', 'Unemployment', '51–52', ['Calculate unemployment and labor-force participation rates.', 'Distinguish frictional, structural, and cyclical unemployment and measurement limitations.'],
`## Classifying people before calculating
The labor force includes employed people and unemployed people who are available and actively seeking work. A person without a job who has stopped looking is generally outside the labor force. Unemployment rate = unemployed/labor force × 100. Labor-force participation rate = labor force/eligible adult population × 100. Part-time workers count as employed even if they want full-time work, so the headline rate can understate underemployment.
Frictional unemployment results from normal job search and matching. Structural unemployment arises from a mismatch of workers’ skills or locations with available jobs. Cyclical unemployment is caused by deficient demand during a downturn. The natural rate includes frictional and structural unemployment; full employment does not mean zero unemployment. Actual unemployment above the natural rate indicates positive cyclical unemployment.
## Interpretation
When discouraged workers stop searching, both unemployment and the labor force fall. The unemployment rate may decline without any new jobs. Always state who changed classification before manipulating the fraction. Changes in demographics, institutions, and matching can change the natural rate; it is not permanently fixed.`,
E('An adult population of 200 has 114 employed and 6 actively seeking work. Calculate both rates.', 'Labor force=120. Unemployment=6/120=5%. Participation=120/200=60%. The remaining 80 are outside the labor force.'), [
Q('There are 90 employed and 10 unemployed workers. The unemployment rate is:', '10%', ['11.1%','90%','9%'], 'The denominator is the 100-person labor force.', '3'),
Q('A programmer loses work because her skills no longer match new jobs. This is:', 'Structural unemployment', ['Frictional unemployment only','Cyclical unemployment necessarily','Not unemployment if she searches'], 'A skills mismatch is structural, even without a recession.'),
Q('A recent graduate searches for a suitable first job. This is typically:', 'Frictional unemployment', ['Structural inflation','Cyclical unemployment by definition','Outside the labor force despite active search'], 'Normal matching and search create frictional unemployment.'),
Q('A discouraged worker stops searching. With no other changes, the headline unemployment rate:', 'Falls', ['Rises','Is necessarily unchanged','Becomes zero immediately'], 'Both numerator and denominator fall by one; with employment positive, the fraction falls.', '3'),
Q('At full employment, which unemployment remains?', 'Frictional and structural', ['Only cyclical','None','Only people counted as employed'], 'The natural rate is compatible with normal search and structural mismatch.'),
Q('Labor force=150 and eligible adult population=250. Participation rate is:', '60%', ['40%','66.7%','150%'], '150/250×100 = 60%.', '3'),
]),
    T('2.4', 'Price Indices and Inflation', '53–54', ['Construct a fixed-basket price index and calculate inflation.', 'Distinguish inflation, disinflation, and deflation and recognize index limitations.'],
`## From prices to an index
A price index compares the cost of a basket in one period with its cost in a base period: index = current basket cost/base basket cost × 100. A consumer price index tracks consumer purchases; it is not the price of a single product. Inflation between periods is (new index − old index)/old index × 100, using the earlier index as the denominator.
Inflation means the general price level rises. Deflation means it falls. Disinflation means a lower positive inflation rate: prices still rise, only more slowly. An index moving from 120 to 126 means 5% inflation, not 6% inflation and not a price level of 5.
## Limits of a fixed basket
Consumers substitute toward relatively cheaper goods, but a fixed basket can miss that response and overstate cost-of-living increases. New goods and quality changes complicate comparing “the same” consumption across years. Different households buy different baskets, so an average index need not match every household's experience. Distinguish index points, percentage changes, and purchasing power in every calculation.`,
E('A basket costs $80 in the base year, $100 last year, and $108 now. Find the present index and annual inflation.', 'Present index=108/80×100=135; last year’s index=125. Inflation=(135−125)/125×100=8%.'), [
Q('A basket cost $200 in the base year and costs $250 now. The index is:', '125', ['25','80','250'], '250/200×100=125.', '3'),
Q('CPI rises from 160 to 168. Inflation is:', '5%', ['8%','4.76%','60%'], 'The increase of 8 is divided by the earlier level, 160.', '3'),
Q('Inflation falls from 7% to 3%. Which description is correct?', 'Disinflation; the price level still rises', ['Deflation; prices fall 4%','Prices stop changing','Real GDP must fall 4%'], 'A lower positive rate still raises the price level.'),
Q('An index falls from 150 to 147. What occurred?', '2% deflation', ['3% inflation','2% disinflation with rising prices','47% inflation'], '(147−150)/150 = −2%.', '3'),
Q('Why can a fixed-basket index overstate the cost of maintaining living standards?', 'It may miss substitution toward cheaper alternatives', ['It always removes every quality improvement','It counts only producer goods','It assumes all prices are unchanged'], 'Substitution changes purchases away from goods whose relative prices rise.', '2'),
Q('The CPI is 140 with base year 100. Which conclusion is supported?', 'The measured basket costs 40% more than in the base year', ['Inflation this year is 40%','Every item rose exactly 40%','Real incomes rose 40%'], 'An index level compares basket costs with the base, not necessarily the prior year.'),
]),
    T('2.5', 'Costs of Inflation', '55', ['Explain purchasing-power effects and redistribution from unexpected inflation.', 'Distinguish expected inflation from unexpected inflation in contracts.'],
`## Who gains and who loses?
Inflation reduces the purchasing power of a fixed nominal amount. A nominal wage increase is not necessarily a real wage increase: subtract inflation approximately, or divide the wage growth factor by the price growth factor for an exact change. People with fixed nominal incomes may buy less unless payments are indexed.
Unexpected inflation redistributes purchasing power in fixed-rate lending contracts. Borrowers repay in money worth less than expected and gain relative to the original agreement; lenders lose. Unexpectedly low inflation reverses that result. When inflation is correctly anticipated, lenders can build expected inflation into nominal interest rates and workers can seek corresponding nominal wage adjustments.
## Other costs
Frequent repricing creates menu costs; avoiding depreciating cash creates transaction or “shoe-leather” costs. Uncertain inflation makes long-term planning difficult and obscures relative-price signals. Inflation does not necessarily make every person poorer: both prices and nominal incomes may change, and contract positions matter. Identify whether the problem specifies expected or actual inflation before assigning a winner.`,
E('A loan pays 6% nominal interest. Expected inflation was 2%, but actual inflation is 5%. Who benefits?', 'Expected real return was about 4%; actual real return is about 1%. The borrower benefits and lender loses relative to expectations.'), [
Q('Unexpectedly high inflation benefits which party to a fixed-rate loan?', 'The borrower', ['The lender','Both equally in real terms','Neither because nominal interest is fixed'], 'Repayment has less purchasing power than the lender expected.', '2'),
Q('Nominal wages rise 4% while prices rise 7%. Real wages approximately:', 'Fall 3%', ['Rise 11%','Rise 3%','Remain unchanged'], 'Real wage growth is approximately nominal growth minus inflation.', '3'),
Q('Which person is most directly hurt by rising prices with no income adjustment?', 'A retiree receiving a fixed nominal pension', ['A borrower with unexpectedly low real repayments','A worker whose wages rise faster than prices','A seller whose costs fall'], 'An unchanged nominal income buys fewer goods.'),
Q('Reprinting restaurant menus after frequent price changes illustrates:', 'Menu costs', ['Cyclical unemployment','Crowding out','A capital inflow'], 'Changing posted prices uses real resources.'),
Q('If inflation is lower than expected, a fixed-rate lender usually:', 'Receives a higher real return than expected', ['Receives a lower real return than expected','Cannot be affected','Receives less nominal principal automatically'], 'The fixed repayment loses less purchasing power.', '2'),
Q('Why does expected inflation tend to enter nominal loan rates?', 'Lenders seek compensation for expected purchasing-power loss', ['Expected inflation changes principal into real goods','Nominal rates must always equal zero','Borrowers determine inflation alone'], 'The nominal rate includes a real return plus expected inflation.', '2'),
]),
    T('2.6', 'Real v. Nominal GDP', '56', ['Calculate nominal and real GDP and the GDP deflator.', 'Use real GDP growth and real GDP per capita appropriately.'],
`## Separate price and quantity
Nominal GDP values current output at current prices. Real GDP values output using a common price benchmark, allowing production quantities to be compared across time. In a simple base-year exercise, multiply each year's quantities by base-year prices and sum. Nominal GDP can rise because prices rise, output rises, or both.
GDP deflator = nominal GDP/real GDP × 100. Therefore real GDP = nominal GDP/(deflator/100). The deflator covers domestically produced final output; the CPI covers a consumer basket and can include imported consumer goods. Their coverage and baskets differ, so they need not move identically.
## Growth calculations
Real growth = (new real GDP − old real GDP)/old real GDP × 100. Real GDP per capita = real GDP/population. Use real rather than nominal growth to infer changes in production, and per capita output when comparing average material living standards. The base year's nominal and real GDP are equal by construction. A change in the base year changes index levels, not the underlying physical production.`,
E('Nominal GDP is $1,800 billion and the deflator is 120. What is real GDP?', 'Real GDP=1,800/1.20=$1,500 billion in base-year prices. Dividing by 120 without converting the index to a ratio is incorrect.'), [
Q('Nominal GDP=900 and real GDP=750. The GDP deflator is:', '120', ['83.3','150','20'], '900/750×100=120.', '3'),
Q('Nominal GDP rises 10% while all prices rise 10% and quantities do not change. Real GDP:', 'Is unchanged', ['Rises 20%','Rises 10%','Falls 10%'], 'Real GDP isolates quantities valued at common prices.', '2'),
Q('A base-year price is $4 and current quantity is 30. Contribution to real GDP is:', '$120', ['$34','$7.50','The current price is required'], 'Use the base price times current quantity.', '3'),
Q('Which item can directly affect CPI but is excluded from the GDP deflator’s domestic output basket?', 'An imported consumer appliance', ['A domestically produced machine','A newly built domestic road','Domestic business inventories'], 'CPI includes consumer imports; the GDP deflator concerns domestic production.'),
Q('Real GDP rises from 500 to 525. Growth is:', '5%', ['25%','4.76%','105%'], '25/500×100=5%.', '3'),
Q('In the base year, the GDP deflator equals:', '100', ['0','1%','The nominal growth rate'], 'Nominal and real GDP use the same prices in the base year.'),
]),
    T('2.7', 'Business Cycles', '57', ['Identify expansion, peak, contraction, and trough.', 'Relate output gaps to unemployment and potential GDP.'],
`## Fluctuations around a changing trend
A business cycle is an irregular fluctuation in actual real output around a long-run path of potential output. Expansion raises actual output, usually reducing cyclical unemployment; a peak marks a transition toward contraction. Contraction reduces output and raises cyclical unemployment; a trough precedes recovery. Cycles do not have fixed lengths or amplitudes.
Potential GDP is the output sustainable when resources are employed at normal full-employment rates. It can grow with labor, capital, and productivity. A negative output gap means actual GDP is below potential; unemployment is generally above its natural rate. A positive gap means actual output temporarily exceeds sustainable potential, often with unemployment below its natural rate and upward price pressure.
## Read the axes
A time-series graph has real GDP vertically and time horizontally. Potential GDP is a trend, not the same as a peak. A contraction can coexist with positive GDP, and growth slowing from 4% to 2% is still expansion if output continues rising. Distinguish the level of output, its growth rate, and its distance from potential.`,
E('Actual real GDP is 980 while potential is 1,000. Identify the gap.', 'The negative gap is 20, or 2% of potential. Cyclical unemployment is likely positive; actual output can still be increasing while the gap persists.'), [
Q('The lowest point before output begins recovering is a:', 'Trough', ['Peak','Price ceiling','Natural unemployment rate'], 'A trough marks the turning point from contraction to expansion.'),
Q('Actual GDP is below potential. Unemployment is generally:', 'Above the natural rate', ['Always zero','Below the natural rate','Equal to employment'], 'Deficient output is associated with positive cyclical unemployment.', '2'),
Q('Real output grows at 2% after growing at 4%. This alone indicates:', 'Slower expansion', ['A fall in real output','Deflation','A trough with certainty'], 'A smaller positive growth rate still means output is rising.'),
Q('Actual GDP=1,050 and potential=1,000. The output gap is:', 'Positive 5%', ['Negative 5%','Positive 50%','Zero'], '(1,050−1,000)/1,000×100=5%.', '3'),
Q('Which change raises potential GDP rather than simply moving output along the cycle?', 'Sustained productivity improvement', ['Reemployment of idle workers alone','A temporary increase in spending with fixed capacity','A temporary decline in unemployment below its natural rate'], 'Productivity expands sustainable production capacity.', '3'),
Q('A typical contraction is associated with:', 'Falling real output and rising cyclical unemployment', ['Negative total GDP','Zero structural unemployment','An automatic increase in potential output'], 'A downturn reduces utilization of existing productive resources.', '2'),
]),
  ] },
];

const course = extendCourse(baseline, {
  code: 'AP_MACRO', name: 'AP Macroeconomics', color: '#4F46E5', icon: 'MA',
  description: 'Economic indicators, national income, financial markets, stabilization, growth, and international finance.',
  ced: { url: 'https://apcentral.collegeboard.org/media/pdf/ap-macroeconomics-course-and-exam-description.pdf', effective: 'Fall 2026', verified: '2026-11-30' },
  skills: [{ id: '1', title: 'Principles and Models' }, { id: '2', title: 'Interpretation' }, { id: '3', title: 'Manipulation' }, { id: '4', title: 'Graphing and Visuals' }],
  exam: { questions: 60, minutes: 70, unitWeights: [4, 8, 12, 12, 17, 7], frqMinutes: 60 }, units,
});

export default addEconomicsCompletion(course, macroCompletion);
