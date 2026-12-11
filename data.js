/* =========================================================
   ESCAPE THE CHAIN · a RISK: High Tech escape room
   All companies and people in the rooms are FICTIONAL.
   The introduction and ending describe REAL cases (sources below).
   Edit story text, clues, numbers and answers here.
   ========================================================= */

const GAME = {
  title: 'Escape the Chain',
  subtitle: 'A RISK: High Tech escape room',
  minutes: 30,
  hintsPerRoom: 3,
  player: 'Lumen Watch investigator',
  brand: 'Northstar Mobile',
  phone: 'Aurora X',
  finalCode: '2016'
};

/* ---------- Introduction: the real-life scenario ---------- */
const INTRO = {
  realTitle: 'Based on real events',
  realFacts: [
    { big:'27.6 million', text:'people were in forced labour on any given day in 2021, according to the ILO, Walk Free and IOM. About 3.3 million of them were children.',
      source:'ILO, Walk Free & IOM, Global Estimates of Modern Slavery (2022)', url:'https://www.ilo.org/resource/news/annual-profits-forced-labour-amount-us-236-billion-ilo-report-finds' },
    { big:'7 years old', text:'Amnesty International and Afrewatch found children as young as seven working in artisanal cobalt mines in the Democratic Republic of the Congo. Cobalt goes into the lithium-ion batteries in phones and electric cars.',
      source:'Amnesty International, “This is what we die for” (January 2016)', url:'https://www.amnesty.org/en/latest/news/2016/01/Child-labour-behind-smart-phone-and-electric-car-batteries/' },
    { big:'16 companies', text:'Amnesty contacted 16 multinationals listed as customers of the battery makers in that supply chain. None said it had traced where its cobalt came from before Amnesty got in touch.',
      source:'Amnesty International UK press release (2016)', url:'https://www.amnesty.org.uk/press-releases/exposed-child-labour-behind-smart-phone-and-electric-car-batteries' }
  ],
  mission: `A container of ${'Aurora X'} phones from ${'Northstar Mobile'} has been detained at customs under a forced-labor import ban. Northstar says its supply chain is clean. You are a team of Lumen Watch investigators. Your team has 30 minutes to trace the shipment back through five sealed rooms, one for each stage of the chain, and bring evidence to the customs hearing.`,
  how: [
    'Before each level, read a short briefing: where you are, what\u2019s at stake and the question you need to answer. The timer pauses while you read.',
    'Each level is one stage of the supply chain. Walk your investigator around the 3D site.',
    'Each player has their own keys (shown on the setup screen), and everyone can move at once. You can also select a player\u2019s name, then click the floor to walk there.',
    'Step onto your own glowing clue pads to collect clues. Each clue belongs to one player, so everyone has to move.',
    'Step onto the simulation console to open the Monte Carlo lab and the map. Run the simulation and solve the lock.',
    'When the lock opens, everyone must stand on the exit pad to reach the next level.',
    'Stuck? Ask ORACLE for a hint. You get 3 per level.'
  ]
};

