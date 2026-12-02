// Additional explanations keyed to the CED topics where students encounter the concept.
export const explanations = {};

function add(keys, text) {
  for (const key of keys.split(" ")) explanations[key] = text;
}

add("AP_CALC_AB/1.2 AP_CALC_BC/1.2 AP_CALC_AB/1.3 AP_CALC_BC/1.3",
  "For f(x)=(x²−1)/(x−1), a table at 0.99 and 1.01 gives 1.99 and 2.01. Canceling x−1 for x ≠ 1 gives the same prediction as both sides of a graph. The limit is 2 even though the original expression has no value at 1. A coarse plotting window may hide that hole.");

add("AP_CALC_AB/2.2 AP_CALC_BC/2.2",
  "For position s(t)=t², the difference quotient at time a is [(a+h)²−a²]/h=2a+h for h ≠ 0. Its limit is 2a. At a=3 the tangent slope is 6. A nearby table of positions estimates this same slope using secants, and a runner’s speedometer would show 6 distance units per time unit at that instant.");

add("AP_CALC_AB/6.2 AP_CALC_BC/6.2",
  "When a function increases across every subinterval, each left-endpoint rectangle lies below the curve and each right-endpoint rectangle above it. For f(x)=x² on [0,2], two width-one rectangles give 1 and 5 respectively, bracketing the exact integral 8/3. Compare signed sums if the function crosses zero.");

add("AP_CALC_AB/6.5 AP_CALC_BC/6.5",
  "For A(x)=∫₀ˣ f(t)dt, the graph of f supplies signed areas for A and slopes through A′(x)=f(x) wherever f is continuous. If f is below the axis and rising, A is decreasing and concave up. A negative-to-positive crossing of f gives A a local minimum even when A at that point is negative.");

add("AP_CALC_AB/6.6 AP_CALC_BC/6.6",
  "An isolated jump or removable hole in a bounded function does not change how signed areas accumulate. If g=1 from 0 to 2 and g=3 from 2 to 5, split the integral at 2 to get 2+9=11. Assigning any finite value to g(2) leaves the integral unchanged.");

add("AP_CALC_AB/4.7 AP_CALC_BC/4.7",
  "Direct substitution must give an indeterminate quotient of type 0/0 or ∞/∞ before using L’Hôpital’s rule, and the rule requires its differentiability and limit conditions. For (eˣ−1)/x at zero the ratio of derivatives tends to 1. Applying the rule to (1+x)/(2+x) at zero would incorrectly replace its value 1/2 by 1.");

add("AP_CALC_BC/7.9",
  "In P′=kP(1−P/K), K is the carrying capacity. With k>0 the slope is positive when 0<P<K and negative when P>K. A positive population starting on either side approaches K. The growth rate is greatest at P=K/2. These conclusions follow from the differential equation before finding any explicit solution.");

add("AP_PRECALC/1.1",
  "A pump fills a tank at a constant rate, pauses, then fills more slowly. Plot elapsed time horizontally and water volume vertically. Draw an increasing line, a horizontal segment and a shallower increasing line. The slopes represent rates and the joined points record the same volume at each changeover.");

add("AP_PRECALC/1.13 AP_PRECALC/1.14",
  "For equal time intervals, inspect first differences, ratios, turning points, and residuals. A steady leak suggests a linear model until the tank empties, followed by a constant zero segment. A transformed parent curve can encode an initial level and a change in scale. Fit candidate linear, quadratic, cubic, or quartic regressions with technology and compare residual patterns. A plausible inverse-square law predicts one quarter of the strength at twice the distance. Restrict predictions to the range where the underlying mechanism makes sense.");

add("AP_PRECALC/4.4 AP_PRECALC/4.5",
  "The equation x²+y²=9 includes two values of y for most x in (−3,3). Solving for y gives two branches, ±√(9−x²). A parametrization x=3cos(t), y=3sin(t), 0≤t≤2π traces both branches once counterclockwise from (3,0). A single branch or a shorter parameter interval describes just part of the circle.");

add("AP_STATS/1.1",
  "In a survey of a district’s 8,000 students, N=8,000 describes the population size. The 120 randomly selected students form a sample of size n=120. The unknown population proportion who walk to school is a parameter. The observed sample proportion is a statistic whose value can change with the sample.");

add("AP_STATS/3.9 AP_STATS/4.6",
  "First distinguish independent random samples from randomly assigned treatments. For two samples drawn without replacement, check n₁≤0.10N₁ and n₂≤0.10N₂ before treating observations within each group as approximately independent. For an experiment, examine the actual treatment assignment. Normal approximation requires a separate check. For proportions, check both expected counts in each group. For means, examine population shapes and sample sizes.");

