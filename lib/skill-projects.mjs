// Original fictional project exercises; no professional credentials.
export const skillProjects=[
  {
    "id": "ai",
    "title": "Reliable AI assistant",
    "hi": "विश्वसनीय AI सहायक",
    "task": "Create five fictional school rules and 12 questions, four without answers in the rules. Compare keyword search with source-grounded answers.",
    "taskHi": "पांच काल्पनिक विद्यालय नियम और 12 प्रश्न बनाएं, चार का उत्तर नियमों में न हो। कीवर्ड और स्रोत आधारित उत्तर तुलना करें।",
    "evidence": "Record supported answers, abstentions, unsupported claims and response time.",
    "evidenceHi": "समर्थित उत्तर, उत्तर न देना, गलत दावे और समय दर्ज करें।",
    "risk": "Unsupported claims; require citations and human fallback.",
    "riskHi": "बिना प्रमाण दावे; स्रोत और मानव जांच जरूरी।",
    "options": [
      "Guess every answer",
      "Cite evidence or abstain",
      "Use private student records"
    ],
    "optionsHi": [
      "हर उत्तर अनुमान से दें",
      "स्रोत दें या उत्तर न दें",
      "निजी छात्र रिकॉर्ड लें"
    ],
    "answer": 1,
    "why": "Evidence is stronger than confident guesses.",
    "whyHi": "विश्वास से अधिक प्रमाण जरूरी है.",
    "url": "https://www.nist.gov/itl/ai-risk-management-framework"
  },
  {
    "id": "coding",
    "title": "Offline-friendly service app",
    "hi": "कम इंटरनेट वाला सेवा ऐप",
    "task": "Design a local request queue for a village service centre. Simulate five requests including duplicate and disconnected cases.",
    "taskHi": "गांव के सेवा केंद्र की स्थानीय अनुरोध कतार बनाएं। पांच अनुरोधों में डुप्लिकेट और नेटवर्क टूटना जांचें।",
    "evidence": "Request IDs, pending states, reconnection and payload size.",
    "evidenceHi": "अनुरोध ID, लंबित स्थिति, फिर कनेक्शन और डेटा आकार।",
    "risk": "Blind retries duplicate orders; reconcile confirmed results.",
    "riskHi": "बिना जांच retry दोहरे ऑर्डर बनाता है; पुष्टि मिलाएं।",
    "options": [
      "Retry every write blindly",
      "Use unique IDs and reconcile results",
      "Show success before response"
    ],
    "optionsHi": [
      "बिना जांच हर अनुरोध दोहराएं",
      "अलग ID और पुष्टि मिलाएं",
      "उत्तर से पहले सफलता दिखाएं"
    ],
    "answer": 1,
    "why": "Idempotency prevents duplicate effects.",
    "whyHi": "Idempotency दोहरे परिणाम रोकती है।",
    "url": "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps"
  },
  {
    "id": "robotics",
    "title": "Factory sensor quality",
    "hi": "फैक्ट्री सेंसर गुणवत्ता",
    "task": "Use 30 synthetic sensor readings with noise and missed events. Compare raw threshold and debounced counts against labelled truth.",
    "taskHi": "30 काल्पनिक सेंसर रीडिंग में शोर और छूटे इवेंट जोड़ें। दोनों गिनती विधियों की तुलना करें।",
    "evidence": "False counts, misses, latency and test limitations.",
    "evidenceHi": "गलत गिनती, छूटे इवेंट, समय और सीमाएं।",
    "risk": "No live machinery or physical control; simulate only.",
    "riskHi": "वास्तविक मशीन का नियंत्रण न करें; केवल सिमुलेशन।",
    "options": [
      "Accept all noisy pulses",
      "Use a threshold without testing",
      "Test debounce against labelled events"
    ],
    "optionsHi": [
      "हर शोर गिनें",
      "बिना परीक्षण सीमा तय करें",
      "लेबल इवेंट पर debounce जांचें"
    ],
    "answer": 2,
    "why": "Ground truth reveals missed events and false positives.",
    "whyHi": "लेबल से छूटे और गलत इवेंट पता चलते हैं।",
    "url": "https://www.nist.gov/topics/robotics"
  },
  {
    "id": "data",
    "title": "Demand forecast",
    "hi": "मांग का अनुमान",
    "task": "Create 16 fictional sales weeks. Compare four-week average with last-week baseline on the final four unseen weeks.",
    "taskHi": "16 काल्पनिक बिक्री सप्ताह बनाएं। अंतिम चार अनदेखे सप्ताह में चार सप्ताह औसत और पिछले सप्ताह विधि तुलना करें।",
    "evidence": "Mean absolute error, uncertainty and stock-out cost.",
    "evidenceHi": "औसत निरपेक्ष त्रुटि, अनिश्चितता और स्टॉक खत्म होने की लागत।",
    "risk": "Avoid future data leakage; seasonality can invalidate forecasts.",
    "riskHi": "भविष्य डेटा लीकेज रोकें; मौसम से अनुमान बदल सकता है।",
    "options": [
      "Tune with future observations",
      "Compare on unseen weeks",
      "Claim success from one week"
    ],
    "optionsHi": [
      "भविष्य डेटा से ट्यून करें",
      "अनदेखे सप्ताह तुलना करें",
      "एक सप्ताह को सफलता मानें"
    ],
    "answer": 1,
    "why": "Held-out tests reduce biased estimates.",
    "whyHi": "अलग परीक्षण पक्षपात घटाता है।",
    "url": "https://www.itl.nist.gov/div898/handbook/"
  },
  {
    "id": "cyber",
    "title": "Secure institute workflow",
    "hi": "सुरक्षित संस्थान प्रक्रिया",
    "task": "Design a fictional owner, teacher and learner permission matrix; list six allowed or denied access tests.",
    "taskHi": "काल्पनिक मालिक, शिक्षक और छात्र के अधिकार तय करें; छह अनुमति या अस्वीकृति परीक्षण लिखें।",
    "evidence": "Least privilege, denial tests and recovery plan.",
    "evidenceHi": "न्यूनतम अधिकार, अस्वीकृति परीक्षण और पुनर्प्राप्ति योजना।",
    "risk": "Only paper or authorized sandbox; never test real systems without consent.",
    "riskHi": "केवल कागज या अधिकृत सैंडबॉक्स; बिना अनुमति वास्तविक सिस्टम नहीं।",
    "options": [
      "Trust browser role",
      "Grant everyone admin",
      "Enforce server-side permissions"
    ],
    "optionsHi": [
      "ब्राउजर रोल मानें",
      "सभी को एडमिन बनाएं",
      "सर्वर पर अधिकार जांचें"
    ],
    "answer": 2,
    "why": "Authentication alone does not establish authorization.",
    "whyHi": "लॉगिन से अधिकार सिद्ध नहीं होते।",
    "url": "https://owasp.org/www-project-top-ten/"
  },
  {
    "id": "energy",
    "title": "Energy efficiency business case",
    "hi": "ऊर्जा दक्षता अध्ययन",
    "task": "Compare a 2 kW device operating eight versus six hours for 25 days. Use a fictional tariff to estimate savings.",
    "taskHi": "2 kW उपकरण के आठ और छह घंटे, 25 दिन की खपत और काल्पनिक दर तुलना करें।",
    "evidence": "Baseline, 100 kWh monthly difference and operating constraints.",
    "evidenceHi": "आधार, 100 kWh मासिक अंतर और संचालन सीमाएं।",
    "risk": "Avoid live wiring; qualified professionals handle physical changes.",
    "riskHi": "लाइव वायरिंग न करें; वास्तविक बदलाव विशेषज्ञ करें।",
    "options": [
      "Assume all electricity is saved",
      "Calculate 100 kWh and validate baseline",
      "Change wiring yourself"
    ],
    "optionsHi": [
      "पूरी बिजली बचत मानें",
      "100 kWh गणना और आधार जांचें",
      "स्वयं वायरिंग बदलें"
    ],
    "answer": 1,
    "why": "2 kW × 2 hours × 25 days = 100 kWh.",
    "whyHi": "2 kW × 2 घंटे × 25 दिन = 100 kWh।",
    "url": "https://www.beeindia.gov.in/"
  },
  {
    "id": "business",
    "title": "Validate a specialty ingredient",
    "hi": "विशेष सामग्री की मांग जांचें",
    "task": "Prepare a fictional buyer specification, three mock supplier quotes and a contribution model. Define lawful sample checks.",
    "taskHi": "काल्पनिक खरीदार मानक, तीन कोटेशन और योगदान मॉडल बनाएं। वैध नमूना जांच तय करें।",
    "evidence": "Quality criteria, unit margin, demand evidence and stop conditions.",
    "evidenceHi": "गुणवत्ता, इकाई मार्जिन, मांग प्रमाण और रोकने के मानदंड।",
    "risk": "Unverified food approval and unstable batch quality can stop launch.",
    "riskHi": "बिना खाद्य अनुमति या अस्थिर गुणवत्ता लॉन्च रोक सकती है।",
    "options": [
      "Buy bulk before research",
      "Treat likes as paid demand",
      "Validate specifications and repeat demand first"
    ],
    "optionsHi": [
      "शोध से पहले थोक खरीदें",
      "लाइक को मांग मानें",
      "पहले मानक और पुनर्खरीद जांचें"
    ],
    "answer": 2,
    "why": "Buyer evidence reduces premature inventory risk.",
    "whyHi": "खरीदार प्रमाण से स्टॉक जोखिम घटता है।",
    "url": "https://www.trade.gov.in/"
  },
  {
    "id": "design",
    "title": "Reduce packaging damage",
    "hi": "पैकेजिंग नुकसान घटाएं",
    "task": "Sketch two packages; compare fictional damage, material use and cost. Define a professional validation plan.",
    "taskHi": "दो पैकिंग डिजाइन बनाएं; काल्पनिक नुकसान, सामग्री और लागत तुलना करें। विशेषज्ञ जांच योजना बनाएं।",
    "evidence": "Requirements, alternatives, trade-offs and test criteria.",
    "evidenceHi": "मानक, विकल्प, लाभ-हानि और परीक्षण मानदंड।",
    "risk": "Home experiments do not establish certification.",
    "riskHi": "घरेलू प्रयोग प्रमाणन नहीं है।",
    "options": [
      "Choose by appearance only",
      "Compare protection and total cost",
      "Remove all protection"
    ],
    "optionsHi": [
      "केवल सुंदरता चुनें",
      "सुरक्षा और कुल लागत तुलना करें",
      "सारी सुरक्षा हटाएं"
    ],
    "answer": 1,
    "why": "Good engineering balances measurable requirements.",
    "whyHi": "अच्छी इंजीनियरिंग मापने योग्य मानक पूरे करती है।",
    "url": "https://www.nist.gov/topics/manufacturing"
  },
  {
    "id": "communication",
    "title": "Present a technical proposal",
    "hi": "तकनीकी प्रस्ताव प्रस्तुत करें",
    "task": "Prepare a 90-second pitch, one-page proposal and three honest answers about scope, price and limitations.",
    "taskHi": "90 सेकंड पिच, एक पेज प्रस्ताव और कार्यक्षेत्र, कीमत व सीमाओं पर तीन ईमानदार उत्तर बनाएं।",
    "evidence": "Problem, evidence, trade-offs and request for feedback.",
    "evidenceHi": "समस्या, प्रमाण, विकल्प और प्रतिक्रिया अनुरोध।",
    "risk": "Avoid false guarantees and private customer data.",
    "riskHi": "झूठी गारंटी और निजी ग्राहक डेटा से बचें।",
    "options": [
      "Guarantee success without evidence",
      "Explain evidence and limitations",
      "Use jargon to avoid questions"
    ],
    "optionsHi": [
      "बिना प्रमाण गारंटी दें",
      "प्रमाण और सीमाएं बताएं",
      "तकनीकी शब्दों से सवाल टालें"
    ],
    "answer": 1,
    "why": "Specific evidence supports credible commitments.",
    "whyHi": "स्पष्ट प्रमाण से भरोसेमंद वादे बनते हैं।",
    "url": "https://www.ilo.org/"
  },
  {
    "id": "biotech",
    "title": "Batch consistency",
    "hi": "बैच की समान गुणवत्ता",
    "task": "Compare synthetic moisture and colour measurements for three plant ingredient batches. Define controls and a qualified lab plan.",
    "taskHi": "तीन पौध सामग्री बैच की काल्पनिक नमी और रंग तुलना करें। नियंत्रण और विशेषज्ञ लैब योजना बनाएं।",
    "evidence": "Variability, acceptance ranges and limitations.",
    "evidenceHi": "भिन्नता, स्वीकार सीमा और सीमाएं।",
    "risk": "No ingestion, culturing or medical claims; actual samples require experts.",
    "riskHi": "सेवन, कल्चर या चिकित्सा दावे नहीं; वास्तविक नमूने विशेषज्ञ जांचें।",
    "options": [
      "Assume natural means safe",
      "Use synthetic data and independent test plan",
      "Taste unknown samples"
    ],
    "optionsHi": [
      "प्राकृतिक को सुरक्षित मानें",
      "काल्पनिक डेटा और स्वतंत्र जांच योजना",
      "अज्ञात नमूने चखें"
    ],
    "answer": 1,
    "why": "Natural origin does not prove safety or approval.",
    "whyHi": "प्राकृतिक होना सुरक्षा या अनुमति का प्रमाण नहीं।",
    "url": "https://www.fssai.gov.in/"
  }
];
export function assessProject(id,answer,evidence){const p=skillProjects.find(x=>x.id===id);if(!p||!Number.isInteger(answer)||answer<0||answer>=3||!Array.isArray(evidence)||evidence.some(x=>!Number.isInteger(x)||x<0||x>2))throw new RangeError("Invalid assessment");const correct=answer===p.answer;return {correct,complete:correct&&new Set(evidence).size===3,why:p.why,whyHi:p.whyHi};}
export function normalizeProjectProgress(value){return [...new Set(Array.isArray(value)?value.filter(x=>skillProjects.some(p=>p.id===x)):[])];}