/* ---------- The five rooms (traced backwards, from phone to mine) ---------- */
const ROOMS = [
 { id:'dock', n:1, stage:'Shipping', title:'The Container Dock', site:'Tidewater Logistics · Port terminal 7', color:'#eaf4ff', scene:'dock',
   npc:{ name:'Ines Marlow', role:'Terminal supervisor, Tidewater Logistics (fictional)',
         line:'Container TWLU-4471 came straight from the assembly plant. Forty-one days at sea, nothing unusual. My paperwork is in order.' },
   brief:'Customs says the container’s journey doesn’t add up. If it stopped somewhere on the way, it may have been relabelled to hide where it really came from. Find out which route it took.',
   hotspots:[
     { at:[ -3.9, 1.7, 1.1 ], label:'Shipping manifest', title:'Manifest · TWLU-4471', doc:'Declared route: assembly plant → destination port.\nCargo: 4,800 Aurora X phones.\nDeparture to arrival: 41 days.\nStamp: “Direct shipment.”' },
     { at:[ 2.6, 2.6, 0.0 ], label:'Route log', title:'Tidewater route options', doc:'Three ways this container could have travelled:\n• Suez route: usually about 28 days. About 4% of voyages hit a canal blockage that adds 6–14 days.\n• Cape of Good Hope: usually about 36 days, give or take 2.\n• Free Trade Zone transshipment: stops at a low-tariff hub where goods can be unloaded, repackaged and relabelled. Usually about 41 days, give or take 1.5.' },
     { at:[ -3.1, 1.25, -2.2 ], label:'Container seal', title:'Seal inspection', doc:'The seal number on the container doesn’t match the number on the manifest. Someone opened and resealed it on the way.' }
   ],
   lab:{ kind:'routes', observed:41, intro:'Simulate thousands of voyages on each route. Which route most often takes 40–42 days?' },
   lock:{ kind:'choice', prompt:'Which route did container TWLU-4471 most likely take?', options:[['suez','Suez route'],['cape','Cape of Good Hope'],['ftz','Free Trade Zone transshipment']], answer:'ftz',
          wrong:'Check the lab: which route lands between 40 and 42 days most often?' },
   hints:['Open the route log. It gives the typical journey time for each route.','Run the lab, then look at where each colour sits relative to the orange 41-day line.','Only one route centres on 41 days: the one that stops at a hub where labels can change.'],
   evidence:{ title:'The container was relabelled', text:'A 41-day journey fits a stop at a Free Trade Zone hub, not a direct voyage. The broken seal suggests the cargo’s origin was disguised there.', digit:'2' },
   real:{ title:'Transshipment to hide origin', text:'In August 2023 the US Commerce Department found that certain Chinese solar producers were shipping products through Cambodia, Malaysia, Thailand or Vietnam for minor processing to avoid paying anti-dumping and countervailing duties. Routing goods through a third country is a real way origin gets blurred.',
          source:'US Department of Commerce (2023)', url:'https://www.commerce.gov/node/5472' } },

 { id:'assembly', n:2, stage:'Assembly', title:'The Assembly Plant', site:'Brightline Assembly · Battery line B', color:'#ff9f40', scene:'assembly',
   npc:{ name:'Oren Vale', role:'Plant manager, Brightline Assembly (fictional)',
         line:'Our battery cells come from three approved suppliers. Only 10% come from supplier KX, and KX is fully certified.' },
   brief:'Supplier KX buys its cobalt from a refinery linked to Kestrel Mining Group. If KX supplies far more than 10% of the cells, Brightline’s claim is false. Estimate KX’s real share.',
   hotspots:[
     { at:[ -2.1, 1.2, 1.3 ], label:'Inspection log', title:'Random inspection · line B', doc:'Inspectors pulled 60 battery packs at random from the Aurora X line.\nPacks with supplier code KX: 21 of 60.\nOther suppliers: 39 of 60.' },
     { at:[ 3.0, 1.8, -2.0 ], label:'Supplier contract', title:'Supplier allocation (official)', doc:'Supplier A: 55%\nSupplier B: 35%\nSupplier KX: 10%\nSigned: O. Vale' },
     { at:[ 2.5, 1.2, 1.1 ], label:'Pallet tag', title:'Pallet tag', doc:'Cells: KX-Li-7781\nCobalt source declared by KX: “Halvard Refining, certified industrial feed only.”' }
   ],
   lab:{ kind:'share', observed:21, n:60, intro:'Pick a possible share for supplier KX, then simulate thousands of random inspections of 60 packs. Which share makes finding 21 KX packs typical rather than a fluke?' },
   lock:{ kind:'number', prompt:'Estimate supplier KX’s real share of battery cells (%)', unit:'%', min:28, max:42, wrong:'Try shares in the lab until 21 sits near the middle of the simulated results.' },
   hints:['Read the inspection log: 21 of 60 packs were KX.','In the lab, try 10% first. How often does a random sample show 21 or more? Almost never.','21 out of 60 is 35%. Any estimate between about 28% and 42% fits the evidence.'],
   evidence:{ title:'KX supplies about 35%, not 10%', text:'If KX really supplied 10%, finding 21 KX packs in 60 would almost never happen. The evidence points to about a third of Aurora X batteries running through supplier KX.', digit:'0' },
   real:{ title:'Battery makers and brands that hadn’t traced their cobalt', text:'Amnesty’s 2016 investigation followed cobalt to three battery component manufacturers in China and South Korea, then contacted 16 multinationals listed as their customers. None said it had been in touch with the processor or traced where its cobalt came from beforehand. Since June 2022, the US Uyghur Forced Labor Prevention Act presumes goods linked to Xinjiang are made with forced labor unless importers prove otherwise, which puts the burden of tracing on companies.',
          source:'Amnesty International UK (2016)', url:'https://www.amnesty.org.uk/press-releases/exposed-child-labour-behind-smart-phone-and-electric-car-batteries' } },

 { id:'refinery', n:3, stage:'Refining', title:'The Refinery', site:'Halvard Refining · Cobalt hydroxide plant', color:'#5bc0eb', scene:'refinery',
   npc:{ name:'Dr. Sana Ruiz', role:'Chief metallurgist, Halvard Refining (fictional)',
         line:'Every tonne we process comes from certified industrial mines. Our books balance.' },
   brief:'Halvard says it only uses certified feed. But if it produced more cobalt than its certified feed could possibly yield, the extra must have come from somewhere undeclared. Find the smallest hidden input that explains the output.',
   hotspots:[
     { at:[ -3.0, 1.4, -2.15 ], label:'Purchase ledger', title:'Purchase ledger · Q3', doc:'Certified industrial feed bought: 1,200 tonnes (cobalt content).\nOther purchases: none recorded.' },
     { at:[ 2.0, 1.6, 0.8 ], label:'Output report', title:'Output report · Q3', doc:'Cobalt shipped to supplier KX and others: 1,650 tonnes.' },
     { at:[ -1.5, 3.5, -1.0 ], label:'Process sheet', title:'Recovery rate', doc:'Our process recovers between 70% and 90% of the cobalt in the feed, depending on the batch. Average: 80%.' }
   ],
   lab:{ kind:'mass', observed:1650, certified:1200, intro:'Add a possible amount of undeclared feed, then simulate thousands of quarters with random recovery rates (70–90%). How much hidden feed makes an output of 1,650 tonnes at least 50% likely?' },
   lock:{ kind:'number', prompt:'Smallest amount of undeclared feed that explains the output (tonnes)', unit:'t', min:820, max:1150, wrong:'Use the lab: find the smallest amount where the chance of reaching 1,650 tonnes is about 50% or more.' },
   hints:['Certified feed alone: even at the best 90% recovery, 1,200 t gives only 1,080 t of cobalt.','In the lab, raise the undeclared feed until the chance of reaching 1,650 t is about 50%.','At the average 80% recovery you need about 2,060 t of feed in total, so roughly 850–900 t is undeclared.'],
   evidence:{ title:'About 870 tonnes of undeclared feed', text:'Certified feed couldn’t possibly produce 1,650 tonnes. Roughly 870 tonnes of cobalt entered the refinery off the books, from sources Halvard didn’t declare.', digit:'1' },
   real:{ title:'Traders, a processor and a giant', text:'Amnesty documented how traders bought cobalt from areas where child labor was rife and sold it to Congo Dongfang Mining (CDM), a wholly owned subsidiary of Zhejiang Huayou Cobalt. Huayou and CDM processed the cobalt before selling it to battery component manufacturers. Once ore is mixed at a processing plant, its origin becomes very hard to see.',
          source:'Amnesty International (2016)', url:'https://www.amnesty.org/en/latest/news/2016/01/Child-labour-behind-smart-phone-and-electric-car-batteries/' } },

 { id:'mine', n:4, stage:'Mines', title:'The Mine', site:'Kestrel Mining Group · Concession K-12', color:'#b07a4a', scene:'mine',
   npc:{ name:'Dorian Kask', role:'Site director, Kestrel Mining Group (fictional)',
         line:'This is an industrial concession. There are no informal pits here. Whatever your drones saw were old test holes.' },
   brief:'Two drone surveys photographed hand-dug pits on Kestrel’s concession. Neither survey could see every pit. Use the overlap between them to estimate how many pits really exist, including the ones nobody photographed.',
   hotspots:[
     { at:[ -3.8, 2.4, -1.8 ], label:'Drone survey 1', title:'Drone survey 1 · Monday', doc:'Hand-dug pits photographed: 40.' },
     { at:[ 3.8, 2.4, 1.5 ], label:'Drone survey 2', title:'Drone survey 2 · Thursday', doc:'Hand-dug pits photographed: 35.\nPits matched to Monday’s photos: 14.' },
     { at:[ 3.0, 1.2, -3.2 ], label:'Field notes', title:'Lumen Watch field notes', doc:'Workers at the pits include children. Local traders buy the ore by the sack and sell it to a depot that supplies Halvard Refining.\nWorkers describe 12-hour days.' }
   ],
   lab:{ kind:'recapture', s1:40, s2:35, observed:14, intro:'Guess how many pits there really are, then simulate the two surveys thousands of times. Which total makes an overlap of 14 typical? This is capture–recapture, a real method for counting hidden populations.' },
   lock:{ kind:'number', prompt:'Estimate the total number of hand-dug pits on the concession', unit:'pits', min:85, max:125, wrong:'Try totals in the lab until the simulated overlap centres on 14.' },
   hints:['Survey 1 found 40 pits, survey 2 found 35, and 14 appeared in both.','If the total were small, the surveys would overlap a lot. If it were huge, they’d rarely overlap. Find the total where 14 is typical.','A quick formula: 40 × 35 ÷ 14 = 100. Anything from about 85 to 125 fits.'],
   evidence:{ title:'About 100 hidden pits', text:'The surveys only photographed about half of them. Around 100 hand-dug pits operate on a concession its owner says has none, and workers there include children.', digit:'6' },
   real:{ title:'Children in the cobalt pits, and counting the hidden', text:'Amnesty and Afrewatch interviewed 87 current and former cobalt miners, 17 of them children, at five mine sites in southern DRC in 2015. Children told researchers they worked up to 12 hours a day for one to two dollars. UNICEF estimated about 40,000 children worked in mines across southern DRC in 2014. The method you used is real too: in 2014 the UK Home Office used Multiple Systems Estimation, based on the overlap between lists, to estimate 10,000–13,000 potential victims of modern slavery in the UK. Other statisticians have since questioned how reliable that method is for this purpose.',
          source:'Amnesty International (2016); UK Home Office (2014)', url:'https://www.gov.uk/government/publications/modern-slavery-an-application-of-multiple-systems-estimation' } },

 { id:'hearing', n:5, stage:'Customs', title:'The Customs Hearing', site:'Port customs authority · Hearing room 2', color:'#ff7a59', scene:'hearing',
   npc:{ name:'Officer Amara Reyes', role:'Customs hearing officer (fictional)',
         line:'Northstar Mobile wants its phones released today. Show me the chain of evidence, in order from the ground up, and give me your case code.' },
   brief:'Put your evidence in supply-chain order, from where the cobalt was dug to where the phones were shipped. Then enter the four-digit case code from your evidence cards and make your recommendation.',
   hotspots:[
     { at:[ -1.3, 1.2, 0.0 ], label:'Northstar statement', title:'Statement · Lena Ford, VP Supply, Northstar Mobile (fictional)', doc:'“Northstar has a strict supplier code of conduct. Our suppliers certify their materials are responsibly sourced. We had no knowledge of any problem.”' },
     { at:[ 3.1, 1.0, 1.15 ], label:'Detained container', title:'Container TWLU-4471', doc:'4,800 Aurora X phones. Status: detained pending hearing.' },
     { at:[ 0.0, 2.4, -2.5 ], label:'Import law', title:'Forced-labor import rule', doc:'Goods made wholly or partly with forced labor may be detained. The importer must show its supply chain is clean.' }
   ],
   lab:{ kind:'confidence', intro:'Combine the uncertainty from every level: KX\u2019s share of batteries, the undeclared share of refinery feed, and how much of it came from the hand-dug pits. What share of Aurora X phones likely contain cobalt from those pits?' },
   lock:{ kind:'final', prompt:'Order your evidence, enter the case code, and recommend a decision.' },
   hints:['The chain runs from the ground up: Mine → Refinery → Assembly → Shipping.','Each evidence card shows one digit. Read the digits in the order you found them: room 1, then 2, 3 and 4.','The code is 2016, the year the real cobalt report was published.'],
   evidence:null,
   real:null }
];