add("AP_STATS/3.13",
  "An experiment finds a small p-value for H₀: p₁−p₂=0. State which groups and outcome the difference refers to and whether its sign supports the alternative. Random treatment assignment can support a causal comparison. Generalization to a wider population depends on how participants were sampled.");

add("AP_CSA/2.1 AP_CSP/3.9",
  "For a list of ticket prices, first set a total to zero, then visit each price, and add it only when it exceeds the discount threshold. Moving initialization inside the loop discards earlier additions. This example combines sequencing, selection and repetition. A second algorithm can filter qualifying prices first and then sum the filtered list. Test both on empty lists and values at the threshold.");

add("AP_CSA/2.6",
  "The == operator compares references for identity when both operands are objects. A Student class may override equals so that two distinct instances with the same student ID count as equal. The class designer chooses the fields that establish equivalence. A String uses the same sequence of characters as its equivalence criterion.");

add("AP_CSA/3.1 AP_CSP/3.13",
  "Split a display routine into one procedure that computes a subtotal and another that formats a message. A parameter lets a caller reuse the subtotal procedure with different sets of prices. Return the numeric subtotal so callers can calculate taxes or print it. This modular design lets each part be tested on its own.");

add("AP_CSA/4.1 AP_CSA/4.2",
  "Represent daily ridership in a table with one row per stop and columns for route and count. Sketch the grouping and running sum before traversing the rows. Missing weekend records can distort service estimates and unfairly reduce allocations to weekend riders. Collect only the fields the calculation needs, and compare completeness across routes before publishing totals.");

add("AP_CSP/5.6",
  "A store can remember an address to simplify checkout. Access to that saved address creates a privacy risk, especially when a purchase history is linked to it. Once a photo or address has been copied, deleting the original may leave copies elsewhere. Evaluate how data are stored, who can access them and how long they are retained.");

add("AP_CSP/2.1",
  "A microphone measures a continuously varying pressure signal. Sampling records its value at separate times, and quantization selects one of a finite set of levels for each measurement. More samples per second improve time resolution. More bits per sample permit finer levels, at the cost of additional storage.");

add("AP_PHYSICS_1/1.1 AP_PHYSICS_CM/1.1",
  "Choose a positive direction before adding vector components. With east positive, walking 8 m east and then 11 m west gives displacement −3 m and total distance 19 m. An arrow over a symbol denotes a vector; its component can be negative even though its magnitude cannot.");

add("AP_PHYSICS_1/1.2 AP_PHYSICS_CM/1.2",
  "A point-particle model replaces a moving cart with a single position carrying its mass. It is suitable for the cart’s travel time across a room when rotation and deformation have negligible effects. To predict whether the cart tips, its shape and the distribution of its mass become part of the model.");

add("AP_PHYSICS_1/2.3 AP_PHYSICS_CM/2.3",
  "In an ideal massless taut string over an ideal pulley, the tension magnitude can be treated as uniform. A heavy hanging rope has larger tension at its top than at its bottom because the upper section must support the mass below. A separate free-body diagram for a section of rope reveals the difference.");

add("AP_PHYSICS_1/2.6 AP_PHYSICS_CM/2.6",
  "The gravitational field at a point is the force per unit test mass there. Near Earth’s surface g is approximately 9.8 N/kg downward. Gravitational mass measures the strength of coupling to gravity, while inertial mass measures resistance to acceleration. Their observed equivalence accounts for the same free-fall acceleration for different masses when air resistance is negligible.");

add("AP_PHYSICS_1/4.1 AP_PHYSICS_CM/4.1",
  "In a short collision, compare the external impulse with the momentum exchanged internally. On a level low-friction track two carts can exert large forces on one another while the external horizontal impulse stays small. Their total momentum then changes negligibly even when either cart reverses direction.");

add("AP_PHYSICS_1/6.6 AP_PHYSICS_CM/6.6",
  "For a small satellite orbiting a much more massive body, the central body’s motion can be neglected. For escape without further propulsion, set initial kinetic energy plus −GMm/r equal to zero at infinity. This gives the minimum escape speed √(2GM/r), independent of the satellite’s mass.");

add("AP_PHYSICS_CM/2.9",
  "For linear drag in the horizontal direction, m dv/dt=−bv. Separate dv/v=−(b/m)dt and integrate from v₀ to v and from 0 to t to obtain v=v₀ exp(−bt/m). Its slope initially has the greatest magnitude and the time scale m/b has units of seconds.");

