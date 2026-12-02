// Small practice sets for topics that previously fell below the three-question lesson check.
// Each line gives an original stem, key, three distractors and a worked explanation.
const lessons = {};
function set(keys, rows) {
  for (const key of keys.split(' ')) lessons[key] = rows.trim().split('\n').map(row=>row.split('|'));
}
set('AP_PRECALC/1.2',`
A reservoir drops from 75 to 57 liters in six minutes. What is its average rate of change?|−3 L/min|3 L/min|−18 L/min|−.33 L/min|Divide the signed change of −18 liters by six minutes.`);
set('AP_PRECALC/1.4',`
At successive integer inputs the first differences of a polynomial are 2,6,12,20. Which differences are constant?|Third|First|Second|The original values|Second differences are 4,6,8; their consecutive differences are 2,2.
Which polynomial graph can have up to three distinct turning points?|A degree-four polynomial|A nonconstant linear function|A quadratic|A cubic|A polynomial of degree n has at most n−1 turns.`);
set('AP_PRECALC/1.5',`
A polynomial with real coefficients has root 2+3i. Which is necessarily another root?|2−3i|−2+3i|3+2i|−3−2i|Nonreal zeros of real-coefficient polynomials occur in conjugate pairs.`);
set('AP_PRECALC/1.14',`
A rectangle of fixed area 30 has one side x. What models its other side?|30/x|30−x|30x|x/30|The product of the two positive side lengths must remain 30.
A taxi charges 8 for the first 2 km plus 3 per km beyond 2. What is the fare at 5 km?|17|15|23|11|Use the second branch, 8+3(5−2). A single proportional rate would ignore the initial charge.`);
set('AP_PRECALC/2.9 AP_PRECALC/2.10',`
If log base b of 81 is 4, which positive base b works?|3|9|4|27|Solve b to the fourth power equals 81.
The function f(x)=2·3^x has which inverse on positive inputs?|log base 3 of (x/2)|2 log base 3 of x|log base 2 of (x/3)|3^(x/2)|Solve y=2·3^x for x, then switch the names of the variables.`);
set('AP_PRECALC/3.1 AP_PRECALC/3.7',`
A height signal has consecutive maxima at minutes 3 and 15. Its angular frequency in radians per minute is|π/6|6π|π/12|12π|Its period is 12; divide 2π by 12.
Water height has minimum 4 at t=0 and maximum 14 at t=3 hours. Which model has the required phase and period?|9−5 cos(πt/3)|9+5 cos(πt/3)|5−9 cos(πt/3)|9−5 cos(2πt/3)|The midline is 9, amplitude 5 and full period 6. A negative cosine starts at the minimum.`);
set('AP_PRECALC/3.13',`
Which polar point has Cartesian coordinates (0,−3)?|(3,3π/2)|(3,π/2)|(3,π)|(−3,0)|Compute x=r cos θ and y=r sin θ.`);
set('AP_PRECALC/4.3',`
A point has x=t² and y=3t. What is its average horizontal velocity from t=1 to 3?|4|2|3|8|Subtract positions 9−1 and divide by 2.
Over one second a point has zero horizontal displacement and positive vertical displacement. Its average vertical rate per unit horizontal change is|undefined|zero|one|necessarily the vertical displacement per second|The horizontal change is the denominator and equals zero.`);
set('AP_PRECALC/4.4 AP_PRECALC/4.7',`
Which parameterization traces the line through (1,2) and (4,0)?|(1+3t,2−2t)|(1+4t,2+2t)|(3+t,−2+t)|(1+2t,2+3t)|The direction vector from the first point to the second is (3,−2).
For x=cos t and y=sin t with 0≤t≤π, which locus is traced?|Upper unit semicircle|Lower unit semicircle|The full disk|The full circle twice|x²+y²=1 and sin t is nonnegative on this interval.`);
set('AP_PRECALC/4.6',`
What kind of curve satisfies x²/16+y²/9=1?|Ellipse|Parabola|Hyperbola|Pair of parallel lines|Both square terms have positive coefficients and positive unequal denominators.
A point stays equally distant from a fixed point and a fixed line. What curve describes its locus if the point lies off the line?|Parabola|Ellipse|Circle|Hyperbola|These are the focus and directrix of a parabola.`);
set('AP_PRECALC/4.11',`
Which matrix has no inverse?|Rows (2,4),(3,6)|Rows (1,0),(0,1)|Rows (0,1),(1,0)|Rows (2,0),(0,3)|The first determinant is 12−12=0 and the others are nonzero.
A matrix transforms the plane and has determinant −3. How does it affect area?|Multiplies area by 3 and reverses orientation|Makes all areas zero|Multiplies area by 1/3|Preserves area|Area scale is the determinant’s absolute value; its sign gives orientation.`);
set('AP_PRECALC/4.14',`
A two-location migration model has transition matrix with rows (.7,.2),(.3,.8). From state (0,50), how many move into location one after one step?|10|15|35|40|Use the first row times the initial column: .7·0+.2·50.
With a constant transition matrix M and initial column x, which expression predicts the distribution after three steps?|M³x|3Mx|M(x+3)|x³M|Each time step applies the same linear transformation to the previous state.`);
set('AP_STATS/5.2',`
A correlation of −.8 becomes what if both variables are converted from meters to centimeters?|−.8|.8|−80|−.008|Changing units by positive scale factors leaves direction and standardized linear association unchanged.`);
set('AP_CALC_AB/5.11 AP_CALC_BC/5.11',`
Among rectangles of area 16, what is the smallest perimeter?|16|8|32|64|The sides x and 16/x give perimeter 2x+32/x. Its minimum occurs at x=4.
An objective has just one interior critical point on a closed interval. To establish its absolute maximum, what else must be checked?|The endpoint values|Only the sign of the objective|Only the midpoint|The third derivative at every point|Absolute extrema may occur at an endpoint even with an interior critical point.`);
set('AP_CALC_BC/6.11',`
To evaluate ∫x cos x dx using integration by parts, which choice immediately reduces polynomial degree?|u=x and dv=cos x dx|u=cos x and dv=x dx|u=x cos x and dv=dx|u=1 and dv=x cos x dx|Differentiating x leaves 1 and cos x has the elementary primitive sin x.
Evaluate ∫ from 0 to 1 of x e^x dx.|1|e−1|e|0|An antiderivative is (x−1)e^x; its endpoint values are 0 and −1.`);
set('AP_CALC_AB/6.14 AP_CALC_BC/6.14',`
Which integrand immediately suggests u=x²+1?|2x/(x²+1)|1/(1+x)|cos x|1/x³|Only the first contains this inner function and its exact derivative as a factor.
Before integrating (x²+4)/(x−1), what algebraic operation reduces the rational expression?|Polynomial long division|Squaring the denominator|Differentiating the numerator only|Dropping the constant term|The numerator degree exceeds that of the denominator. Division gives a polynomial plus a proper fraction.`);
set('AP_CALC_BC/6.13',`
For which p does the integral of x^(−p) from 1 to infinity converge?|p>1|p<1|p=1 only|Every positive p|Evaluating the power antiderivative shows a finite upper-end limit only above 1; p=1 gives a logarithm.
Why must an integral across an interior infinite discontinuity be split?|Each one-sided improper integral must converge separately|Equal divergent areas always cancel|A single symmetric limit always equals the improper integral|Replacing the point value removes the singular behavior|A symmetric principal value can exist even when the improper integral diverges.`);
set('AP_CALC_BC/7.9',`
A population satisfies P′=.1P(1−P/80) and P starts at 100. What is its initial direction?|Decreasing|Increasing|Constant at 100|Oscillating|Above carrying capacity the growth factor is negative.
For P′=kP(1−P/200), k>0, what happens to a solution starting at 50 in the long run?|It approaches 200|It approaches zero|It grows without bound|It reaches a maximum at 100 and falls|Growth remains positive below the stable equilibrium 200 and tends to zero as P approaches it.`);
set('AP_CALC_AB/8.6 AP_CALC_BC/8.6',`
Two graphs switch which is larger on [a,b]. Which expression gives total area between them?|Integral of the absolute difference|Absolute value of the integral for every case|Integral of their sum|Difference of their slopes|The absolute difference captures each positive slice independently.
For y=x² and y=1 on [−2,2], where must an upper-minus-lower area calculation change formulas?|At −1 and 1|At 0 alone|Only at −2|At no interior point|The graphs intersect at both roots of x²=1 and exchange order at each.`);
set('AP_CALC_AB/8.8 AP_CALC_BC/8.8',`
Cross sections are squares with side length 2x, 0≤x≤1. Find the volume.|4/3|2/3|2|4|Integrate the area 4x² from 0 to 1.
A base segment of length d is the hypotenuse of an isosceles right triangle. Its area is|d²/4|d²/2|d²|2d²|Each leg is d/√2; multiply the two legs and divide by two.`);
set('AP_CALC_AB/8.10 AP_CALC_BC/8.10 AP_CALC_AB/8.12 AP_CALC_BC/8.12',`
Rotating the segment from y=1 to y=4 about y=5 gives which outer radius?|4|1|5|3|The farther endpoint is y=1, four units from the axis.
Rotate 0≤y≤x about y=0 on [0,2]. What is the volume?|8π/3|4π|2π/3|8π|Integrate πx² from 0 to 2.`);
set('AP_CALC_BC/8.13',`
Given x=g(y) on [c,d], what integrand gives arc length with respect to y?|√(1+[g′(y)]²)|1+g(y)²|g′(y)|πg(y)²|The local displacement length is the square root of dx²+dy².
A particle travels once around a circle of radius 3. What are distance and displacement magnitude?|6π and 0|0 and 6π|3π and 3|6 and 6|Distance is the circumference; the final position equals the start.`);
set('AP_CALC_BC/9.9',`
When inner and outer positive polar curves switch roles across a ray, how should area be found?|Split at that ray and use outer²−inner² on each subinterval|Integrate the sum of the radii throughout|Subtract the two radii and square the result|Use whichever curve is outer initially for the whole interval|Each sector contributes half the difference of squared radii times dθ.
For 0≤θ≤π/2, find the area between constant radii 3 and 1.|2π|4π|π|3π/2|Half of (9−1) times π/2 equals 2π.`);
set('AP_CSA/1.1',`
A Java program compiles but attempts to read element 5 of a five-element array. When will the error occur?|When the statement executes|When the source is saved|When the code is compiled|Only when the answer is displayed|The array exists at run time. Its valid indices are 0 through 4.
A program computes the perimeter of a square as side * side and prints 9 for side 3. What best describes the error?|A logic error|A missing class file|A syntax error|A failed cast|The arithmetic is legal and executes, but it implements area instead of perimeter.`);
set('AP_CSA/1.3',`
What does Java print for System.out.print("x" + 2 + 3)?|x23|x5|5x|23x|Addition associates left to right. After the first operation, the left operand is a String.
What value does the Java int expression 3 + 11 / 4 produce?|5|5.75|3|6|Integer division runs before addition and yields 2.`);
set('AP_CSA/1.4',`
A Scanner reads the next integer, 6, into n. After n = n + 4, which value would println(n) display?|10|6|4|An input prompt|Assignment computes the right-hand expression using the current value and stores the result.
Which declaration allows the special value null as the initial value of a variable?|String label = null|int label = null|boolean label = null|double label = null|String is a reference type. The other three types hold primitive values.`);
set('AP_CSA/1.5',`
What value does (int)(-3.9) produce in Java?|−3|−4|3|4|A narrowing cast from double to int discards the fractional part toward zero.
Which expression gives 2.5 when a and b are int variables with values 5 and 2?|((double) a) / b|(double) (a / b)|a / b|((int) a) / b|Converting an operand before division causes floating-point division.`);
set('AP_CSA/1.6',`
Starting with int x = 7, what value does x have after x %= 4?|3|1|4|7|The remainder after removing one group of 4 from 7 is 3.
Starting with int n = 4, execute n += 3 and then n *= 2. What does n hold?|14|10|11|8|The first update stores 7. The second multiplies the updated value by 2.`);
set('AP_CSA/1.11',`
Which Java expression generates a uniformly random integer from 4 through 9 inclusive?|(int)(Math.random() * 6) + 4|(int)(Math.random() * 5) + 4|(int)Math.random() * 6 + 4|(int)(Math.random() * 9) + 4|Scaling by six produces six possible integer offsets, 0 through 5.
What does Math.abs(-4) + Math.sqrt(9) evaluate to?|7.0|−1.0|13.0|5.0|The absolute value is 4 and the square root is 3.0.`);
set('AP_CSA/1.14',`
Given String s = "plane", what value does s.substring(1,4) return?|"lan"|"plan"|"lane"|"pla"|Index 1 is included and the ending index 4 is excluded.
If two Counter objects begin at zero and a.increment() changes the receiver’s count, what happens when a.increment() runs once and b is distinct from a?|a has count 1 and b has count 0|Both have count 1|Only b changes|The method requires two receivers|An instance method acts on the receiving object’s instance state.`);
set('AP_CSA/2.6',`
For non-null Strings a and b, which test compares their character sequences?|a.equals(b)|a == b|a.length() == b.length()|a != b|String overrides equals to compare content. Reference equality tests identity.
Which condition is equivalent to !(age < 13 && member)?|age >= 13 OR !member|age >= 13 AND !member|age < 13 OR member|age > 13 AND member|De Morgan’s law negates each part and switches the conjunction to a disjunction.`);
set('AP_CSA/2.9',`
A loop processes integers 7, 4, 8, 5. Starting at zero it increases count only when the current integer is even. What is count after the loop?|2|4|12|3|Only 4 and 8 pass the selection test.
To find the greatest value in a nonempty sequence that may contain only negative values, what is a reliable initial candidate?|The first actual value|Zero|One|The number of entries|Starting with an element ensures the reported maximum belongs to the sequence.`);
set('AP_CSA/2.10',`
A loop examines every consecutive pair of characters in "banana" and counts occurrences of "an". What is the count?|2|1|3|4|The pairs beginning at indices 1 and 3 match.
Which loop bound safely visits every two-character substring of a String s using substring(i,i+2), starting with i=0?|i < s.length()-1|i < s.length()|i <= s.length()|i < s.length()-2|The last valid starting index is length minus two. The ending index may equal length.`);
set('AP_CSA/2.12',`
A loop runs n times and performs three comparisons per iteration. When n doubles, its comparison count|doubles|quadruples|stays the same|increases by exactly three|The count is 3n and becomes 6n.
A loop runs n times and its body contains another loop that executes n times for each outer iteration. How many times does the inner body run?|n squared|2n|n+1|n divided by 2|Each of the n outer iterations entails n inner iterations.`);
set('AP_CSA/3.2',`
A class plans to distribute software with a third-party library. What information should they examine first?|The license terms for redistribution and attribution|Only the library’s filename|Whether one team member downloaded it|Whether the library is popular|Permission to obtain code and permission to redistribute it depend on the license.
A scheduling app systematically assigns fewer shifts to workers who use older phones. Which design review would best investigate this outcome?|Compare assignment rates and test how device-dependent inputs affect them|Increase the text size alone|Count only total assignments|Remove the app’s contact address|Testing across affected groups can reveal an unintended consequence of a design decision.`);
set('AP_CSA/3.6',`
A method receives an ArrayList reference and appends "blue" to that list. The caller then examines the same list. What will it observe?|The appended element|An unchanged copy|A null reference|A compilation error for passing a list|The reference value is copied, so both references initially designate the same object.
A method assigns its local parameter p to a newly constructed object. What happens to the caller’s original reference variable?|It still points to the original object|It points to the new object|It becomes null|It becomes inaccessible|Reassigning a parameter changes the local copy of the reference.`);
set('AP_CSA/3.8',`
A local variable score has the same name as an instance field. Within that scope which expression explicitly names the current object’s field?|this.score|local.score|score.this|static.score|The keyword this designates the receiver, resolving the shadowed field.
A variable is declared inside an if block. Where can subsequent code directly refer to that local name?|Inside the same block after its declaration|Throughout all methods in the class|Anywhere in the package|Only in the class constructor|A block-scoped local variable’s name goes out of scope at the closing brace.`);
set('AP_CSA/3.9',`
A constructor receives int speed and the class has an instance field speed. Which assignment sets the field from the parameter?|this.speed = speed|speed = speed|speed = this.speed|this = speed|The explicit receiver selects the field for the assignment target.
An instance method passes this to another method. What is being passed?|A reference to the current receiving object|A copy of every field|The class name as text|The return value of the method|Each instance-method invocation has a receiver, identified by this.`);
set('AP_CSA/4.1',`
An attendance app needs daily counts per building. Which design reduces the amount of personal information collected?|Store totals per building without storing individual names|Store every student’s location history indefinitely|Publish a roster with home addresses|Store full names alongside every total|Aggregate counts serve the stated purpose without keeping identifiable attendance histories.
A transit model is trained only on weekday commuters. Why could its weekend predictions be inaccurate?|The sample underrepresents weekend travel patterns|A larger file always reduces accuracy|Weekday records cannot be numeric|A compiled program cannot use samples|A missing population or time period can bias the relationships inferred from data.`);
set('AP_CSA/4.2',`
A data table contains one row per book and columns title, pages, and year. How should a program count books published after 2020?|Visit each row, inspect its year, and increment a counter if the year exceeds 2020|Count all columns|Sort the titles and return the first|Sum the page numbers|A row represents one observation. The year field supplies the filter condition.
Before coding a program that computes each station’s mean rainfall, which plan describes the required data?|Group measurements by station and track a sum and count for each|Count only stations|Average the station names|Keep only the largest single measurement|The grouping field identifies related observations, and a sum divided by count yields their mean.`);
set('AP_CSA/4.6',`
A text file contains three lines, each with a full name containing spaces. Which Scanner strategy preserves each full name?|Call nextLine while hasNextLine is true|Call nextInt repeatedly|Call next exactly once per person|Read only the first character of each line|nextLine consumes the rest of a line including internal spaces.
Why would a program write results to a file before exiting?|To retrieve the results in a later execution|To change all local variables to static|To eliminate the need to parse input|To make every value an integer|Files persist after a process stops, whereas its local variables cease to exist.`);
set('AP_CSA/4.10',`
When removing every negative item from an ArrayList by index, why is a backward traversal convenient?|Removing an item shifts only higher indices that were already visited|The list becomes sorted automatically|Indices begin at one during backward traversal|Backward removal converts all negatives to zero|Earlier unvisited elements retain their current indices.
A list contains [4, 7, 7, 2]. A loop adds each value strictly greater than 4 to a total. What is the total?|14|7|18|20|Both copies of 7 contribute. Neither 4 nor 2 passes the test.`);
set('AP_CSA/4.13',`
For the int matrix {{2,5,1},{4,0,3}}, what is the sum of the entries in column index 1?|5|4|7|8|Column 1 contains 5 in row 0 and 0 in row 1.
A program visits every entry of a rectangular int matrix m by rows. Which bound is appropriate for columns of row r?|c < m[r].length|c < m.length|c <= m[r].length|c < r|Each row is an array whose length gives its column count.`);
set('AP_CSA/4.15',`
Selection sort places the smallest remaining item in the next position. What is [6,3,5,1] after the first swap?|[1,3,5,6]|[3,6,5,1]|[1,3,6,5]|[6,3,1,5]|The minimum, 1, swaps with the first item, 6.
Insertion sort inserts 4 into the sorted prefix [2,5,7]. Which values move right to open a space?|5 and 7|2 only|7 only|2 and 5|All prefix elements greater than the inserted item shift one position right.`);
set('AP_CSA/4.17',`
Recursive binary search inspects the middle value, 18, in a sorted ascending array. The target is 12. Which part can contain it?|The part strictly left of the middle|The part strictly right of the middle|Only the middle index|Neither part solely because 12 is smaller|Sorted order excludes the middle and every higher value.
Merge sort merges ascending halves [1,6] and [2,4]. After it outputs 1, what is the next item?|2|6|4|1 again|Compare the two remaining front items, 6 and 2, and take the smaller.`);
set('AP_CSP/3.7',`
If a nested discount rule first checks member and then, inside that branch, checks age < 18, which customer reaches the inner true branch?|A 16-year-old member|A 17-year-old nonmember|A 20-year-old member|Every customer under 18|Both the outer membership condition and the inner age condition must hold.
A program assigns "A" for scores at least 90, otherwise "B" for scores at least 80, otherwise "C". Which value tests the lower boundary of the B branch?|80|79|90|100|A score of 80 fails the first condition and exactly meets the second.`);
set('AP_CSP/3.9',`
An algorithm counts positive numbers in a list. Which change adapts it to count negative numbers?|Replace the selection test with value < 0|Add one for every element|Start the counter at the list length|Return the last list value|The traversal and counter can be reused. The condition identifies the new subset.
A proposed algorithm claims to return the largest list element but starts its maximum at zero. Which test input demonstrates a failure?|[-5,-2]|[0,1]|[3,4]|[2,0]|Neither negative value replaces zero, so the result would be absent from the list.`);
set('AP_CSP/3.11',`
Which condition is required to use binary search on a list of numbers by value?|The list is sorted in the order assumed by the comparison|All numbers are positive|The list length is even|The target occurs exactly once|Sorted order allows an entire half of the search interval to be discarded.
A binary search has exactly 31 candidates and checks the middle item first. If it misses, how many candidates remain at most?|15|30|16|1|After removing the middle, each half contains 15 items and only one half could contain the target.`);
set('AP_CSP/3.13',`
Which parameter would let a procedure that draws a square serve callers who need different sizes?|Side length|The procedure’s own name|A fixed initial color only|The text printed at startup|A caller can change dimensions by supplying a different side length to the same instructions.
A procedure returns the count of entries meeting a threshold. Which call tests the boundary for the rule "at least 5"?|Use the list [4,5,6] with threshold 5 and expect 2|Use [1] with threshold 8 and expect 1|Use [] and expect 5|Use [5] and expect 0|The equal value and the value above the boundary count. The value below it does not.`);
set('AP_CSP/3.14',`
A map library supplies distance(pointA,pointB). Which detail does a caller need from its API documentation?|The parameter format and the units of the result|The private variable names of its implementation|The author’s home address|The line where the loop starts|The interface describes what a caller must supply and how to interpret the returned value.
What is a benefit of using one tested library routine for date calculations in several programs?|Each program can reuse a common implementation|Dates will never need validation|Every program must have identical output|The programs no longer have inputs|A shared abstraction reduces duplicated work and provides consistent date logic.`);
set('AP_CSP/3.15',`
In AP pseudocode, RANDOM(1,6) returns an integer with inclusive endpoints. What is the probability of obtaining at least 5?|1/3|1/6|1/2|5/6|Two of the six equally likely results, 5 and 6, qualify.
Which simulation represents a success with probability 0.7 on each independent trial?|Record success when RANDOM(1,10) ≤ 7|Record success when RANDOM(1,10) < 7|Record success when RANDOM(1,7) = 7|Alternate success and failure|Seven of the ten equally likely values count as success.`);
set('AP_CSP/3.18',`
A decision problem is undecidable. What does this tell us about algorithms for it?|No algorithm can always terminate and answer correctly for every valid input|Every single instance is impossible to answer|The fastest algorithm takes exactly quadratic time|Only random guesses can solve any instance|Undecidability is a statement about a single correct terminating procedure for all instances.
A tool correctly identifies termination for a restricted family of programs. What can be concluded?|It can solve those restricted cases even though the general halting problem is undecidable|It settles termination for every program|The general problem has become decidable|The restricted family must contain every possible program|A method can handle a restricted class without solving the unrestricted problem.`);


