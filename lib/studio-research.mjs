// Research snapshots and original teaching guidance. Cases cite public institutional records; no claims of rankings or guaranteed outcomes.
const evidence={
  "learning": [
    "ASER 2024 rural learning survey",
    "2024",
    "https://asercentre.org/about-aser-2024/",
    "The survey assesses basic reading and arithmetic through individual tasks in rural households. It does not measure all career skills.",
    "Use small diagnostic tasks before advanced training, rather than assuming attendance proves mastery."
  ],
  "upi": [
    "UPI interoperability",
    "2016 launch; PIB May 2026 account",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257087&lang=1&reg=1",
    "NPCI launched UPI in April 2016 under RBI oversight. The interoperable payment system lets participating services exchange payments.",
    "Reliable shared standards can make separate applications useful together; never treat a simulated payment as a real transaction."
  ],
  "dual": [
    "Germany's dual vocational training",
    "BIBB reference, reviewed November 2026",
    "https://www.bibb.de/en/77203.php",
    "Germany combines vocational school instruction with company-based practice and qualified trainers.",
    "Link each skill to a demonstrable workplace task and qualified feedback. This is not an Indian qualification equivalence."
  ],
  "naps": [
    "India apprenticeship programmes",
    "August 2026 PIB account",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294856&lang=1&reg=48",
    "India launched NAPS in 2016 to promote apprenticeships; the DGT also supports dual training for ITI learners.",
    "A learner should verify eligibility, employer, training conditions and assessment rather than assume placement."
  ],
  "ai": [
    "IndiaAI Compute Portal and AIKosha",
    "March 2025 launch",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2108961&lang=1&reg=1",
    "India launched a compute portal and dataset platform as part of IndiaAI Mission.",
    "Access to compute and datasets can support experiments, but neither guarantees a reliable model or a viable product."
  ],
  "nistai": [
    "NIST AI Risk Management Framework",
    "2023 framework",
    "https://www.nist.gov/itl/ai-risk-management-framework",
    "NIST published a voluntary framework for considering AI trustworthiness across design, development, use and evaluation.",
    "Measure errors and define human fallback before trusting a model; the framework is not a certification."
  ],
  "chips": [
    "India semiconductor production milestone",
    "15 July 2026",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2284806&lang=2&reg=48",
    "PIB reported commercial production at Micron ATMP, Kaynes Semicon and CG Power OSAT facilities. Assembly and testing are not the same as advanced wafer fabrication.",
    "Distinguish design, fabrication, packaging and test capabilities. A functioning plant is stronger evidence than an approval alone."
  ],
  "factory": [
    "SAMARTH Udyog Bharat 4.0",
    "20 December 2024 PIB account",
    "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2086532&lang=2&reg=48",
    "India reported four smart-manufacturing transformation hubs for industry 4.0.",
    "Use demonstrations, prototype testing and skills training before investing in factory-wide automation."
  ],
  "twin": [
    "NIST Digital Twin Laboratory",
    "2025",
    "https://www.nist.gov/publications/digital-twin-lab-supporting-research-and-development-and-standards-and-implementations",
    "NIST established a testbed to support digital twin adoption by smaller manufacturers.",
    "Test model-to-observation agreement and interoperability on a small process before claiming plant-level savings."
  ],
  "energy": [
    "Global Energy Review",
    "2026 report on 2025",
    "https://www.iea.org/reports/global-energy-review-2026/key-findings",
    "IEA reported rapid expansion of renewable power and battery storage in 2025.",
    "Capacity growth makes integration, flexibility and maintenance important; capacity is not the same as annual electricity delivered."
  ],
  "solar": [
    "India rooftop solar programme",
    "MNRE scheme reference, November 2026",
    "https://mnre.gov.in/offerings",
    "MNRE lists PM Surya Ghar among its rooftop solar-related programmes.",
    "Analyse actual demand, installation suitability and eligibility before treating a scheme as an economic benefit."
  ],
  "nisar": [
    "NASA–ISRO NISAR mission",
    "30 July 2025 launch",
    "https://science.nasa.gov/mission/nisar/mission-overview/",
    "The joint US–India radar mission launched from Sriharikota to observe changes on Earth.",
    "Complementary measurements and repeated observations can improve analysis, but interpretation and ground validation remain necessary."
  ],
  "dock": [
    "ISRO SpaDeX",
    "16 January 2025 docking",
    "https://www.isro.gov.in/spadex_docking.html",
    "ISRO announced successful docking of two SpaDeX satellites.",
    "A complex milestone depends on integrated subsystems and verification. One demonstration does not prove routine operational capability."
  ],
  "water": [
    "Singapore NEWater",
    "PUB programme reference, November 2026",
    "https://www.pub.gov.sg/Public/WaterLoop/OurWaterStory/NEWater",
    "Singapore reclaims treated wastewater using advanced purification to strengthen supply resilience.",
    "A reuse programme requires treatment quality and operational oversight; a water balance alone does not establish safety."
  ],
  "amrut": [
    "AMRUT 2.0",
    "28 November 2024 PIB account",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2078409",
    "India launched AMRUT 2.0 in 2021 to strengthen urban water security.",
    "Assess local delivery, quality and operating responsibility; national approvals do not prove a particular city has achieved its goal."
  ],
  "corps": [
    "US NSF I-Corps",
    "Programme reference, November 2026",
    "https://www.nsf.gov/funding/initiatives/i-corps/about-i-corps",
    "NSF uses hands-on customer discovery to explore the market potential of research inventions.",
    "Investigate real buyer problems and alternatives before building a business or making claims about demand."
  ],
  "startup": [
    "Startup India recognition",
    "Official portal reference, November 2026",
    "https://www.startupindia.gov.in/content/sih/en/startupgov/startup_recognition_page.html",
    "Eligible ventures can apply for DPIIT recognition under applicable conditions.",
    "Recognition is separate from product validation, funding and profitability; check current criteria directly."
  ]
};
const profiles=[
  [
    "numeracy-applied",
    "Basic arithmetic, a notebook and a calculator or spreadsheet; no paid tool needed.",
    "Unit conversion, percentages, unit cost and spreadsheet formulas.",
    "Week 1: compare quantities and units. Week 2: build a five-item budget. Week 3: compare two discounts and test a changed budget. Week 4: explain the result without a calculator.",
    "Germany connects theory with practical training; numeracy is a transferable foundation, not a single job role.",
    "ASER 2024 documents foundational learning through individual rural household assessments; urban and professional skill levels cannot be inferred from it.",
    "Inventory, billing, estimation and operations support; demonstrate accurate cost comparison before applying.",
    "Weak fractions, different pack sizes, rounding and confusing total price with unit price.",
    "dual",
    "learning"
  ],
  [
    "digital-trust",
    "Basic smartphone skills, fictional forms, paper and an adult guide for real accounts.",
    "HTTPS, authentication, minimum-data forms, verification and recovery.",
    "Draw a legitimate login flow. Add a fake message and identify red flags. Design a recovery path. Test five fictional cases without entering credentials.",
    "Digital services depend on identity, permissions and verification. Compare how an interoperable system differs from a closed service.",
    "UPI is a documented example of interoperable digital infrastructure; access and safe use still depend on users and providers.",
    "Accessible service design, digital support and security-awareness training; never collect identity data in a student project.",
    "Phishing, shared devices, language barriers and unnecessary data collection. Never ask anyone for OTP or PIN.",
    "nistai",
    "upi"
  ],
  [
    "finance-decisions",
    "Arithmetic, fictional income and expenses; spreadsheet optional.",
    "Cash-flow table, expense classification, interest and reserve modelling.",
    "Track one fictional month. Add an irregular expense. Compare two repayment scenarios. Stress-test a reduction in income and reconcile the remaining cash.",
    "Germany's practical training model connects school and workplace; budgeting is useful in both, not proof of financial expertise.",
    "UPI has made digital retail payments widely usable, but cash-flow planning and financial literacy remain separate skills.",
    "Bookkeeping, inventory planning and financial operations practice; no personal investment advice.",
    "Irregular income, fees, borrowing costs and confusing payment success with affordability.",
    "dual",
    "upi"
  ],
  [
    "work-communication",
    "Reading, basic writing, fictional team roles and a shared paper brief.",
    "Structured incident reports, checklists, versioned documents and task handovers.",
    "Write a short issue report. Turn it into a task with owner and deadline. Compare two handovers. Ask a peer to find missing assumptions.",
    "German dual training integrates instruction with supervised practice; communication is demonstrated in real tasks.",
    "NAPS and DGT dual training offer structured Indian apprenticeship routes; verify current requirements and employer feedback.",
    "Customer support, technical documentation, project coordination and quality reporting.",
    "Language differences, unclear ownership and missing evidence; use short sentences and observable facts.",
    "dual",
    "naps"
  ],
  [
    "service-tech",
    "Basic web concepts, browser, paper or a simple local HTML prototype; optional coding.",
    "HTML forms, IndexedDB or local queue, HTTP, idempotency keys and reconciliation.",
    "Sketch form and state transitions. Simulate five requests with network loss. Add duplicate detection and retry. Compare payload and confirmed results.",
    "Interoperability and verification matter at scale; study a shared standard rather than copying a payment provider's internal implementation.",
    "UPI illustrates India's ability to deploy interoperable digital services. A student prototype should not handle real transactions.",
    "Low-bandwidth service tools for local institutions, logistics and retail; test on a low-end device.",
    "Unreliable connectivity, repeated writes, stale state, accessibility and protection of personal records.",
    "corps",
    "upi"
  ],
  [
    "quality-manufacturing",
    "Arithmetic, labelled fictional production data and spreadsheet; no factory equipment.",
    "Tolerance, first-pass yield, defect logs, process maps and measurement systems.",
    "Define a defect and acceptance rule. Tally 100 fictional parts. Compare stages. Propose a change and repeat the same test.",
    "NIST digital-twin research supports measuring and validating factory models before implementation.",
    "SAMARTH hubs support smart-manufacturing demonstrations and training; India also has semiconductor assembly and test production milestones.",
    "Quality assurance, metrology, process monitoring and industrial software; begin with one measurable defect.",
    "Poor measurements, inconsistent criteria, limited data and integration cost; do not hide rejects.",
    "twin",
    "factory"
  ],
  [
    "green-skills",
    "Basic units, fictional appliance ratings, calculator and an energy-use table; no electrical work.",
    "Energy balances, kWh, solar generation, storage losses and demand profiles.",
    "Convert W to kW. Calculate baseline consumption. Compare changes in runtime and equipment. Model savings under different demand conditions.",
    "IEA's 2026 review records rapid renewable and storage expansion during 2025; system integration is a growing skill area.",
    "MNRE lists rooftop solar programmes; real installations depend on site, tariff and qualified electrical assessment.",
    "Energy analysis, maintenance support, resource monitoring and efficiency software.",
    "Ignoring power peaks, weather, service quality and installation constraints; do not open live equipment.",
    "energy",
    "solar"
  ],
  [
    "career-evidence",
    "A list of interests, basic literacy, time for practice and feedback from a trusted adult or educator.",
    "Competency matrix, portfolio, task rubric and skills-to-role mapping.",
    "Choose two roles. Read entry requirements. Select four weekly artifacts. Compare feedback and revise the plan.",
    "Germany's dual training combines vocational school and company learning with structured qualifications.",
    "India has NAPS and DGT training pathways; check the official programme, eligibility and provider before enrolling.",
    "Apprenticeships, entry-level support and progression toward specialized training; no job is guaranteed.",
    "Low-quality courses, hidden fees, weak employer evidence and unrealistic timelines.",
    "dual",
    "naps"
  ],
  [
    "reliable-ai",
    "Basic probability and data tables; a small fictional labelled dataset; optional Python locally.",
    "Language models, retrieval, grounding, evaluation, recall, precision and human fallback.",
    "Start with 20 labelled cases. Build a keyword baseline. Compare retrieval-assisted answers and abstentions. Analyse false negatives before expanding.",
    "NIST AI RMF treats risk management as part of the AI lifecycle; compare evaluation methods rather than model hype.",
    "IndiaAI introduced shared compute and dataset initiatives. These expand access but do not remove the need for Indian-language evaluation or reliable data.",
    "Document search, local-language assistance and industry-specific quality evaluation; test a narrow problem first.",
    "Hallucinations, biased data, privacy, compute cost and weak evaluation. No model should act on consequential decisions without review.",
    "nistai",
    "ai"
  ],
  [
    "chip-ecosystem",
    "Digital logic, basic statistics and a paper block diagram; no cleanroom access needed.",
    "IC design, wafer fabrication, packaging, assembly, testing, yield and quality traceability.",
    "Draw a chip's lifecycle. Learn gates and logic in a simulator. Calculate two-stage yield. Compare test coverage and defect costs.",
    "The chip industry separates specialist design, fabrication, packaging and equipment suppliers; no single production stage represents the entire supply chain.",
    "PIB reported commercial production at three Indian assembly/testing facilities in July 2026. Advanced fabrication and equipment supply need separate evidence.",
    "Verification, embedded systems, test software, packaging quality and equipment support; do not start by planning a fab.",
    "High capital, qualification, defect control, materials and talent. Approved capacity is not delivered volume.",
    "twin",
    "chips"
  ],
  [
    "energy-transition",
    "Power and energy units, hourly fictional demand data and spreadsheet; no live wiring.",
    "Solar PV, inverters, storage, grid flexibility, demand shifting and losses.",
    "Model 24 hours of demand. Add variable solar supply. Compare storage and demand shifting. Test cloudy-day assumptions and unmet load.",
    "IEA documents global renewable and battery additions; the key challenge is matching supply and demand reliably.",
    "MNRE's rooftop programmes support local deployment; IEA also discusses India's growing grid-flexibility needs.",
    "Energy monitoring, battery diagnostics, forecasting and efficient-building services; prove savings on a limited dataset.",
    "Intermittency, grid connection, battery degradation, tariff assumptions and capex.",
    "energy",
    "solar"
  ],
  [
    "space-earth",
    "Map reading, pixels, simple statistics and a fictional grid; public data optional.",
    "Remote sensing, radar, GIS, spatial resolution and change detection.",
    "Classify a 10×10 fictional map. Compare another date. Calculate changed area. Add uncertainty and a ground-validation plan.",
    "NASA and ISRO jointly developed NISAR for repeat radar observations of Earth's surfaces.",
    "NISAR launched from India in July 2025 with contributions from both agencies; this is a demonstrated collaboration, not a claim that every downstream application is mature.",
    "Agricultural mapping, disaster analysis, infrastructure monitoring and geospatial software using authorized public data.",
    "Resolution, classification error, cloud effects for optical imagery, missing ground observations and licensing.",
    "nisar",
    "nisar"
  ],
  [
    "space-docking",
    "Basic geometry, probability, systems diagrams and simulated observations.",
    "Rendezvous sensing, position estimation, feedback control, power and communication; concepts only.",
    "Draw interfaces. Write measurable subsystem requirements. Model two independent reliability assumptions. Explain how a failure changes readiness.",
    "Space operations require integrated systems validation. A docking demonstration is a specific milestone, not routine servicing.",
    "ISRO announced its SpaDeX docking success in January 2025; further operations and missions require their own validation.",
    "Systems engineering, mission simulation, telemetry analysis and verification software; begin with a paper model.",
    "Complex failure modes, communication delays, sensor uncertainty and qualification. No actual vehicle control instructions.",
    "nisar",
    "dock"
  ],
  [
    "urban-resilience",
    "Basic maps, demand tables, accessible design and resource units.",
    "Demand forecasting, GIS, water balance, treatment monitoring and transport service design.",
    "Draw a fictional city block. Measure service gaps. Compare resource-sharing layouts. Include maintenance and access constraints.",
    "Singapore's NEWater programme illustrates a managed reuse loop with purification and quality oversight.",
    "AMRUT 2.0 targets urban water security; implementation varies by city and project.",
    "Water-loss analysis, maintenance scheduling, inclusive service apps and resource forecasting.",
    "Quality standards, financing, local governance, uneven access and long-term maintenance.",
    "water",
    "amrut"
  ],
  [
    "digital-twins",
    "Basic spreadsheets, sample data and model error; optional Python or browser simulation.",
    "Sensor data, process models, digital twin synchronization, validation and interoperability.",
    "Build a simple throughput model. Compare held-out observations. Introduce a simulated sensor fault. Recalculate error and document when the model is unreliable.",
    "NIST's Digital Twin Laboratory supports research and standards for manufacturing adoption.",
    "SAMARTH hubs promote industrial demonstrations; deployment readiness depends on local processes and data quality.",
    "Machine condition monitoring, virtual commissioning support and quality analytics; test one process before scaling.",
    "Unreliable sensors, inconsistent data, model drift, cybersecurity and integration cost.",
    "twin",
    "factory"
  ],
  [
    "future-scenarios",
    "Reading primary sources, basic charts and awareness of uncertainty.",
    "Technology readiness, scenario matrices, leading indicators and evidence comparison.",
    "Pick one emerging technology. Record two dated observations. Construct four scenarios with two drivers. Specify what would invalidate each.",
    "NSF I-Corps encourages customer discovery to reduce technology-to-market uncertainty.",
    "IndiaAI and Startup India are examples of research and commercialization support, not guarantees of successful businesses.",
    "Technology intelligence, research translation and planning; compare evidence rather than predicting certain winners.",
    "Hype, stale sources, selection bias and unsupported timelines. Distinguish demonstration, pilot and commercial deployment.",
    "corps",
    "startup"
  ],
  [
    "ai-evidence",
    "Fictional school rules, 12 test cases, a browser or notebook and basic evaluation.",
    "Keyword search, retrieval, citations, abstention, accuracy and failure analysis.",
    "Define expected answers first. Create a retrieval baseline. Evaluate eight answerable and four unsupported questions. Report unsupported-claim rate.",
    "NIST AI RMF offers a risk-management approach relevant to trustworthy assistants.",
    "IndiaAI provides shared compute and dataset initiatives for eligible users; this student task needs neither paid compute nor actual student data.",
    "Knowledge-base support, quality assurance and local-language search; demonstrate source accuracy before a pilot.",
    "Uncited claims, prompt injection from source documents, confidential data and poor evaluation.",
    "nistai",
    "ai"
  ],
  [
    "offline-system",
    "Paper wireframes, basic HTML or pseudocode and five fictional requests.",
    "Local queue, stable IDs, HTTP status, validation, retry and server acknowledgement.",
    "Design states. Test a disconnect and retry. Reconcile duplicate IDs. Measure steps and payload for a slow-network scenario.",
    "Shared digital standards enable interoperability; reliable acknowledgement matters more than interface animation.",
    "UPI is an Indian example of interoperable services. This project is a fictional nonpayment service, not a UPI integration.",
    "Offline-first education tools, delivery coordination and local-service workflows.",
    "Network interruptions, duplicate records, confusing pending states and private-data storage.",
    "corps",
    "upi"
  ],
  [
    "school-energy",
    "Fictional device ratings, timetable, calculator and optional spreadsheet.",
    "Energy accounting, baseline, sensitivity analysis and cost assumptions.",
    "Record fictional device usage. Calculate daily and monthly kWh. Compare two alternatives. Re-run with longer usage and equal-service caveats.",
    "IEA's energy review shows why electricity and storage planning are relevant skills.",
    "MNRE lists residential rooftop solar programmes; schools need their own suitability and procurement checks.",
    "Energy-monitoring dashboards, facility efficiency and school sustainability projects.",
    "Unit errors, unequal lighting, tariff complexity and unsafe equipment access.",
    "energy",
    "solar"
  ],
  [
    "clean-water",
    "Paper system map, fictional demand and supply table; no water treatment experiment.",
    "Water balance, allocation, reliability, recovery and service monitoring.",
    "Set demand. Model shortage and distribution. Compare two plans under equal access. Specify a qualified safety check before any real use.",
    "Singapore NEWater uses regulated purification and managed quality processes.",
    "AMRUT 2.0 is an Indian urban water-security initiative; local project outcomes require verification.",
    "Water logistics, tank maintenance coordination, loss detection and usage forecasting.",
    "Contamination, unverified quality, maintenance cost, shortages and unequal service.",
    "water",
    "amrut"
  ],
  [
    "process-quality",
    "A fictional defect dataset, consistent tolerance and calculator.",
    "Process mapping, first-pass yield, defect classification and root-cause hypotheses.",
    "Tally baseline 200 parts. Identify largest defect class. Propose a simulated change and compare identical criteria. Document sample uncertainty.",
    "NIST's digital-twin testbed supports validating industrial models; use measured baseline before improvements.",
    "SAMARTH supports smart-manufacturing demonstrations. India’s assembly/test ecosystem creates relevant skill pathways, not guaranteed jobs.",
    "Quality software, test automation, process analysis and production traceability.",
    "Measurement error, rework confusion, biased sampling and changes to acceptance rules.",
    "twin",
    "factory"
  ],
  [
    "data-story",
    "Fictional table, arithmetic, spreadsheet or paper chart.",
    "Sampling, percentages, denominators, visual encoding and uncertainty.",
    "Define a population. Create two fictional sampling frames. Calculate proportions. Draw charts with identical units and disclose bias.",
    "NSF I-Corps uses direct stakeholder evidence to assess market potential, demonstrating why sample selection matters.",
    "ASER uses sample-based rural household observations; its scope cannot be generalized to all India or employers.",
    "Data cleaning, reporting, operations analytics and evidence-based presentations.",
    "Convenience samples, misleading axes, omitted denominators and personal-data collection.",
    "corps",
    "learning"
  ],
  [
    "space-map",
    "Fictional 100-cell map, legend and basic percentages; optional public GIS tools.",
    "Grid classification, remote sensing, area estimation and change detection.",
    "Assign cell classes. Compare two dates. Calculate change by category. Flag uncertain cells and state resolution.",
    "NASA–ISRO NISAR studies changes on Earth's surface with radar observations.",
    "The joint mission launched from Sriharikota in 2025; practical geospatial services must independently validate output.",
    "Land-use analysis, flood mapping support, resource monitoring and geospatial education.",
    "No ground truth, scale confusion, mislabeled pixels and unsupported causal conclusions.",
    "nisar",
    "nisar"
  ],
  [
    "venture-evidence",
    "Basic budgeting, fictional customer profiles, problem statement and time to research.",
    "Customer discovery, unit contribution, break-even, competitor comparison and pilot criteria.",
    "Describe one recurring problem. Compare existing alternatives. Calculate a hypothetical break-even. Set a small evidence test and stop condition.",
    "US NSF I-Corps supports researchers in testing commercial potential through customer discovery.",
    "Startup India recognition is available to eligible ventures; it is not proof of market demand or profit.",
    "Product research, local service innovation and small B2B software experiments.",
    "Unproven demand, working capital, compliance, customer acquisition and confusing revenue with profit.",
    "corps",
    "startup"
  ]
];
export const researchProfiles=Object.fromEntries(profiles.map(([id,requirements,technology,start,world,india,opportunity,blockers,worldCase,indiaCase])=>[id,{requirements,technology,start,world,india,opportunity,blockers,cases:[...new Set([worldCase,indiaCase])].map(key=>{const [title,date,url,fact,lesson]=evidence[key];return {title,date,url,fact,lesson};})}]));
export function researchProfile(id){return typeof id==="string"&&Object.hasOwn(researchProfiles,id)?researchProfiles[id]:null;}