add("AP_PHYSICS_CM/3.2 AP_PHYSICS_CM/3.3",
  "A conservative interaction such as gravity admits a potential energy. For approximately spherical bodies outside one another U=−GMm/r when zero is chosen at infinite separation. Changing the zero adds the same constant to initial and final energies. Sliding friction transfers mechanical energy to thermal energy and calls for different bookkeeping.");

add("AP_PHYSICS_2/9.5",
  "Compare equal masses receiving the same heat Q with negligible losses and no phase change. The larger specific heat produces the smaller temperature rise because ΔT=Q/(mc). Specific heat reflects microscopic structure and interactions. Thermal conductivity instead governs how rapidly energy flows along a temperature gradient.");

add("AP_PHYSICS_2/11.5 AP_PHYSICS_CE/11.5",
  "An ideal wire has negligible resistance, an ideal voltmeter has infinite resistance, and an ideal ammeter has zero resistance. A real voltmeter connected in parallel draws some current. A real series ammeter adds a small resistance. Estimate the disturbance by comparing each meter’s resistance with that of the measured branch.");

add("AP_PHYSICS_2/12.1 AP_PHYSICS_CE/12.1",
  "Breaking a bar magnet produces two smaller dipoles, each with a north and south pole. In a ferromagnet such as iron, aligned domains can retain their alignment after the external field is removed. Paramagnetic aluminum aligns weakly and largely loses that alignment on removal. The magnetic response and permeability depend on material, configuration and conditions.");

add("AP_PHYSICS_2/14.3 AP_PHYSICS_2/14.4",
  "Intensity equals power crossing a surface divided by its area. For a freely spreading point source the same power crosses larger spheres, so doubling distance reduces intensity to one quarter. Far from the source a small patch of a wavefront can be modeled as planar. Radio, microwave, infrared, visible, ultraviolet, X-ray and gamma waves follow in order of decreasing wavelength; within visible light red has longer wavelength than violet.");

add("AP_PHYSICS_2/14.6",
  "Two tuning forks at 440 Hz and 444 Hz alternately reinforce and cancel as their phases drift. A listener hears four changes from loud to quiet and back per second. The beat frequency is the absolute difference of the two frequencies.");

add("AP_PHYSICS_2/15.7",
  "A large collection of identical unstable nuclei obeys N(t)=N₀ exp(−λt). Substituting N=N₀/2 gives t½=ln(2)/λ. Decay is random for a single nucleus; the population model predicts that one eighth remain after three half-lives.");

add("AP_PHYSICS_CE/8.1",
  "A small charged sphere may be modeled as a point charge when its size is negligible relative to the separation being studied. In a conductor mobile charge carriers can redistribute in response to a field. In many insulators charges remain localized even though bound charges may polarize.");

add("AP_PRECALC/4.6",
  "Translate the center or vertex to (h,k) before identifying a conic. The parabola (x−h)²=4p(y−k) opens upward for p>0, and exchanging x and y gives a horizontal axis. In (x−h)²/a²+(y−k)²/b²=1, the ellipse reaches h±a horizontally and k±b vertically. Replacing the plus with a minus gives a horizontal hyperbola whose asymptotes are y−k=±(b/a)(x−h). Completing the square helps reveal these features when a conic arrives in expanded form.");

add("AP_PRECALC/4.11",
  "To reverse a transformation, seek a matrix whose product with the original in either order is the identity. For rows (a,b) and (c,d), the determinant is ad−bc. For a nonzero determinant the inverse has rows (d,−b) and (−c,a), divided by that determinant. For example, rows (2,1) and (0,3) give determinant 6. Their column vectors span a parallelogram of area 6, and the inverse brings the transformed parallelogram back to unit area. A zero determinant collapses an area to a line or point, losing information about the input.");

add("AP_CSA/1.1",
  "An algorithm is an ordered sequence of instructions. A recipe that divides a total by a count must obtain both values before computing the quotient. In Java, an IDE can group a text editor, compiler, and run controls. The compiler rejects malformed statements and incompatible types. A successfully compiled program can still fail at run time, for example by accessing an absent array element and raising an exception. A program that finishes but divides count by total has a logic error. Trace it with total=12 and count=3 to tell the three outcomes apart.");

add("AP_CSA/1.4",
  "A variable stores a value of its declared type. An assignment evaluates its right side before replacing the old value. After int seats=7 and seats=seats−2, the stored value is 5. Input may come from text, a button, a camera, or a microphone. For console text, a Scanner can read a token of the required type. Given a Scanner named input, int seats=input.nextInt() expects an integer token. Local variables must be initialized before reading them. A reference can initially hold null instead of pointing to an object.");