/* ---------- Ending: the real-life case ---------- */
const ENDING = {
  title:'What really happened',
  lead:'The companies and people you met were fictional. The problems weren’t. Every room was built on a real case.',
  close:'In January 2016, Amnesty International and Afrewatch published “This is what we die for”. It traced cobalt from mines where children as young as seven worked, through traders and a processor, to battery makers supplying global brands. Your case code, 2016, is the year it came out.',
  questions:[
    'At which stage was the forced labor hardest to see, and why?',
    'Who in the chain could have stopped it most cheaply? Who had the most power to?',
    'Northstar said it “had no knowledge”. Is not knowing an excuse when the evidence was findable?',
    'Your Monte Carlo estimates were ranges, not single numbers. How certain does evidence need to be before goods are detained?',
    'What did the escape room leave out about the real people in these cases?'
  ]
};

/* ---------- 3D layouts: walkable bounds and pads for each level ----------
   Coordinates are metres on the floor (x across, z towards the camera). */
const LAYOUT = {
  dock:     { bounds:[-8.6,8.6,0.5,6.6], spawn:[0,3.4], clues:[[5.6,2.9],[3.6,1.2],[-2.6,2.2]], sim:[0,5.4], exit:[-7.2,5.6] },
  assembly: { bounds:[-8.4,8.4,-5.4,5.4], spawn:[-1,1.8], clues:[[-5.2,3.4],[6,-2.7],[3.6,3.6]], sim:[0,4.2], exit:[7.4,4.6] },
  refinery: { bounds:[-8.4,8.4,-6.4,6.4], spawn:[1.5,5], clues:[[-6,-2.2],[3.6,4.6],[-3.2,-0.2]], sim:[0.6,2.6], exit:[7.3,5.4] },
  mine:     { ring:[5.0,9.4], spawn:[-7,1.2], clues:[[-6.6,-3.2],[6.6,2.6],[4.6,-6.4]], sim:[-5.2,5.8], exit:[0,8.4] },
  hearing:  { bounds:[-7.6,7.6,-5.2,5.6], spawn:[0,4.6], clues:[[-5.4,2.6],[4.8,5.0],[0,-4.4]], sim:[-6,-3.4], exit:[0,3.0] }
};
const PLAYER_STYLE = [
  { color:'#ffd84d', keys:'W A S D', up:'KeyW', left:'KeyA', down:'KeyS', right:'KeyD', hat:'#ffd84d' },
  { color:'#5bc0eb', keys:'\u2191 \u2190 \u2193 \u2192', up:'ArrowUp', left:'ArrowLeft', down:'ArrowDown', right:'ArrowRight', hat:'#eaf4ff' },
  { color:'#3ddc97', keys:'I J K L', up:'KeyI', left:'KeyJ', down:'KeyK', right:'KeyL', hat:'#3ddc97' },
  { color:'#e86ab0', keys:'T F G H', up:'KeyT', left:'KeyF', down:'KeyG', right:'KeyH', hat:'#e86ab0' }
];

