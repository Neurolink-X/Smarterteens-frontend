export const researchLabs=[
  {
    "id": "ai",
    "title": "AI evaluation",
    "hi": "AI मूल्यांकन",
    "question": "How much can overall accuracy hide rare false negatives?",
    "questionHi": "AI की कुल सटीकता क्या दुर्लभ गलत नकारात्मक परिणाम छिपाती है?",
    "inputs": [
      [
        "Positive cases",
        "धनात्मक मामले",
        10,
        100,
        20
      ],
      [
        "True positives",
        "सही धनात्मक",
        0,
        100,
        16
      ],
      [
        "False positives",
        "गलत धनात्मक",
        0,
        100,
        8
      ]
    ],
    "limit": "AI screening is only a simulated example; never use this model for health or safety decisions.",
    "source": "https://www.nist.gov/itl/ai-risk-management-framework"
  },
  {
    "id": "solar",
    "title": "Renewable energy storage",
    "hi": "नवीकरणीय ऊर्जा भंडारण",
    "question": "Can stored energy cover evening demand after conversion losses?",
    "questionHi": "क्या हानि के बाद संग्रहित ऊर्जा शाम की मांग पूरी कर सकती है?",
    "inputs": [
      [
        "Storage capacity (kWh)",
        "क्षमता (kWh)",
        1,
        100,
        20
      ],
      [
        "Efficiency (%)",
        "दक्षता (%)",
        50,
        100,
        85
      ],
      [
        "Demand (kWh)",
        "मांग (kWh)",
        1,
        100,
        18
      ]
    ],
    "limit": "A simplified energy balance, not battery sizing, wiring or investment advice.",
    "source": "https://www.energy.gov/eere/solar/solar-energy-technologies-office"
  },
  {
    "id": "chips",
    "title": "Semiconductor production yield",
    "hi": "सेमीकंडक्टर उत्पादन उपज",
    "question": "How do independent quality stages compound yield?",
    "questionHi": "स्वतंत्र गुणवत्ता चरणों से कुल उपज कैसे बदलती है?",
    "inputs": [
      [
        "Input units",
        "प्रारंभिक इकाइयां",
        100,
        10000,
        1000
      ],
      [
        "Stage A yield (%)",
        "चरण A उपज (%)",
        50,
        100,
        95
      ],
      [
        "Stage B yield (%)",
        "चरण B उपज (%)",
        50,
        100,
        90
      ]
    ],
    "limit": "Expected counts under independent rates; real fabrication yields depend on process and defects.",
    "source": "https://www.nist.gov/chips"
  },
  {
    "id": "network",
    "title": "Cloud capacity",
    "hi": "क्लाउड क्षमता",
    "question": "Will service capacity keep up with simulated demand?",
    "questionHi": "क्या सेवा क्षमता काल्पनिक मांग पूरी करेगी?",
    "inputs": [
      [
        "Requests/s",
        "अनुरोध/सेकंड",
        1,
        1000,
        240
      ],
      [
        "Workers",
        "वर्कर",
        1,
        20,
        4
      ],
      [
        "Capacity per worker/s",
        "प्रति वर्कर क्षमता/सेकंड",
        1,
        200,
        80
      ]
    ],
    "limit": "Ideal steady-state capacity ignores variability, queue delay and shared bottlenecks.",
    "source": "https://sre.google/books/"
  },
  {
    "id": "water",
    "title": "Water resource efficiency",
    "hi": "जल संसाधन दक्षता",
    "question": "How much water could a hypothetical reuse loop reduce freshwater demand?",
    "questionHi": "काल्पनिक पुनः उपयोग से ताजे पानी की मांग कितनी कम होगी?",
    "inputs": [
      [
        "Daily demand (L)",
        "दैनिक मांग (L)",
        100,
        10000,
        1000
      ],
      [
        "Eligible reuse (%)",
        "पुनः उपयोग योग्य (%)",
        0,
        100,
        40
      ],
      [
        "Recovery (%)",
        "पुनर्प्राप्ति (%)",
        0,
        100,
        75
      ]
    ],
    "limit": "Arithmetic model only; water suitability requires testing and qualified regulatory review.",
    "source": "https://www.unwater.org/"
  },
  {
    "id": "robot",
    "title": "Robot quality control",
    "hi": "रोबोट गुणवत्ता नियंत्रण",
    "question": "Does sensor uncertainty require a conservative stop?",
    "questionHi": "क्या सेंसर की अनिश्चितता में सुरक्षित रोक जरूरी है?",
    "inputs": [
      [
        "Measured distance (cm)",
        "मापी दूरी (cm)",
        0,
        100,
        40
      ],
      [
        "Uncertainty (cm)",
        "अनिश्चितता (cm)",
        0,
        30,
        8
      ],
      [
        "Stop margin (cm)",
        "रोक सीमा (cm)",
        1,
        100,
        30
      ]
    ],
    "limit": "Virtual decision only, not a physical robot controller or safety design.",
    "source": "https://www.nist.gov/programs-projects/robotic-systems"
  },
  {
    "id": "biology",
    "title": "Population sampling",
    "hi": "जनसंख्या नमूना",
    "question": "How does sampling size change approximate uncertainty?",
    "questionHi": "नमूना आकार से अनुमान की अनिश्चितता कैसे बदलती है?",
    "inputs": [
      [
        "Sample size",
        "नमूना आकार",
        10,
        1000,
        100
      ],
      [
        "Observed proportion (%)",
        "देखा गया अनुपात (%)",
        1,
        99,
        50
      ]
    ],
    "limit": "Normal approximation for independent random samples; unreliable with small expected counts; not clinical advice.",
    "source": "https://www.itl.nist.gov/div898/handbook/"
  },
  {
    "id": "space",
    "title": "Satellite data budget",
    "hi": "उपग्रह डेटा बजट",
    "question": "How long does it take to transmit a fictional dataset?",
    "questionHi": "काल्पनिक डेटा भेजने में कितना समय लगेगा?",
    "inputs": [
      [
        "Dataset (MB)",
        "डेटा (MB)",
        1,
        1000,
        120
      ],
      [
        "Link speed (Mbps)",
        "गति (Mbps)",
        1,
        100,
        10
      ],
      [
        "Useful throughput (%)",
        "उपयोगी गति (%)",
        10,
        100,
        80
      ]
    ],
    "limit": "Ideal payload transmission time excludes latency, outages and protocol-specific effects.",
    "source": "https://www.nasa.gov/"
  }
];
export function simulateResearch(id,values){const lab=researchLabs.find(x=>x.id===id);if(!lab||!Array.isArray(values)||values.length!==lab.inputs.length||values.some((n,i)=>!Number.isSafeInteger(n)||n<lab.inputs[i][2]||n>lab.inputs[i][3]))throw new RangeError("Invalid experiment inputs");const [a,b,c]=values;switch(id){case "ai":{if(b>a||c>100-a)throw new RangeError("Counts exceed the 100-case sample");return {recall:b/a*100,precision:b+c?b/(b+c)*100:null,accuracy:b+100-a-c};}case "solar":return {usable:a*b/100,unmet:Math.max(0,c-a*b/100)};case "chips":return {expected:a*b*c/10000,yield:b*c/100};case "network":return {capacity:b*c,unserved:Math.max(0,a-b*c)};case "water":return {reused:a*b*c/10000,fresh:a-a*b*c/10000};case "robot":return {minimum:Math.max(0,a-b),decision:a-b<=c?"Stop / रोकें":"Continue (simulation) / जारी रखें"};case "biology":return {margin:Math.min(100,196*Math.sqrt((b/100)*(1-b/100)/a)),valid:a*b/100>=10&&a*(1-b/100)>=10?"Approximation usable":"Sample too small for this approximation"};case "space":return {seconds:8*a/(b*c/100)};default:throw new RangeError("Unknown model");}}
export function evidenceRecord(id,prediction,observations,reflection){if(!researchLabs.some(x=>x.id===id)||typeof prediction!=="string"||typeof reflection!=="string"||prediction.trim().length<8||prediction.length>240||reflection.trim().length<8||reflection.length>240||!Array.isArray(observations)||observations.length!==3||new Set(observations.map(x=>JSON.stringify(x))).size!==3)throw new RangeError("Provide a prediction, three distinct trials and a reflection");const trials=observations.map(inputs=>({inputs:[...inputs],outputs:simulateResearch(id,inputs)}));return {id,prediction:prediction.trim(),trials,reflection:reflection.trim()};}
export function normalizeEvidence(rows){return Array.isArray(rows)?rows.slice(0,8).flatMap(x=>{try{return [evidenceRecord(x.id,x.prediction,x.trials.map(t=>t.inputs),x.reflection)];}catch{return [];}}).filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i):[];}