add("AP_CSA/1.6",
  "For int n=11, n/=4 stores 2 using integer division, while starting over and using n%=4 stores 3. Compound addition, subtraction and multiplication update the same target using its current value. As separate statements n++ and n-- add or subtract one. Trace each assignment before the next line reads the variable. For example, starting from 5, n++ followed by n*=3 leaves 18.");

add("AP_CSA/2.12",
  "Count executions of a particular statement under the actual loop bounds. A loop over n items with one test per item performs n tests. If a second loop runs from j=0 up to, but excluding, i for each i from 0 through n−1, the total inner iterations are 0+1+⋯+(n−1). At n=4 this gives 6 rather than 16. An early return can make the execution count depend on where a matching element appears.");

add("AP_CSA/3.2",
  "Reliability asks whether a program performs its intended task under stated conditions. Test a route planner on a disconnected street network as well as on connected routes. Design choices can have social, cultural and economic consequences, such as directing traffic onto residential streets. An implementation that incorporates published code must respect the author’s license and attribution conditions. Document assumptions and involve affected users when evaluating unintended outcomes.");

add("AP_CSA/3.9",
  "In an instance method or constructor, this refers to the particular object receiving the call. In a constructor, this.name=name distinguishes the instance field from the parameter. Calling registry.add(this) passes a reference to that same object, so later changes can be observed through another reference to it. A static class method has no implicit receiver and therefore cannot use this. It needs an explicitly supplied object to access that object’s instance state.");

add("AP_CSA/4.6",
  "A File object identifies a file, and a Scanner connected to it reads the contents. For example, Scanner in = new Scanner(new File(\"scores.txt\")) opens a scanner for that path. Import java.io.File and java.util.Scanner and handle or declare the checked exception for opening the file, such as with throws IOException and the java.io.IOException import. Loop on hasNextLine() to preserve complete lines or use hasNextInt() before nextInt() for integer tokens. A token read can leave the line separator behind, so a following nextLine() may return an empty remainder. Split a text line into fields with String.split when its delimiter is known. Close the scanner when finished.");

add("AP_CSP/3.11",
  "Binary search maintains the interval in a sorted list that may still contain the target. In [3,8,12,19,26,37,51], compare 26 with the midpoint 19 and discard all positions at or left of 19. The next midpoint is 37, which narrows the interval to the one entry 26. If no positions remain, the target is absent. Each comparison roughly halves the remaining work. A sequential scan can operate on the original unsorted list but may inspect every entry.");

add("AP_CSP/3.14",
  "A library groups procedures for reuse, whether developed by the same team or obtained from another source. The application programming interface specifies what each routine accepts, returns and does. A map library might require two coordinate pairs and return a distance in kilometers. A caller must know the units, accepted ranges and parameter order to combine it correctly with a travel-time calculation. The internal distance algorithm can be updated independently while that interface remains compatible.");

add("AP_CSP/3.15",
  "AP pseudocode RANDOM(a,b) returns an integer from a through b inclusive, with equal likelihood for each value. RANDOM(2,5) therefore has four outcomes. To simulate an event of probability one quarter, count a success only on 2. In 40 trials the expected count is 10, but actual runs can give different counts. For a simulation reset the success counter once before repeating trials and increment it inside the loop when an outcome qualifies.");

add("AP_CSP/3.18",
  "A decision problem has a yes-or-no answer for each allowed input. Asking whether a finite list contains 7 is decidable because scanning every item always terminates and gives the correct answer. For the general question of whether any given program halts on any given input, no single algorithm always answers correctly and terminates. Some individual instances are easy to settle, such as a program containing only a return statement. Slow but guaranteed termination and correctness still make a decision procedure decidable.");

add("AP_PHYSICS_CE/8.2 AP_PHYSICS_2/10.2",
  "On bringing a negatively charged rod near an isolated neutral conductor, mobile electrons move away from the rod. The near side becomes locally positive and the far side negative, while the conductor’s net charge stays zero. Contact or friction can transfer electrons across a chosen system boundary and change its net charge. Grounding connects the conductor to a much larger reservoir of charge. Track whether the ground connection is removed before or after the inducing rod, since that sequence determines the final charge.");

add("AP_PHYSICS_CE/10.2",
  "Two conducting spheres joined by a wire exchange charge until their electric potentials agree at electrostatic equilibrium. Equal potential need not mean equal charge. For widely separated spheres of different radii, the larger sphere carries the larger charge at a common potential. Ground supplies or accepts electrons while staying at a reference potential. To leave a positive charge on a sphere using a nearby negative rod, connect to ground, disconnect the ground while the rod is present, and then move the rod away.");