/* ---------- Level briefings: shown before each level ----------
   They set the scene and the question WITHOUT giving the answer. */
const SYNOPSIS = {
  dock: {
    setting: 'Port terminal 7, run by Tidewater Logistics. Cranes, stacked containers and one detained box painted orange.',
    story: 'Container TWLU-4471 is full of Aurora X phones. Its paperwork says it sailed straight from the assembly plant in 41 days. Customs isn’t convinced.',
    question: 'Which route did the container really take, and could it have stopped somewhere its labels were changed?',
    method: 'Voyage simulator: run thousands of journeys on each possible route and see which journey times are normal.',
    map: 'World route map: where every simulated ship would be on day 41.',
    watch: 'Seals, timestamps and anything that says “direct”.' },
  assembly: {
    setting: 'Brightline Assembly, battery line B. A conveyor of battery packs, two robot arms and a locked supplier office.',
    story: 'Brightline’s manager says supplier KX makes only a small share of the batteries, and that KX is fully certified. KX buys its cobalt from a refinery linked to a mining company under suspicion.',
    question: 'What share of the batteries really comes from supplier KX?',
    method: 'Sampling simulator: test different possible shares against a random inspection of battery packs.',
    map: 'Supplier flow map: how much each supplier really sends, and which shares fit the evidence.',
    watch: 'The difference between what a contract says and what inspectors actually found.' },
  refinery: {
    setting: 'Halvard Refining, a cobalt hydroxide plant. Distillation towers, storage tanks and two ore piles, one of them unlabelled.',
    story: 'Halvard says every tonne it processes comes from certified industrial mines and that its books balance.',
    question: 'Could the certified ore alone have produced everything Halvard shipped? If not, how much came from somewhere else?',
    method: 'Mass-balance simulator: run thousands of production quarters with realistic, random recovery rates.',
    map: 'Flow (Sankey) map: ore going in, cobalt coming out, and the gap between them.',
    watch: 'What goes in, what comes out, and what the process can realistically recover.' },
  mine: {
    setting: 'Kestrel Mining Group, concession K-12. A huge open pit, and smaller holes scattered around its rim.',
    story: 'Kestrel’s site director says this is an industrial concession with no informal digging. Two drone surveys photographed hand-dug pits anyway, but neither saw all of them.',
    question: 'How many hand-dug pits are really on the concession, including the ones no one photographed?',
    method: 'Capture–recapture simulator: a real method used to count hidden populations from overlapping surveys.',
    map: 'Concession map: pits each survey saw, pits both saw, and the ones still unseen.',
    watch: 'How much the two surveys overlap.',
    note: 'Content note: this level refers to child labor.' },
  hearing: {
    setting: 'The port’s customs hearing room. An evidence board, a long table and the detained container.',
    story: 'Northstar Mobile wants its phones released today and says it had no knowledge of any problem. The hearing officer wants your evidence, in order, from the ground up.',
    question: 'How much of the shipment is likely affected, and should it be detained or released?',
    method: 'Combined-uncertainty simulator: bring together what you estimated in every level.',
    map: 'Chain map: the whole route from mine to customs.',
    watch: 'Your four evidence cards and the digit on each one.' }
};
