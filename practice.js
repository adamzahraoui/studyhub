const banks = {
fundamentals: [
['Microeconomics','Explains choices of individual consumers, firms, and specific markets.','Why did the price of an individual concert ticket rise?'],
['Macroeconomics','Explains aggregate economic outcomes for an economy.','A researcher tracks changes in national unemployment.'],
['Consumer','Acquires or uses a good or service in the transaction under study.','A student pays for a bus ride.'],
['Producer','Provides a good or service in the transaction under study.','A developer sells maintenance services to a firm.'],
['Scarcity','Resources are limited relative to the possible uses people want to make of them.','A design team cannot simultaneously fund every prototype with its existing money.'],
['Choice','Allocation of scarce resources by selecting one course of action.','A workshop chooses to use the remaining labor hours for repairs.'],
['Opportunity cost','The value of the best feasible alternative given up.','Studying replaces a paid shift that was the student’s next-best use of that evening.'],
['What to produce','The decision about which goods or services to make.','An engineering firm chooses whether to build pumps or solar inverters.'],
['How to produce','The decision about the resources and method used in production.','A firm compares using more machines with using more labor to make the same pumps.'],
['For whom to produce','The decision about who receives or uses output.','A community considers which households should receive the available deliveries.']
],
markets: [
['Market','Arrangement that connects buyers and sellers for exchange.','An online platform matches sellers of used laptops with customers.'],
['Physical market','Exchange is coordinated at a physical location.','Fishing crews and shoppers meet at a local fish market.'],
['Virtual market','Exchange is coordinated electronically.','With a phone app, a rider orders a taxi without visiting a taxi office.'],
['Buyer','Market participant looking to acquire the good or service.','A household pays a dealer for a car.'],
['Seller','Market participant offering a good or service.','A dealer advertises a car for sale.'],
['Input market','The good or service exchanged is used in another production activity.','A restaurant buys flour to bake bread.'],
['Output market','The traded item is the product of the seller’s production process.','A bakery sells loaves it has produced to households.']
],
'supply-demand': [
['Demand curve','Shows planned purchases at each price while keeping demand shifters fixed.','Plot shoppers’ quantities at three different sardine prices while holding tastes fixed.'],
['Supply curve','Shows quantities sellers are willing and able to supply at each price.','List how many barrels producers offer at each oil price.'],
['Decrease in quantity demanded','A move along demand toward lower quantity as own price rises.','After a price increase, sardine buyers choose one kilogram instead of two.'],
['Increase in quantity supplied','A move along supply toward higher quantity as own price rises.','An oil price increase makes more costly extraction worthwhile.'],
['Rightward demand shift','Buyers want more at every price due to a change other than own price.','A larger number of buyers enter the same market for a good.'],
['Leftward supply shift','Sellers offer less at every price due to changed production conditions.','Corn costs rise and tortilla producers cut planned output at unchanged tortilla prices.'],
['Rightward supply shift','Sellers offer more at every price.','A drop in key input costs makes it economical to produce more at the old output price.'],
['Substitutes','Goods between which buyers can switch, so a rise in one price can raise demand for the other.','After movie tickets become more expensive, demand for home video rentals rises.'],
['Complements','Goods consumed together, so a rise in one price can reduce demand for the other.','If console prices rise enough, demand for compatible games can fall.'],
['Normal good','A good whose demand increases with income, all else equal.','Households with higher incomes buy more of this product at its original price.'],
['Market demand','Sum of individual desired quantities at each common price.','At the same price, two buyers want 2 kg and 3 kg, for a market total of 5 kg.'],
['Inventory response','Sellers who can store output may reduce current supply when they expect higher future prices.','A seller holds part of today’s stock to sell later.']
],
equilibrium: [
['Market equilibrium','The point where quantity demanded equals quantity supplied at the same price.','At $100 the schedule shows 18 million demanded and 18 million supplied.'],
['Equilibrium price','The price coordinate at which planned purchases equal planned sales.','The intersection sits at a vertical coordinate of $5 per gallon.'],
['Equilibrium quantity','The horizontally measured amount that both sides plan to trade at the clearing price.','At the intersection buyers and sellers both plan to trade 4,000 gallons.'],
['Shortage','The positive excess of quantity demanded over quantity supplied.','Buyers want 20 units and sellers offer 16 at the posted price.'],
['Surplus','The positive excess of quantity supplied over quantity demanded.','Sellers offer 20 units and customers want 16 at the posted price.'],
['Upward price pressure','A tendency for prices to rise when buyers compete for insufficient supply.','At the posted price buyers want more apartments than landlords list, with no binding control.'],
['Downward price pressure','A tendency for prices to fall when sellers compete to clear excess stock.','A seller facing unsold inventory cuts prices to attract buyers.'],
['Price and quantity rise','Outcome when demand rises with the usual upward supply curve unchanged.','More buyers enter the market, competing for the same suppliers’ output.'],
['Price falls and quantity rises','Outcome when supply rises with the usual downward demand curve unchanged.','Input costs fall in a market with stable buyer demand.'],
['Price rises and quantity is ambiguous','Outcome when demand increases and supply decreases with standard slopes, as quantity effects oppose.','Buyers want more while a disruption raises production costs.']
],
'price-controls': [
['Price ceiling','A legal maximum price.','A regulation forbids electricity prices greater than a stated amount.'],
['Price floor','A legal minimum price.','A rule bars sellers from charging less than a specified price.'],
['Binding ceiling','A maximum below the unregulated market-clearing price, producing excess demand in the textbook model.','A $4 cap prevents coffee from reaching its $6 equilibrium.'],
['Nonbinding ceiling','A legal maximum that still permits the market-clearing price.','An $8 cap permits coffee trades at the equilibrium price of $6.'],
['Binding floor','A minimum above the market-clearing price, producing excess supply in the textbook model.','The rules require $65 or higher even though P* is $50.'],
['Nonbinding floor','A legal minimum that still permits the market-clearing price.','A $3 minimum permits trades at the $5 equilibrium.'],
['Buyer gains conditional on access','Some buyers who secure the good under a binding ceiling pay less, while others may miss out.','One renter keeps an apartment at reduced rent while another is unable to find a listing.'],
['Seller gains conditional on sales','Some sellers able to transact under a binding floor receive more, while others may sell less or nothing.','One supplier sells at the supported price while another has unsold stock.'],
['Posted-price surplus','The hypothetical imbalance Qs − Qd at a given price above equilibrium.','If coffee actually traded at a posted $8, buyers would want 15 million pounds and sellers would offer 35 million.'],
['Short-side limit','In the simple model actual trades cannot exceed the smaller of the amounts offered and wanted at the controlled price.','At a binding ceiling buyers want 70 and sellers offer 50, so trades are at most 50.']
],
budget: [
['Budget set','All nonnegative bundles satisfying total spending at most equal to income.','A student can buy two sandwiches and two juices with money left over.'],
['Budget line','All nonnegative bundles whose total cost exactly equals income.','With 50 income, four sandwiches at 10 and two juices at 5 exhaust the budget.'],
['Horizontal intercept','Income divided by the unit price of the horizontal-axis good.','Spending all 50 on sandwiches priced at 10 purchases five sandwiches.'],
['Vertical intercept','Income divided by the unit price of the vertical-axis good.','Spending all 50 on juices priced at 5 purchases ten juices.'],
['Budget slope','The negative ratio of the horizontal price to the vertical price.','For sandwiches on x and juice on y, 10 and 5 imply a slope of −2.'],
['Parallel outward shift','An increase in income at fixed prices increases both intercepts and leaves the slope fixed.','A raise expands the affordable set without changing the relative price of tickets and snacks.'],
['Outward pivot about the vertical intercept','Occurs when the horizontal good becomes cheaper with income and the vertical price fixed.','Ticket prices halve, letting the consumer buy twice as many tickets with the same all-ticket budget.'],
['Per-unit tax','Adds an amount to the effective unit price of the taxed good.','A buyer pays an extra 2 for every unit of good x.'],
['Restricted voucher','Pays only for designated goods, which can introduce a kink in the budget boundary.','A $40 benefit can be used for groceries only.'],
['Rationing','Restricts the purchasable quantity even if the consumer has enough money.','A sign permits at most one container per customer.'],
['Per-unit subsidy','Reduces the effective price by the subsidy for each qualifying unit.','A subsidy of 2 lowers the effective unit price from 10 to 8.']
],
'intro-biology': [
['Observation','Systematically describes or measures a phenomenon.','A scientist records when two species visit the same flowers.'],
['Experiment','Changes a condition to test its effect under comparable conditions.','Similar seedlings receive different light exposures while the water is held fixed.'],
['Microscopy','Uses instruments to see structures below naked-eye resolution.','Hooke describes compartments in a thin slice of cork.'],
['Binomial nomenclature','Names species using genus and specific epithet.','The standardized name Homo sapiens identifies humans.'],
['Inheritance','Transmission of genetic material and associated traits across generations.','Mendel records patterns in traits among offspring of pea plants.'],
['Homeostasis','Regulates variables within a functional range.','Evaporation of sweat helps bring elevated body temperature down.'],
['Metabolism','Includes chemical processes that build or break down compounds and transform energy.','Cells break down glucose during cellular respiration.'],
['Response to a stimulus','An organism changes its behavior or activity after detecting a change.','A houseplant bends toward a window.'],
['Evolutionary adaptation','Concerns heritable characteristics that improve fitness in a context across generations.','In a population on dark rocks, inherited dark fur becomes more common over generations.'],
['Population','Individuals of one species in the same area at the same time.','A survey counts only one reed species at one lake this summer.'],
['Community','Populations of different species in one area.','A study lists the reeds, fish and insects in a wetland.'],
['Ecosystem','Living communities and their physical environment considered together.','A study relates wetland plants and animals to water, light and sediment.'],
['Tissue','Group of cooperating cells with related structure and function.','A coordinated layer of muscle cells contracts together.'],
['Biosphere','The collection of Earth’s ecosystems where life exists.','The scope includes the planet’s oceans, terrestrial habitats and other environments occupied by life.']
],
cells: [
['Nucleoid','DNA-rich region of prokaryotic cells that has no nuclear envelope.','In a bacterium, the main chromosome is concentrated in this region.'],
['Nucleus','Membrane-enclosed compartment typically containing a eukaryote’s chromosomes.','A plant cell has most of its genetic material inside this compartment.'],
['Ribosome','The cellular machinery that synthesizes a polypeptide.','An ER-associated particle reads mRNA during the production of a secreted protein.'],
['Bacterial cell wall','Peptidoglycan-rich boundary that supports typical bacteria and helps resist osmotic stress.','This layer keeps a typical bacterium from losing its shape.'],
['Flagellum','A motility structure that can propel a bacterium.','Long rotating appendages help a bacterial cell swim.'],
['Central vacuole','Large plant cell compartment used in storage and maintenance of turgor.','Loss of water from this compartment contributes to wilting.'],
['Phospholipid bilayer','Two layers with water-facing heads and inward-facing hydrophobic tails.','A molecule crossing directly from water into the membrane encounters a hydrophobic core.'],
['Facilitated diffusion','Passive movement down a gradient through an appropriate membrane protein.','Ions flow through an open channel down their electrochemical gradient.'],
['Active transport','Movement coupled to energy that can move a solute against its gradient.','A membrane pump maintains different ion concentrations across the cell boundary.'],
['Osmosis','Net water movement across a selectively permeable membrane.','A membrane passes water but retains sugar. Water redistributes toward the side with more effective dissolved solute.'],
['Rough endoplasmic reticulum','A ribosome-bearing membrane network where many secreted and membrane proteins are made.','The first membranous compartment receiving a newly synthesized secreted protein.'],
['Golgi apparatus','Processes and sorts cargo received from the ER.','A protein enters stacked cisternae before leaving in a vesicle bound for its destination.'],
['Lysosome','Acidic compartment containing enzymes that digest and recycle substances.','An animal cell breaks down worn-out cell components in this compartment.'],
['Mitochondrion','Organelle where oxidative processes on the folded inner membrane help generate ATP.','Cristae increase the area available for processes producing ATP from respiratory energy.'],
['Chloroplast','Plant or algal organelle in which photosynthesis occurs.','Light reactions occur in thylakoids inside this organelle.'],
['Cytoskeleton','Internal network of protein fibers involved in shape, organization and movement.','Vesicles move along internal fibers to reach their destinations.']
],
biomolecules: [
['Monosaccharide','Single sugar unit, such as an aldose or ketose.','Glucose in the open-chain form has one sugar unit and an aldehyde group.'],
['Oligosaccharide','Small chain of linked sugar units, including disaccharides.','Maltose releases two glucose units on hydrolysis.'],
['Polysaccharide','Long chain of many sugar units.','Starch stores carbohydrate in plants using many linked glucose units.'],
['Glycosidic bond','Covalent link connecting a sugar to another group.','This covalent bond links the glucose and galactose in lactose.'],
['Hydrolysis','Bond cleavage that uses water.','A disaccharide is split into two monosaccharides by consuming water.'],
['Triacylglycerol','Glycerol esterified to three fatty acids, commonly serving as concentrated energy storage.','Adipose tissue stores many molecules of this class.'],
['Phospholipid','Amphipathic lipid with a phosphate-containing head that can form a bilayer.','Water-facing heads and inward-facing tails create a cell boundary.'],
['Unsaturated fatty acid','Has at least one carbon–carbon double bond in its hydrocarbon chain.','A cis double bond bends this lipid component and makes packing less tight.'],
['Steroid','Lipid class characterized by a four-fused-ring core.','Cholesterol has this core and is a precursor of steroid hormones.'],
['Peptide bond','Covalent link between an amino and a carboxyl group of adjacent amino acid residues.','Two amino acids join to form a dipeptide.'],
['Primary protein structure','Linear amino acid sequence of a polypeptide.','Replacing one amino acid changes the order of residues in the chain.'],
['Secondary protein structure','Local backbone folding into patterns such as α-helices and β-sheets.','Hydrogen bonds between backbone groups stabilize a helical segment.'],
['Tertiary protein structure','Overall three-dimensional folding of one polypeptide chain.','Interactions among side chains create a binding pocket within a single folded chain.'],
['Quaternary protein structure','Arrangement of multiple folded polypeptide subunits.','Two α and two β chains assemble into a functional adult hemoglobin molecule.'],
['Conjugated protein','Protein with a nonprotein component.','A globin combines with a heme group in an oxygen transport protein.'],
['Nucleotide','Building unit of nucleic acids such as DNA and RNA.','Forty-five of these units in the course mRNA example form fifteen triplets.']
]};
const questions = [];
for (const [chapter, entries] of Object.entries(banks)) {
  entries.forEach(([term, meaning, scenario], index) => {
    const rows = [index, (index+1)%entries.length, (index+3)%entries.length, (index+5)%entries.length].map(i=>entries[i]);
    for (const application of [false,true]){
      const choices=rows.map(([name,definition])=>({label:name,why:definition}));
      const offset=(index + Number(application))%4;
      questions.push({id:chapter+'-'+index+'-'+Number(application), chapter,
        level:application?'Medium':'Easy', prompt:application?scenario+' Which concept best explains this example?':'Which term matches this definition? '+meaning,
        options:[...choices.slice(offset),...choices.slice(0,offset)],answer:(4-offset)%4,example:scenario});
    }
  });
}
function hard(chapter,prompt,choices,example){
  const offset=questions.length%4;
  const options=choices.map(([label,why])=>({label,why}));
  questions.push({id:chapter+'-hard-'+questions.length,chapter,level:'Hard',prompt,options:[...options.slice(offset),...options.slice(0,offset)],answer:(4-offset)%4,example});
}
hard('fundamentals','A designer chooses a prototype valued at 95 over a training session valued at 70 and a seminar valued at 40. What is the opportunity cost?',[
 ['70','Training is the best forgone alternative. Its benefit is 70.'],['110','This adds two rejected options, although only the best one enters the measure.'],['95','This is the value of the chosen prototype.'],['40','The seminar was feasible but is ranked below the training session.']
],'Using a day to prepare a prototype can displace the most valuable other use of that same day.');
hard('markets','A restaurant purchases uncooked fish online and serves it in a meal at its storefront. How do the two markets differ?',[
 ['A virtual input transaction and a physical output transaction','The fish is an input ordered electronically. The meal is output sold at the storefront.'],['Two output transactions of the restaurant','The restaurant buys the fish as an input.'],['Two physical transactions','The fish purchase was coordinated online.'],['An output purchase followed by an input sale','From the restaurant’s perspective these roles are reversed.']
],'A bakery can similarly order flour online and sell bread to a customer at the bakery.');
hard('supply-demand','The cost of producing tortillas rises and the price of tortillas then rises. What happens to buyers’ demand curve if tastes, income and related prices stay fixed?',[
 ['Demand stays fixed and quantity demanded falls','The cost changes supply. At the higher tortilla price, buyers move up and left on demand.'],['Demand shifts left','There is no change to a demand determinant in this scenario.'],['Demand shifts right','A cost increase is a supply determinant, not a reason to buy more at a fixed price.'],['Quantity demanded rises','Along a standard demand curve, own price and quantity demanded move in opposite directions.']
],'When higher flour costs raise bread prices, a buyer can respond by purchasing fewer loaves.');
hard('supply-demand','At P = 8, one buyer wants 4 and another wants 6. At P = 9, they want 3 and 4. How do you plot the second market-demand point?',[
 ['(7, 9)','Add 3 + 4 at the same price and plot quantity horizontally.'],['(9, 7)','This reverses the conventional axes.'],['(10, 9)','Ten units is the market quantity at P = 8.'],['(4, 9)','Four is only one buyer’s demand at the new price.']
],'Horizontal summation combines buyers without combining observations from different prices.');
hard('equilibrium','Qd = 140 − 4P and Qs = 20 + 2P. What is (P*, Q*)?',[
 ['(20, 60)','Equality gives 120 = 6P. Both equations give Q = 60 at P = 20.'],['(60, 20)','This reverses the requested order.'],['(30, 20)','At P = 30, demand is 20 and supply is 80.'],['(20, 100)','At the correct price, 140 − 80 = 60.']
],'The same equation method applies to the wheat and rental examples in the course.');
hard('price-controls','With Qd = 100 − 2P and Qs = 20 + 2P, what happens with a legal maximum price of 25?',[
 ['The ceiling is nonbinding. P = 20 and Q = 60.','Equality gives P* = 20. The maximum leaves that price available.'],['A surplus of 20 occurs.','At an imposed P = 25, supply would exceed demand by 20. A maximum does not force a price of 25.'],['A shortage of 20 occurs.','That is the result at a binding ceiling of 15.'],['The legal maximum works as a price floor.','A maximum restricts high prices while a floor restricts low prices.']
],'A coffee price cap of $8 likewise leaves the $6 equilibrium feasible.');
hard('budget','With R = 90, pₓ = 15, pᵧ = 5 and a per-unit subsidy of 5 on x, what are the new x intercept and slope?',[
 ['9 and −2','The effective x price is 10. Compute 90/10 and −10/5.'],['6 and −3','Those describe the original line before the subsidy.'],['9 and −0.5','This uses the reciprocal of the price ratio for the given axes.'],['18 and −2','Eighteen is the unchanged y intercept.']
],'A subsidized bus ticket lets a fixed travel budget buy more tickets while the price of the other good stays fixed.');
hard('intro-biology','After several hot days a lizard shelters in shade. Across generations, individuals with lighter coloration leave more offspring. Which paired interpretation fits?',[
 ['Behavioral response, then population-level selection','Sheltering is a change within an individual. A consistent difference in reproductive success can change inherited trait frequencies.'],['Two examples of evolution','The lizard’s immediate behavior does not require a change across generations.'],['Growth, then homeostasis','Neither example describes an increase in size, and reproduction over generations is a population process.'],['Reproduction, then osmosis','Sheltering does not make offspring, and the second example concerns trait frequencies.']
],'A plant bending toward light is a response. The course’s dark-rock mice illustrate adaptation over generations.');
hard('cells','A cell exports a newly made protein. Which sequence is consistent with its route?',[
 ['Rough ER → Golgi → secretory vesicle → plasma membrane','The cargo enters rough ER, is processed and sorted in Golgi, and reaches the surface in a vesicle.'],['Golgi → rough ER → nucleus','Secretory proteins are normally synthesized before reaching Golgi and the nucleus is not the destination in this case.'],['Smooth ER → lysosome → chloroplast','Smooth ER lacks attached ribosomes and the listed compartments are not the standard secretion route.'],['Mitochondrion → nucleoid → membrane','A nucleoid is a prokaryotic DNA region, unlike the compartments of this eukaryotic pathway.']
],'A protein released by a secretory cell uses membrane-bound compartments to reach the cell surface.');
hard('biomolecules','A linear peptide segment is translated from 45 coding nucleotides excluding start and stop. How many residues and peptide bonds are in the segment?',[
 ['15 residues and 14 bonds','Divide 45 by the three nucleotides per codon, and subtract one to count links in a single linear chain.'],['15 residues and 15 bonds','A linear chain with 15 units has 14 links between units.'],['45 residues and 44 bonds','This assumes one nucleotide per amino acid instead of one triplet.'],['14 residues and 13 bonds','The prompt already excludes the stop codon from the count.']
],'A tripeptide has three linked residues and two peptide bonds.');
const exercises = [
 ['fundamentals','Engineering student’s trade-off','4:16–17','Adapted course exercise','A student with limited money buys a laptop instead of taking their next-best training course. Identify scarcity, choice and opportunity cost.','Start with what the student has a limited amount of.',['The scarce resource is the available money.','The chosen option is the laptop.','The opportunity cost is the benefit of the forgone professional training.']],
 ['markets','Map two transactions','1:32–38','New practice','A restaurant orders fish on an app and sells meals at its storefront. Identify the good or service, buyer and seller in each transaction.','Start from the restaurant’s role in each case.',['The supplier sells fish and the restaurant buys it in a virtual input market.','The restaurant supplies meals to diners at its storefront in a physical output market.']],
 ['supply-demand','Sardine graph','1:44–59','Adapted course exercise','Draw the three points 1 kg at 30, 2 kg at 15, and 3 kg at 10. Explain what changes when price drops from 30 to 15.','Quantity is on x.',['Plot (1,30), (2,15) and (3,10).','Read the drop from 30 to 15 as a move along the existing curve.','Quantity demanded rises by 1 kg.']],
 ['supply-demand','From corn to tortillas','1:83–89','New practice','Suppose ethanol producers buy more corn and the corn price increases. Trace the effect on tortilla prices and sales under standard slopes.','Corn is an input for tortillas.',['Demand for corn shifts right.','The higher corn price raises tortilla production costs.','Tortilla supply shifts left. With tortilla demand fixed, its price rises and quantity traded falls.']],
 ['equilibrium','1981 wheat market','2:12–14','Adapted course exercise','Qd = 3550 − 266P and Qs = 1800 + 240P. Solve for price and quantity.','Use the exact price when substituting.',['Set 3550 − 266P = 1800 + 240P.','Collect terms to obtain 506P = 1750, so P ≈ 3.4585.','Evaluate Qs at the exact price to obtain about 2630.04 in the quantity units of the schedule.']],
 ['equilibrium','Rental unit conversion','2:15–17','Adapted course exercise','Qd = 100 − 5P and Qs = 50 + 5P. Price is in hundreds of dollars and quantity in tens of thousands of apartments. Find equilibrium.','Solve the equation before converting the units.',['100 − 5P = 50 + 5P implies 10P = 50.','P* = 5 and Q* = 75.','Multiply by the stated units to get $500 and 750,000 apartments.']],
 ['price-controls','Electricity ceiling','3:12–14','Adapted course exercise','Qd = 100 − 2P and Qs = 20 + 2P, measured in thousands. Find equilibrium and the result of a ceiling of 15.','Evaluate both equations at 15 once you establish that it binds.',['Set demand equal to supply. 80 = 4P, so P* = 20 and Q* = 60 thousand.','15 < 20, so the ceiling binds.','Qd = 70 and Qs = 50. The 20-thousand-unit difference is the shortage.']],
 ['price-controls','Coffee at two caps','3:17–21','Adapted course exercise','At $4, Qd = 35 and Qs = 15. At $6 both equal 25. At $8, Qd = 15 and Qs = 35. Compare legal maximums of $4 and $8.','Check what prices the rules allow.',['Equilibrium is $6 and 25 million pounds per month.','The $4 cap binds. Shortage is 35 − 15 = 20 million pounds per month.','The $8 cap allows the equilibrium price of $6. If the posted price were actually $8, the schedule would show surplus of 20 million, but the cap alone does not cause that result.']],
 ['price-controls','Gasoline price comparison','3:22–25','Adapted course exercise','At $3, Qd = 6 and Qs = 2. At $5, Qd = Qs = 4. At $6, Qd = 3 and Qs = 5. Quantities are in thousands of gallons per week. Interpret each price.','Use one price row for each comparison.',['$5 is equilibrium.','$3 gives 6 − 2 = 4 thousand gallons/week in shortage.','$6 gives 5 − 3 = 2 thousand gallons/week in surplus.']],
 ['budget','Tickets and trade-offs','4:40–41','Adapted course exercise','With income 100 DH, tickets on x at 50 DH and other goods on y at 10 DH, find slope, intercepts and whether (1,6) is affordable.','Write the cost of the bundle before dividing the budget.',['The line is 50x + 10y = 100.','Intercepts are (2,0) and (0,10), and slope is −5.','The bundle costs 50 + 60 = 110 DH, so it is outside the budget set.']],
 ['budget','Food voucher and a cap','4:64–78','New practice','With $100 cash, $40 food-only credit, and both prices $1, find the maximum nonfood purchase with 20 food units, then with 60. How would a cap of 50 food units matter?','Only food units beyond 40 use cash.',['At F = 20 the voucher pays for all food, leaving $100 for nonfood goods.','At F = 60 the voucher leaves 20 to be paid in cash, so G max = 80.','With F ≤ 50, the second bundle is infeasible despite meeting the spending limit.']],
 ['intro-biology','From pond to ecosystem','5:48–58','New practice','A pond survey tracks one frog species, water plants and insects, as well as oxygen and temperature. Identify the population, community and ecosystem.','Sort your evidence into one species, multiple species, and nonliving conditions.',['The frogs of one species constitute one population.','The populations of frogs, plants and insects are components of the community.','Include water, oxygen, temperature and other physical conditions to describe the ecosystem.']],
 ['intro-biology','Sweating and cooling','5:34–36,70','Adapted course exercise','Explain how sweating after exercise illustrates homeostasis.','Identify the regulated variable.',['Exercise raises body temperature.','Sweating is an effector response. Vaporizing water takes heat from the body.','The cooling opposes the rise in temperature and helps move it back toward its working range.']],
 ['cells','Identify an unknown cell','6:62–68','Adapted course exercise','A diagram shows a thick outer boundary, a large fluid-filled center and several bodies with stacked membranes. Which cell type is it? Identify the three features.','Look for clues usually present together in photosynthetic cells.',['The thick outer structure corresponds to a cell wall.','The main fluid-filled compartment is the central vacuole.','The stacked membranes in the organelles are consistent with chloroplasts. Together the structures identify a typical photosynthetic plant cell.']],
 ['cells','The route of a protein','6:39–50','New practice','Explain how a cell synthesizes and exports a secreted protein. Predict which step a disruption of Golgi sorting affects.','Start with ribosomes attached to rough ER.',['Rough ER-associated ribosomes synthesize the protein into the secretory pathway.','Transport vesicles carry the protein to Golgi, which modifies and sorts it.','Secretory vesicles deliver cargo to the plasma membrane. Disrupted Golgi sorting can misdirect cargo or prevent normal delivery.']],
 ['biomolecules','Classify three carbohydrates','7:37–40','Adapted course exercise','Classify maltose, starch and galactose. Which has two linked units and what does it yield when fully hydrolyzed?','Use the number of linked sugar units.',['Galactose is a monosaccharide.','Maltose is a disaccharide, so hydrolysis yields two glucose units.','Starch contains many sugar units and is a polysaccharide.']],
 ['biomolecules','Lipid structure and food energy','7:23–33,41–42','New practice','Compare cis-unsaturated and saturated fatty acids, then calculate approximate energy in a sample with 6 g fat, 10 g protein and 8 g digestible carbohydrate.','Look at double bonds and use the 9–4–4 kcal per gram factors.',['Saturated fatty acids have no C=C bonds. A cis C=C can kink an unsaturated chain.','Fat: 6 × 9 = 54 kcal. Protein: 10 × 4 = 40 kcal.','Carbohydrate: 8 × 4 = 32 kcal. Total = 126 kcal.']],
 ['biomolecules','Read a coding segment','7:60–62','Adapted course exercise','For a segment of 45 coding mRNA nucleotides excluding start and stop, determine amino acid residues and peptide bonds in the resulting segment.','Every amino acid codon has three nucleotides.',['45 ÷ 3 = 15 coding triplets.','The segment contributes 15 amino acid residues under the exercise assumptions.','There are 14 neighboring pairs in a linear 15-residue segment, so it has 14 peptide bonds.']]
];
hard('equilibrium','Demand shifts right and supply shifts left. Which outcome is guaranteed with standard slopes and an interior equilibrium?',[
 ['Equilibrium price rises','Each shift independently puts upward pressure on equilibrium price. The quantity effects oppose each other.'],['Equilibrium quantity rises','Demand increases quantity but reduced supply lowers it.'],['Equilibrium quantity falls','This can occur, but depends on which quantity effect is larger.'],['Equilibrium price is unchanged','Both shifts raise equilibrium price, so their price effects reinforce.']
],'A popular product facing a sudden input shortage can cost more even when the direction of sales is uncertain.');
hard('price-controls','A floor of 25 applies to Qd = 100 − 2P and Qs = 20 + 2P. How much do buyers want, and what is the excess supply?',[
 ['50 wanted, 20 in excess supply','The floor exceeds P* = 20. At P = 25, Qd = 50 and Qs = 70.'],['70 wanted, 20 in excess supply','Seventy is the quantity sellers offer.'],['60 wanted, no excess supply','This is the uncontrolled market outcome at P = 20.'],['50 wanted, 70 in excess supply','Seventy is total supply. Subtract the 50 units buyers want.']
],'A minimum price above equilibrium can leave unsold stock even though sellers offer more at that price.');
hard('budget','Income rises by 50% and both prices rise by 50%. Which budget-line property changes?',[
 ['Neither intercept nor slope changes','All terms scale by the same factor. Dividing the new inequality by 1.5 recovers the original.'],['The line shifts outward','Higher nominal income has been offset by proportionally higher prices.'],['The line becomes steeper','The relative price pₓ/pᵧ is unchanged.'],['The line pivots inward at y','Both intercepts use the ratio between income and a price. Both ratios stay constant.']
],'Doubling income and both ticket prices leaves the same affordable combinations.');
hard('intro-biology','Two research teams study the same pond. One surveys fish, plants and insects. The other relates those observations to water temperature and oxygen. How do their scopes differ?',[
 ['Community and ecosystem, respectively','The first examines coexisting populations and the second adds their physical environment.'],['Population and community, respectively','The first covers several species and the second adds nonliving factors.'],['Organism and biosphere, respectively','Both studies are local and include several species.'],['Both focus on one population','A population includes individuals of one species, unlike either survey.']
],'Fish, aquatic plants and insects plus water chemistry form an ecosystem study.');
hard('cells','A model membrane passes water but retains a dissolved sugar. Both sides start with equal pressure, and the right side contains more sugar. What is the initial net movement?',[
 ['Water moves to the right','Water can cross and the higher effective solute concentration on the right favors net osmosis to that side.'],['Sugar moves to the left','The membrane retains sugar, so it cannot diffuse through this model.'],['Water moves to the left','That is the opposite net direction under the stated conditions.'],['No net movement','Equal initial pressure does not remove the difference in effective solute concentrations.']
],'The same principle helps explain why water can leave a cell placed in a solution with more nonpenetrating solute.');
hard('biomolecules','Starch and cellulose can both yield glucose. Why does one serve chiefly as storage in plants and the other as support?',[
 ['Linkage and chain organization can differ even when the monomer is the same','Bond configuration and chain arrangement influence shape and biological properties.'],['One is built from fatty acids','Both examples are glucose-based polysaccharides.'],['Cellulose is a protein','Cellulose is made of sugar units rather than amino acid residues.'],['Starch stores energy because it has peptide bonds','Glucose units in starch are linked by glycosidic bonds.']
],'Plant cells use cellulose for wall structure and store glucose in starch granules.');