add("AP_PHYSICS_CE/13.6",
  "An ideal LC circuit trades capacitor energy Q²/(2C) for inductor energy LI²/2. Starting at charge Q₀ and zero current, the first peak current is Q₀/√(LC). Kirchhoff’s loop rule yields d²Q/dt²=−Q/(LC), the same mathematical form as a spring oscillator. With those initial conditions Q=Q₀cos(ωt), ω=1/√(LC), and I=dQ/dt. Charge and current peaks occur a quarter period apart. Over a full period the energy in either element reaches its maximum twice.");

add("AP_PHYSICS_1/6.5 AP_PHYSICS_CM/6.5",
  "Separate a wheel’s kinetic energy into center-of-mass translation, ½Mv², and rotation about its center, ½Iω². Pure rolling on a stationary surface requires v=Rω. The point in contact is instantaneously at rest, and ideal static friction does not dissipate the wheel’s mechanical energy. When the wheel skids the contact point slides, kinetic friction converts mechanical energy to thermal energy, and v and Rω must be determined independently. Two wheels with equal mass and speed can store different rotational energies if their mass distributions differ.");

add("AP_PHYSICS_2/14.8",
  "For two narrow coherent slits, the path difference at angle θ is d sin θ. Bright fringes occur at integer multiples of λ and dark fringes at half-integer multiples. A screen a large distance L away has small-angle fringe spacing approximately λL/d. If L doubles, the spacing doubles. Slits of finite width also produce a diffraction envelope that modulates the fringe brightness. In a grating many slits sharpen the bright maxima. White light has a common central maximum and colored higher orders, where longer wavelengths spread to larger angles.");

add("AP_PHYSICS_2/15.4",
  "Objects emit electromagnetic radiation as thermal energy is transferred from their matter. An ideal blackbody absorbs all incoming radiation and emits a continuous spectrum set by absolute temperature. As temperature rises the peak moves toward shorter wavelengths according to λpeak T=constant, and the area under the spectrum increases. At a given temperature doubling the emitting area doubles total power. The short-wavelength part of the observed spectrum was a difficulty for classical theory and is described using quantized energy exchanges.");

add("AP_PHYSICS_2/15.6",
  "A photon colliding with a nearly free electron can scatter at an angle while the electron recoils. Use E=hf and p=h/λ for the photon and conserve both energy and vector momentum. In the electron’s initial rest frame the scattered wavelength increases by Δλ=(h/mₑc)(1−cos θ). The increase vanishes for forward scattering and has its greatest value for scattering directly backward. The photon loses energy as the electron gains kinetic energy. The angle dependence supports a particle description of light.");

add("AP_CALC_BC/6.11",
  "For a definite example, ∫₀¹ x eˣ dx = [x eˣ]₀¹−∫₀¹ eˣ dx = e−(e−1)=1. The boundary term and the remaining integral both use the same original limits. For ∫x²eˣ dx choose u=x² and repeat the method on the resulting integral of 2xeˣ. Differentiating the final expression provides a quick check for sign errors.");

add("AP_CALC_BC/6.12",
  "Work with a proper rational expression first. For ∫3/[(x−1)(x+2)]dx, solve 3=A(x+2)+B(x−1) at x=1 and x=−2 to obtain A=1 and B=−1. Integrate the two terms to get ln|x−1|−ln|x+2|+C on an interval that excludes both poles. If the numerator degree is at least the denominator degree, perform polynomial division before using the decomposition.");

add("AP_CALC_BC/6.13",
  "Replace an infinite endpoint with a finite variable before integrating. For ∫₁^∞ x⁻² dx the limit of 1−1/b as b→∞ is 1. By contrast ∫₁^∞ 1/x dx grows like ln b. An interior vertical asymptote requires two separate one-sided integrals. For ∫₋₁¹ 1/x dx their divergences cannot be canceled, even though a symmetric truncation would give zero.");

add("AP_CALC_BC/8.13",
  "Approximate a smooth graph by short line segments. A segment length is √(Δx²+Δy²), leading to the arc-length integral when the mesh is refined. For y=x² from 0 to 1, set up ∫₀¹√(1+4x²)dx and, if permitted, approximate numerically. A parametrized path instead uses the integral of speed √[(dx/dt)²+(dy/dt)²]. Reversing direction adds to distance traveled even if the two endpoints coincide.");
