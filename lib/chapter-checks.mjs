// Supplementary original formative checks, not a complete board syllabus.
export const chapterChecks=[
  {
    "id": "physics-11-rotation",
    "en": "A torque of 12 N·m acts on a rigid body with moment of inertia 3 kg·m². Find angular acceleration.",
    "hi": "12 N·m बलाघूर्ण और 3 kg·m² जड़त्व आघूर्ण पर कोणीय त्वरण?",
    "options": [
      "4 rad/s²",
      "36 rad/s²",
      "0.25 rad/s²"
    ],
    "answer": 0,
    "why": "τ=Iα, so α=12/3=4 rad/s².",
    "whyHi": "τ=Iα, अतः α=12/3=4 rad/s²।"
  },
  {
    "id": "physics-11-gravity",
    "en": "At twice the distance from Earth's centre, how does gravitational acceleration compare with surface g (spherical model)?",
    "hi": "पृथ्वी के केंद्र से दोगुनी दूरी पर गुरुत्वीय त्वरण सतह के g का कितना होगा? (गोलीय मॉडल)",
    "options": [
      "g/2",
      "g/4",
      "2g"
    ],
    "answer": 1,
    "why": "g=GM/r²; doubling r reduces g by four.",
    "whyHi": "g=GM/r²; दूरी दोगुनी होने पर g चौथाई होता है।"
  },
  {
    "id": "physics-11-matter",
    "en": "A force of 200 N is spread over 0.04 m². What is the pressure?",
    "hi": "200 N बल 0.04 m² पर लगा है। दाब कितना है?",
    "options": [
      "8 Pa",
      "50 Pa",
      "5000 Pa"
    ],
    "answer": 2,
    "why": "Pressure = force/area = 200/0.04=5000 Pa.",
    "whyHi": "दाब = बल/क्षेत्रफल = 200/0.04=5000 Pa।"
  },
  {
    "id": "physics-11-thermal",
    "en": "For a fixed amount of ideal gas at constant volume, absolute temperature doubles. What happens to pressure?",
    "hi": "नियत आयतन पर आदर्श गैस का परम ताप दोगुना हो जाए तो दाब?",
    "options": [
      "Doubles / दोगुना",
      "Halves / आधा",
      "Unchanged / अपरिवर्तित"
    ],
    "answer": 0,
    "why": "PV=nRT; at fixed V and n, P is proportional to absolute T.",
    "whyHi": "PV=nRT; नियत V और n पर P परम ताप T के समानुपाती है।"
  },
  {
    "id": "physics-12-electrostatics",
    "en": "Two point charges are separated by three times their initial distance in vacuum. New force?",
    "hi": "निर्वात में दो बिंदु आवेशों की दूरी तीन गुनी हो जाए तो नया बल?",
    "options": [
      "F/3",
      "F/9",
      "9F"
    ],
    "answer": 1,
    "why": "Coulomb force varies inversely with the square of separation.",
    "whyHi": "कूलॉम बल दूरी के वर्ग के व्युत्क्रमानुपाती है।"
  },
  {
    "id": "physics-12-magnetic",
    "en": "A moving charge travels parallel to a uniform magnetic field. Magnetic force magnitude?",
    "hi": "गतिमान आवेश एकसमान चुंबकीय क्षेत्र के समानांतर चलता है। चुंबकीय बल?",
    "options": [
      "qvB",
      "2qvB",
      "0"
    ],
    "answer": 2,
    "why": "F=qvB sin θ, and sin 0=0.",
    "whyHi": "F=qvB sin θ; sin 0=0।"
  },
  {
    "id": "physics-12-induction",
    "en": "Flux through a single loop changes uniformly by 0.6 Wb in 0.2 s. Magnitude of induced emf?",
    "hi": "एक कुंडली में फ्लक्स 0.2 s में 0.6 Wb बदलता है। प्रेरित emf का परिमाण?",
    "options": [
      "3 V",
      "0.12 V",
      "0.33 V"
    ],
    "answer": 0,
    "why": "Faraday law gives |emf|=|ΔΦ/Δt|=3 V.",
    "whyHi": "फैराडे नियम: |emf|=|ΔΦ/Δt|=3 V।"
  },
  {
    "id": "physics-12-emwaves",
    "en": "An electromagnetic wave in vacuum has frequency 100 MHz. Wavelength (c=3×10⁸ m/s)?",
    "hi": "निर्वात में 100 MHz की विद्युतचुंबकीय तरंग की तरंगदैर्ध्य? (c=3×10⁸ m/s)",
    "options": [
      "0.3 m",
      "3 m",
      "30 m"
    ],
    "answer": 1,
    "why": "λ=c/f=3×10⁸/10⁸=3 m.",
    "whyHi": "λ=c/f=3×10⁸/10⁸=3 m।"
  },
  {
    "id": "physics-12-optics",
    "en": "A thin converging lens has focal length 20 cm. An object is at 40 cm. Where is its real image?",
    "hi": "20 cm फोकस दूरी वाले उत्तल पतले लेंस से वस्तु 40 cm दूर है। वास्तविक प्रतिबिंब कहां?",
    "options": [
      "20 cm on opposite side / दूसरी ओर 20 cm",
      "40 cm on object side / वस्तु की ओर 40 cm",
      "40 cm on opposite side / दूसरी ओर 40 cm"
    ],
    "answer": 2,
    "why": "At 2f, the real inverted image forms at 2f on the other side.",
    "whyHi": "2f पर वस्तु का वास्तविक उलटा प्रतिबिंब दूसरी ओर 2f पर बनता है।"
  },
  {
    "id": "physics-12-modern",
    "en": "After three half-lives, what fraction of an initial radioactive sample remains undecayed?",
    "hi": "तीन अर्ध-आयु के बाद प्रारंभिक रेडियोधर्मी नाभिकों का कितना भाग बचता है?",
    "options": [
      "1/8",
      "1/3",
      "3/8"
    ],
    "answer": 0,
    "why": "Each half-life halves the expected remaining amount: (1/2)³.",
    "whyHi": "हर अर्ध-आयु में अपेक्षित मात्रा आधी होती है: (1/2)³।"
  },
  {
    "id": "physics-12-electronics",
    "en": "In a basic silicon p-n junction diode, which connection is forward bias?",
    "hi": "सिलिकॉन p-n डायोड में अग्र अभिनति कौन-सा संयोजन है?",
    "options": [
      "p to negative, n to positive / p ऋणात्मक, n धनात्मक",
      "p to positive, n to negative / p धनात्मक, n ऋणात्मक",
      "Both to same potential / दोनों समान विभव पर"
    ],
    "answer": 1,
    "why": "Forward bias lowers the junction barrier by connecting p to positive.",
    "whyHi": "p को धनात्मक रखने से जंक्शन अवरोध घटता है।"
  },
  {
    "id": "chemistry-11-atomic",
    "en": "Maximum electrons in a shell with principal quantum number n=3?",
    "hi": "मुख्य क्वांटम संख्या n=3 वाले कोश में अधिकतम इलेक्ट्रॉन?",
    "options": [
      "8",
      "9",
      "18"
    ],
    "answer": 2,
    "why": "The shell capacity is 2n²=18.",
    "whyHi": "कोश क्षमता 2n²=18 है।"
  },
  {
    "id": "chemistry-11-periodic",
    "en": "Among Li, Na and K, which generally has the largest atomic radius?",
    "hi": "Li, Na और K में सामान्यतः सबसे बड़ी परमाणु त्रिज्या किसकी है?",
    "options": [
      "K",
      "Li",
      "Na"
    ],
    "answer": 0,
    "why": "Additional occupied shells increase radius down group 1.",
    "whyHi": "समूह 1 में नीचे जाने पर नए कोश से त्रिज्या बढ़ती है।"
  },
  {
    "id": "chemistry-11-thermo",
    "en": "At constant pressure, a reaction releases 40 kJ of heat to surroundings. What is ΔH for the system?",
    "hi": "नियत दाब पर अभिक्रिया परिवेश को 40 kJ ऊष्मा देती है। तंत्र का ΔH?",
    "options": [
      "+40 kJ",
      "−40 kJ",
      "0 kJ"
    ],
    "answer": 1,
    "why": "Exothermic heat leaves the system, so its enthalpy change is negative.",
    "whyHi": "ऊष्माक्षेपी अभिक्रिया में तंत्र ऊष्मा खोता है, ΔH ऋणात्मक है।"
  },
  {
    "id": "chemistry-11-organic",
    "en": "Which molecular formula fits an acyclic alkane with four carbons?",
    "hi": "चार कार्बन वाले खुले शृंखला ऐल्केन का अणुसूत्र?",
    "options": [
      "C₄H₈",
      "C₄H₆",
      "C₄H₁₀"
    ],
    "answer": 2,
    "why": "Acyclic saturated alkanes follow CₙH₂ₙ₊₂.",
    "whyHi": "खुली संतृप्त ऐल्केन शृंखला का सूत्र CₙH₂ₙ₊₂ है।"
  },
  {
    "id": "chemistry-12-solutions",
    "en": "0.5 mol solute in 2 L of solution has what molarity?",
    "hi": "2 L विलयन में 0.5 mol विलेय की मोलरता?",
    "options": [
      "0.25 mol/L",
      "1 mol/L",
      "4 mol/L"
    ],
    "answer": 0,
    "why": "Molarity is moles divided by final solution volume in litres.",
    "whyHi": "मोलरता = मोल/अंतिम विलयन आयतन (लीटर)।"
  },
  {
    "id": "chemistry-12-electrochem",
    "en": "In a galvanic cell, oxidation takes place at which electrode?",
    "hi": "गैल्वैनिक सेल में ऑक्सीकरण किस इलेक्ट्रोड पर होता है?",
    "options": [
      "Cathode / कैथोड",
      "Anode / ऐनोड",
      "Salt bridge / लवण सेतु"
    ],
    "answer": 1,
    "why": "Oxidation is loss of electrons and occurs at the anode.",
    "whyHi": "ऑक्सीकरण में इलेक्ट्रॉन निकलते हैं और यह ऐनोड पर होता है।"
  },
  {
    "id": "chemistry-12-kinetics",
    "en": "A first-order reaction has half-life 10 min. Fraction remaining after 20 min?",
    "hi": "प्रथम कोटि अभिक्रिया की अर्ध-आयु 10 मिनट है। 20 मिनट बाद कितना अंश बचेगा?",
    "options": [
      "1/2",
      "1/10",
      "1/4"
    ],
    "answer": 2,
    "why": "Two constant half-lives leave (1/2)²=1/4.",
    "whyHi": "दो अर्ध-आयु के बाद (1/2)²=1/4 बचता है।"
  },
  {
    "id": "chemistry-12-blocks",
    "en": "Why can many transition metals show multiple oxidation states?",
    "hi": "कई संक्रमण धातुओं में अलग-अलग ऑक्सीकरण अवस्थाएं क्यों होती हैं?",
    "options": [
      "Similar energies of ns and (n−1)d electrons / ns और (n−1)d की निकट ऊर्जा",
      "No valence electrons / संयोजक इलेक्ट्रॉन नहीं",
      "Identical atomic masses / समान परमाणु द्रव्यमान"
    ],
    "answer": 0,
    "why": "Both ns and nearby d electrons may participate in bonding.",
    "whyHi": "ns और निकट ऊर्जा वाले d इलेक्ट्रॉन बंध में भाग ले सकते हैं।"
  },
  {
    "id": "chemistry-12-coordination",
    "en": "In [Co(NH₃)₆]³⁺, what is the coordination number of Co?",
    "hi": "[Co(NH₃)₆]³⁺ में Co की समन्वय संख्या?",
    "options": [
      "3",
      "6",
      "9"
    ],
    "answer": 1,
    "why": "Six monodentate ammonia ligands each donate one donor atom.",
    "whyHi": "छह एकदंती अमोनिया लिगैंड एक-एक दाता परमाणु देते हैं।"
  },
  {
    "id": "chemistry-12-organic12",
    "en": "Which functional group identifies a carboxylic acid?",
    "hi": "कार्बोक्सिलिक अम्ल का क्रियात्मक समूह?",
    "options": [
      "−CHO",
      "−OH",
      "−COOH"
    ],
    "answer": 2,
    "why": "A carboxyl group contains a carbonyl and hydroxyl on the same carbon.",
    "whyHi": "कार्बोक्सिल समूह में एक कार्बन पर कार्बोनिल और हाइड्रॉक्सिल होते हैं।"
  },
  {
    "id": "chemistry-12-biomolecules",
    "en": "Which bond directly joins amino acid residues in a protein chain?",
    "hi": "प्रोटीन शृंखला में अमीनो अम्ल अवशेष किस बंध से जुड़ते हैं?",
    "options": [
      "Peptide / पेप्टाइड",
      "Glycosidic / ग्लाइकोसिडिक",
      "Phosphodiester / फॉस्फोडाइएस्टर"
    ],
    "answer": 0,
    "why": "A peptide bond links the carboxyl and amino groups of adjacent residues.",
    "whyHi": "पेप्टाइड बंध निकटवर्ती अवशेषों के कार्बोक्सिल और अमीनो समूह जोड़ता है।"
  },
  {
    "id": "biology-11-diversity",
    "en": "Which taxonomic rank is narrower than genus?",
    "hi": "वंश (genus) से अधिक संकीर्ण वर्गीकरण श्रेणी?",
    "options": [
      "Family / कुल",
      "Species / जाति",
      "Order / गण"
    ],
    "answer": 1,
    "why": "Species is below genus in the conventional hierarchy.",
    "whyHi": "परंपरागत वर्गीकरण में जाति वंश से नीचे है।"
  },
  {
    "id": "biology-11-structure",
    "en": "Which vascular tissue primarily carries water and minerals from roots?",
    "hi": "जड़ों से पानी और खनिज मुख्यतः कौन-सा संवहनी ऊतक ले जाता है?",
    "options": [
      "Phloem / फ्लोएम",
      "Epidermis / बाह्यत्वचा",
      "Xylem / जाइलम"
    ],
    "answer": 2,
    "why": "Xylem transports water and minerals; phloem transports organic assimilates.",
    "whyHi": "जाइलम पानी-खनिज, फ्लोएम कार्बनिक पोषक पदार्थ ले जाता है।"
  },
  {
    "id": "biology-11-human",
    "en": "What feature increases the surface area for absorption in the small intestine?",
    "hi": "छोटी आंत में अवशोषण का क्षेत्रफल कौन बढ़ाता है?",
    "options": [
      "Villi and microvilli / रसांकुर और सूक्ष्म रसांकुर",
      "Thick enamel / मोटा इनेमल",
      "Alveoli / वायुकोष"
    ],
    "answer": 0,
    "why": "Villi and microvilli provide a larger absorptive surface.",
    "whyHi": "रसांकुर और सूक्ष्म रसांकुर अवशोषण सतह बढ़ाते हैं।"
  },
  {
    "id": "biology-12-reproduction",
    "en": "Which cellular process reduces chromosome number in gamete formation?",
    "hi": "युग्मक निर्माण में गुणसूत्र संख्या किस प्रक्रिया से घटती है?",
    "options": [
      "Mitosis / समसूत्री विभाजन",
      "Meiosis / अर्धसूत्री विभाजन",
      "Translation / अनुवादन"
    ],
    "answer": 1,
    "why": "Meiosis reduces diploid chromosome number to haploid in typical sexual life cycles.",
    "whyHi": "सामान्य लैंगिक जीवन चक्र में अर्धसूत्री विभाजन द्विगुणित से अगुणित करता है।"
  },
  {
    "id": "biology-12-evolution",
    "en": "In a population, a heritable trait improves reproductive success. What may happen over generations?",
    "hi": "जनसंख्या में आनुवंशिक लक्षण प्रजनन सफलता बढ़ाता है। पीढ़ियों में क्या हो सकता है?",
    "options": [
      "All individuals change immediately / सभी तुरंत बदलते हैं",
      "Mutations cease / उत्परिवर्तन बंद होते हैं",
      "Trait frequency may increase / लक्षण की आवृत्ति बढ़ सकती है"
    ],
    "answer": 2,
    "why": "Natural selection changes relative frequencies through differential reproduction.",
    "whyHi": "प्राकृतिक चयन अलग प्रजनन सफलता से लक्षण आवृत्ति बदलता है।"
  },
  {
    "id": "biology-12-health",
    "en": "Why do antibiotics not directly treat viral infections?",
    "hi": "एंटीबायोटिक सीधे वायरल संक्रमण का उपचार क्यों नहीं करते?",
    "options": [
      "Viruses lack typical bacterial drug targets / वायरस में सामान्य बैक्टीरियल लक्ष्य नहीं",
      "Viruses are larger than bacteria / वायरस बड़े हैं",
      "All antibiotics act on human DNA / सभी मानव DNA पर काम करते हैं"
    ],
    "answer": 0,
    "why": "Antibacterial drugs target bacterial structures/processes; clinical decisions require a clinician.",
    "whyHi": "जीवाणुरोधी दवाएं जीवाणु संरचना/प्रक्रिया पर काम करती हैं; उपचार डॉक्टर तय करें।"
  },
  {
    "id": "biology-12-biotech",
    "en": "What is the conceptual purpose of PCR?",
    "hi": "PCR का मूल उद्देश्य?",
    "options": [
      "Measure blood pressure / रक्तचाप मापना",
      "Amplify a selected DNA region / चुने DNA क्षेत्र की प्रतियां बढ़ाना",
      "Translate proteins into DNA / प्रोटीन को DNA बनाना"
    ],
    "answer": 1,
    "why": "PCR amplifies specific DNA sequences; this is conceptual, not a lab protocol.",
    "whyHi": "PCR विशेष DNA अनुक्रम की प्रतियां बढ़ाता है; यह प्रयोग विधि नहीं है।"
  },
  {
    "id": "math-11-sets",
    "en": "If A={1,2,3} and B={2,3,4}, what is |A∩B|?",
    "hi": "A={1,2,3} और B={2,3,4} हो तो |A∩B|?",
    "options": [
      "3",
      "4",
      "2"
    ],
    "answer": 2,
    "why": "Only 2 and 3 are shared; cardinality is 2.",
    "whyHi": "केवल 2 और 3 साझा हैं; संख्या 2 है।"
  },
  {
    "id": "math-11-trig",
    "en": "For acute θ, sin θ=3/5. Find cos θ.",
    "hi": "न्यून कोण θ के लिए sin θ=3/5 है। cos θ?",
    "options": [
      "4/5",
      "3/4",
      "2/5"
    ],
    "answer": 0,
    "why": "sin²θ+cos²θ=1 and cos θ is positive.",
    "whyHi": "sin²θ+cos²θ=1 तथा cos θ धनात्मक है।"
  },
  {
    "id": "math-11-geometry",
    "en": "Slope of the line through (1,2) and (5,10)?",
    "hi": "(1,2) और (5,10) से गुजरने वाली रेखा की ढाल?",
    "options": [
      "4",
      "2",
      "1/2"
    ],
    "answer": 1,
    "why": "Slope=(10−2)/(5−1)=2.",
    "whyHi": "ढाल=(10−2)/(5−1)=2।"
  },
  {
    "id": "math-11-calculus",
    "en": "Find the derivative of x³ at x=2.",
    "hi": "x³ का x=2 पर अवकलज?",
    "options": [
      "8",
      "6",
      "12"
    ],
    "answer": 2,
    "why": "d(x³)/dx=3x², so at 2 it is 12.",
    "whyHi": "d(x³)/dx=3x², x=2 पर 12।"
  },
  {
    "id": "math-12-functions",
    "en": "For f(x)=2x+1 on real numbers, what is f⁻¹(x)?",
    "hi": "वास्तविक संख्याओं पर f(x)=2x+1 का प्रतिलोम f⁻¹(x)?",
    "options": [
      "(x−1)/2",
      "2x−1",
      "1/(2x+1)"
    ],
    "answer": 0,
    "why": "Solve y=2x+1 for x, then exchange variable names.",
    "whyHi": "y=2x+1 से x निकालें, फिर चर बदलें।"
  },
  {
    "id": "math-12-matrices",
    "en": "Find determinant of the 2×2 matrix with rows (3,2) and (1,4).",
    "hi": "(3,2) और (1,4) पंक्तियों वाले 2×2 आव्यूह का सारणिक?",
    "options": [
      "14",
      "10",
      "5"
    ],
    "answer": 1,
    "why": "ad−bc=3×4−2×1=10.",
    "whyHi": "ad−bc=3×4−2×1=10।"
  },
  {
    "id": "math-12-calculus12",
    "en": "Evaluate the definite integral of 2x from 0 to 3.",
    "hi": "0 से 3 तक 2x का निश्चित समाकल?",
    "options": [
      "6",
      "18",
      "9"
    ],
    "answer": 2,
    "why": "An antiderivative is x²; 3²−0²=9.",
    "whyHi": "प्रतिअवकलज x² है; 3²−0²=9।"
  },
  {
    "id": "math-12-vectors",
    "en": "Find the dot product of (2,1,3) and (1,−2,0).",
    "hi": "(2,1,3) और (1,−2,0) का अदिश गुणनफल?",
    "options": [
      "0",
      "4",
      "6"
    ],
    "answer": 0,
    "why": "2×1+1×(−2)+3×0=0; nonzero vectors are perpendicular.",
    "whyHi": "2×1+1×(−2)+3×0=0; अशून्य सदिश लंबवत हैं।"
  },
  {
    "id": "math-12-linear",
    "en": "Maximize 2x+y for x≥0, y≥0, x+y≤4. Maximum value?",
    "hi": "x≥0, y≥0, x+y≤4 पर 2x+y का अधिकतम मान?",
    "options": [
      "4",
      "8",
      "12"
    ],
    "answer": 1,
    "why": "Check vertices (0,0),(4,0),(0,4): values 0,8,4.",
    "whyHi": "शीर्ष (0,0),(4,0),(0,4) पर मान 0,8,4 हैं।"
  }
];
export function assessChapter(id,answer){const q=chapterChecks.find(x=>x.id===id);if(!q||!Number.isInteger(answer)||answer<0||answer>=q.options.length)throw new RangeError("Invalid chapter answer");return {correct:answer===q.answer,why:q.why,whyHi:q.whyHi};}
export function normalizeChapterChecks(value){return [...new Set(Array.isArray(value)?value.filter(id=>chapterChecks.some(q=>q.id===id)):[])];}