set('AP_PHYSICS_1/1.1',`
Which quantity needs a direction as well as a magnitude?|Displacement|Elapsed time|Mass|Distance traveled|Displacement compares final and initial positions and has direction.
An athlete completes one 400 m lap in 80 s. What is the magnitude of the average velocity?|0 m/s|5 m/s|80 m/s|400 m/s|The start and finish positions coincide, so displacement divided by time is zero.`);
set('AP_PHYSICS_1/6.5 AP_PHYSICS_CM/6.5',`
A wheel of radius .4 m rolls without slipping at 2 m/s. Find its angular speed.|5 rad/s|.8 rad/s|2.4 rad/s|.2 rad/s|Use ω=v/R.
For pure rolling on a stationary road, which point has greatest instantaneous speed relative to the road?|The top of the wheel|The point of contact|The center|Every point has the same speed|At the top the tangential and translational velocities add; at the contact they cancel.`);
set('AP_PHYSICS_1/6.6 AP_PHYSICS_CM/6.6',`
A satellite doubles its circular orbital radius around the same planet. What happens to its speed?|It falls by a factor of √2|It doubles|It halves|It rises by a factor of √2|Orbital speed scales as the inverse square root of radius.
A satellite moves faster at the nearer part of an elliptical orbit. Which conservation law most directly relates radius and tangential speed at the two apsides?|Angular momentum|Kinetic energy alone|Gravitational potential energy alone|Linear momentum of the satellite alone|The central gravitational force has zero torque about the planet; at the apsides L=mrv.`);
set('AP_PHYSICS_CM/2.4 AP_PHYSICS_CM/2.5',`
A 5 kg cart is moving east at constant velocity in an inertial frame. What is the vector sum of the applied forces?|Zero|5 N east|East and proportional to speed|Equal to its weight east|Constant velocity means zero acceleration and hence zero net force.
A 2 kg puck experiences a net force of 6 N south for 3 s. What change in velocity occurs?|9 m/s south|3 m/s south|18 m/s south|1 m/s south|Acceleration is 3 m/s² south; multiply by the duration.`);
set('AP_PHYSICS_CM/2.9',`
For vertical linear drag F=−bv, how does doubling b change terminal speed at fixed mass?|It halves|It doubles|It quadruples|It stays the same|At terminal speed bv balances mg.
With dv/dt=g−bv/m, why do successive equal time intervals add progressively less speed during a fall from rest?|The growing drag reduces the net accelerating force|Gravity switches direction|The mass increases|Terminal speed requires a sudden force reversal|The initial acceleration g decreases continuously toward zero.`);
set('AP_PHYSICS_CM/3.2',`
A constant 10 N force acts at 60° to a 2 m displacement. What work does it do?|10 J|20 J|5 J|0 J|Work is Fd cos θ=10·2·.5.
A 4 kg object speeds up from 2 to 3 m/s. What was the net work?|10 J|2 J|18 J|26 J|Net work equals ½·4·(9−4).`);
set('AP_PHYSICS_CM/4.4',`
Two carts collide and latch together on a track with negligible external impulse. Which statement is generally true?|Momentum is conserved while kinetic energy can decrease|Both kinetic energies individually remain constant|Velocity of each cart is conserved|The final momentum must vanish|The system conserves momentum even in a perfectly inelastic collision.`);
set('AP_PHYSICS_CM/5.2 AP_PHYSICS_CM/5.5',`
A point .5 m from a fixed axis has angular acceleration 6 rad/s². Its tangential acceleration is|3 m/s²|12 m/s²|6.5 m/s²|0 m/s²|Tangential acceleration equals αr.
A wheel spins at constant angular velocity about a fixed axis. Which statement follows?|Net torque about the axis is zero for constant rotational inertia|Each force on the wheel is zero|Every point has zero acceleration|Angular momentum must be zero|Net torque equals the time rate of change of angular momentum.`);
set('AP_PHYSICS_CM/7.5',`
For sufficiently small oscillations of an ideal simple pendulum, which change doubles the period at fixed g?|Quadruple its length|Double its mass|Double its length|Halve its length|The period is proportional to the square root of length.
Why does the simple harmonic approximation for a pendulum become inaccurate at large angular amplitudes?|sin θ is no longer close to θ in radians|Gravity stops exerting a torque|The pivot becomes the center of mass|The mass of the bob changes|The true restoring torque involves sin θ; proportionality to θ requires small angles.`);
set('AP_PHYSICS_2/9.5',`
Two equal-mass samples absorb the same energy with no phase change. Sample A’s temperature rises half as much as B’s. Its specific heat is|twice B’s|half B’s|four times B’s|equal to B’s|Since c=Q/(mΔT), halving the rise doubles c.
Two uniform slabs have identical material, thickness and temperature difference. If one has twice the conducting area, its steady heat-transfer rate is|twice as high|half as high|four times as high|unchanged|Parallel pathways through the added area give rate proportional to area.`);
set('AP_PHYSICS_2/10.2 AP_PHYSICS_CE/8.2 AP_PHYSICS_CE/10.2',`
A negative rod approaches an isolated neutral metal sphere without contact. What happens to the sphere’s total charge?|It stays zero|It becomes negative|It becomes positive|It oscillates in sign|Free charges redistribute within the sphere, but there is no route for net charge transfer.
Two identical isolated metal spheres carrying +6 nC and −2 nC touch, then separate. What charge is on each far from other objects?|+2 nC|+4 nC|−2 nC|+6 nC|The total +4 nC divides equally between identical spheres by symmetry.`);
set('AP_PHYSICS_2/10.7 AP_PHYSICS_CE/9.3',`
An electron moves from lower to higher electric potential. Its electric potential energy|decreases|increases|must stay fixed|changes independently of charge|ΔU=qΔV; q is negative.
A charge released from rest loses 12 μJ of potential energy and experiences only electrostatic force. Its final kinetic energy is|12 μJ|−12 μJ|6 μJ|zero|The lost potential energy becomes kinetic energy.`);
set('AP_PHYSICS_2/11.3 AP_PHYSICS_CE/11.3',`
A graph of voltage against current is a straight line from (0 A,0 V) to (2 A,10 V). Its resistance is|5 Ω|.2 Ω|20 Ω|8 Ω|The V-versus-I slope is resistance.
At constant temperature a wire’s length and cross-sectional area both triple, with material unchanged. Its resistance|stays unchanged|triples|falls to one third|increases ninefold|The ratio L/A is unchanged in R=ρL/A.`);
set('AP_PHYSICS_2/11.5 AP_PHYSICS_CE/11.5',`
Two resistors of 3 Ω and 6 Ω share both terminals of a 6 V battery. What current goes through the 3 Ω resistor?|2 A|1 A|3 A|2/3 A|Parallel branches have the full 6 V difference, so I=6/3.
Two identical resistors in series are connected to an ideal battery. Bypassing one resistor with an ideal wire makes the total battery current|double|halve|vanish|remain fixed|The equivalent resistance halves while battery voltage stays fixed.`);
set('AP_PHYSICS_2/14.2 AP_PHYSICS_2/14.4',`
A wave changes medium while driven at the same frequency. If its propagation speed halves, its wavelength|halves|doubles|stays fixed|quadruples|Use λ=v/f with f fixed.
A vacuum electromagnetic wave has electric field along y and propagates along x. Its magnetic field lies along which axis?|z|x|y|An arbitrary axis|Electric and magnetic fields are mutually perpendicular and transverse to propagation.`);
set('AP_PHYSICS_2/14.3',`
An ideal transverse wave reflects from a free end. Compared with the incident pulse, its displacement is|upright|inverted|always zero|rotated by exactly a quarter cycle|A free end permits displacement, giving a noninverted reflection.
After passing a vertical polarizer, ideally polarized light encounters a horizontal polarizer. What happens?|Transmission ideally falls to zero|All light passes unchanged|Its frequency doubles|Its wavelength halves|The second transmission axis has zero projection of the incoming polarization.`);
set('AP_PHYSICS_2/14.8',`
For a fixed grating spacing, which visible wavelength has the larger first-order diffraction angle?|The longer wavelength|The shorter wavelength|They have identical angles|The one of greater intensity regardless of wavelength|d sin θ=mλ implies a larger angle for larger λ at fixed order.
The paths from two in-phase slits differ by exactly one wavelength at a point. What interference occurs there?|Constructive|Destructive|None because the paths differ|Complete absorption|One wavelength corresponds to a full cycle, so the waves arrive in phase.`);
set('AP_PHYSICS_2/15.4',`
A blackbody of fixed area triples its absolute temperature. Its total emitted power becomes|81 times as large|3 times as large|9 times as large|1/3 as large|The power scales as T to the fourth power.
Two blackbodies A and B have peak wavelengths 500 nm and 1000 nm. Which is hotter?|A, by a factor of 2|B, by a factor of 2|A, by a factor of 4|They have the same temperature|By Wien’s law peak wavelength is inversely proportional to absolute temperature.`);
set('AP_PHYSICS_2/15.6',`
What quantities must be conserved for the photon–electron system in Compton scattering?|Energy and momentum|Photon wavelength and frequency|Photon speed and electron kinetic energy separately|Electron momentum alone|Energy and momentum transfer between the photon and electron, preserving system totals.
In a scattering event a photon’s frequency falls to .8 times its incident frequency. What fraction of its initial energy did the photon lose?|.2|.8|1.25|.64|Photon energy is proportional to frequency; the decrease is 1−.8.`);
set('AP_STATS/1.2',`
A school records commuting method and travel time for each student. Which variable is quantitative?|Travel time in minutes|Commuting method|Bus route label|Student ID|Differences in measured minutes have meaningful magnitude.
A code records bus, bicycle and car as 1, 2 and 3. Which summary is appropriate?|The proportion using each mode|The average mode as a physical quantity|The standard deviation of transportation itself|The distance between modes 1 and 2|The codes represent categories. Relative frequencies describe their distribution.`);
set('AP_STATS/1.5',`
Which display shows the shape of a distribution of commute times?|Histogram of commute times|Pie chart of student IDs|Time-series plot of alphabetical rank|Map of bus-route names|A histogram groups measured times into numerical intervals.
Which display preserves each individual measurement for a small quantitative data set?|Dotplot with a point per observation|Histogram with broad bins|Pie chart of modes|Two-way table of grade and mode|Dot positions retain the observed values. Repeated values stack at the same coordinate.`);
set('AP_STATS/1.9',`
Two groups have the same median score but the second has a larger IQR. What follows?|Its middle half spans a wider interval|Every student scored higher|Its mean equals its median|It has twice as many students|IQR measures spread between quartiles.
Two histograms of household incomes have different sample sizes. Which choice makes shape comparison easier?|Use common bin boundaries and relative frequencies|Change the units of one horizontal axis only|Use cumulative totals for one group only|Use more bins only for the smaller group|Common intervals and comparable vertical scales show proportional differences.`);
set('AP_STATS/1.11',`
Which design provides a stratified random sample by grade?|Randomly sample within each grade|Survey the first students arriving|Randomly choose one entire grade|Take volunteers from every grade|Random selection within every defined stratum represents all grades.
Which design is a cluster sample?|Randomly select classrooms and survey all students in them|Sample the tallest students in each grade|Take volunteers in every classroom|Ask each selected student to recruit a friend|The clusters are the classrooms. All members of selected clusters are included.`);
set('AP_STATS/3.4',`
A 95% interval for the proportion favoring a plan is (.54,.62). Which claim does it support?|More than half the population favors the plan|Exactly 58% of all people favor it|95% of people favor it|The plan will cause approval to rise|All plausible parameter values in this interval exceed .50.
An interval for the proportion of late buses is (.07,.13). Which hypothesized proportion is consistent with the interval?|.10|.02|.05|.20|.10 lies between the endpoints. The interval gives plausible values under the method’s conditions.`);
set('AP_STATS/3.10',`
Independent samples yield p̂₁=.62 and p̂₂=.49. A difference interval has margin of error .08. What is the interval?|(.05,.21)|(.41,.70)|(.08,.13)|(−.21,−.05)|Center on .62−.49=.13, then add and subtract .08.
Which estimated standard error is appropriate for a two-sample confidence interval for independent proportions?|Use each sample proportion in its own variance term and add variances|Pool both samples under equality|Subtract the two standard errors|Use the larger sample size in both variance terms|An interval estimates a possibly nonzero difference and uses unpooled estimates of the two sampling variances.`);
set('AP_STATS/4.8',`
A confidence interval for mean travel time on route A minus B is (2,7) minutes. What claim does it support?|The population mean time is greater on route A|Every A trip takes longer than every B trip|The population means are equal|Route assignment caused the difference regardless of design|The whole interval is positive and its parameter compares means.
An interval for μ₁−μ₂ is (−2,4). Which interpretation is appropriate?|Differences in either direction are plausible|The population means must be equal|Zero is an impossible difference|Every observed group difference is negative|The limits include negative values, zero and positive values.`);
set('AP_STATS/3.9',`
Independent random samples of eligible voters are drawn in two districts. What is the mean of the sampling distribution of p̂₁−p̂₂?|p₁−p₂|p₁+p₂|0 regardless of the districts|The larger sample proportion|The sample proportions are unbiased for their respective population proportions.
For independent samples, what happens to the standard deviation of p̂₁−p̂₂ if both sample sizes quadruple, holding population proportions fixed?|It halves|It doubles|It falls to one quarter|It stays fixed|Both sampling variances are divided by four, so their sum’s square root halves.`);
set('AP_STATS/3.13',`
Under H₀ that two population proportions are equal, why pool the observed successes to estimate the standard error in a two-proportion z test?|The null specifies one common population proportion|Pooling guarantees a small p-value|The difference of sample proportions is defined to be zero|The two sample sizes must be identical|Both samples estimate the same proportion under the null model.
A two-sided test for equal proportions yields p=.032 at α=.05. Which conclusion is justified if conditions hold?|There is evidence that the population proportions differ|The null has probability .032|Exactly 3.2% of individuals are equal|The test establishes causation|The tail probability under the null is below the chosen significance level.`);
set('AP_STATS/4.6',`
Two independent sample means have sampling standard deviations 1.2 and 1.6. What is the sampling standard deviation of their difference?|2.0|2.8|.4|4.0|Independent variances add. Take the square root of 1.44+2.56.
Independent sample means estimate population means of 15 and 12. What is the center of the distribution of their difference, first minus second?|3|27|1.25|0 for every sample size|The expectation of each sample mean equals its population mean. Subtract the two expectations.`);
set('AP_CALC_BC/6.12',`
How should 1/[(x−1)(x+2)] be decomposed for integration?|A/(x−1)+B/(x+2)|A/(x−1)²+B/(x+2)²|A(x−1)+B(x+2)|A/[(x−1)(x+2)] plus no other terms|Distinct linear factors in a proper fraction each receive a constant numerator.
What coefficient multiplies 1/(x−1) in the decomposition of 3/[(x−1)(x+2)]?|1|−1|3|1/3|Multiply by the common denominator to obtain 3=A(x+2)+B(x−1). Put x=1 to obtain A=1.`);
set('AP_PHYSICS_CE/11.6',`
A closed loop has a 12 V battery and successive resistor drops of 7 V and V. Ignoring internal resistance, V equals|5 V|19 V|12 V|7 V|Around the loop the potential changes sum to zero.
Which change occurs when the chosen direction of traversal for a circuit loop is reversed?|Every signed potential change reverses|Only battery signs reverse|The actual current reverses|The algebraic sum becomes nonzero|The physical circuit is unchanged and the loop equation is multiplied by −1.`);
set('AP_PHYSICS_2/11.7 AP_PHYSICS_CE/11.7',`
Three branches meet. Taking outward currents as positive, two values are −3 A and +5 A. The third is|−2 A|+2 A|−8 A|+8 A|Charge conservation requires the algebraic sum to be zero.
A steady current splits into branches carrying 0.4 A and 0.7 A away from a junction. What current must enter through the only other branch?|1.1 A|0.3 A|0.28 A|0.7 A|At steady state the junction does not accumulate charge. Add the outgoing currents.`);
set('AP_PHYSICS_CE/13.5',`
In a series LR circuit with a DC battery, what happens to current immediately after closing the switch from an initially unenergized state?|It begins at zero and rises gradually|It jumps instantly to V/R|It remains zero indefinitely|It oscillates forever|An inductor opposes changes in current. The current approaches V/R on the time scale L/R.
For a series LR circuit, doubling R while holding L fixed does what to the time constant?|Halves it|Doubles it|Quadruples it|Leaves it fixed|The characteristic time for current adjustment is L/R.`);
set('AP_PHYSICS_CE/13.6',`
An ideal LC circuit starts with a charged capacitor and zero current. When the capacitor first reaches zero charge, where is its initial energy?|In the inductor’s magnetic field|Dissipated in the ideal wire|Entirely in the capacitor’s electric field|In chemical energy of a battery|The total energy oscillates between electric and magnetic forms.
An ideal LC oscillator has inductance multiplied by four at the same capacitance. What happens to its period?|It doubles|It halves|It quadruples|It remains constant|The period is 2π√(LC).`);

export default lessons;
