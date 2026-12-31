/**
 * SINGLE SOURCE OF TRUTH — The Dental Arc
 * ---------------------------------------------------------------------------
 * All editable clinic details, regulatory switches, treatments, FAQs,
 * articles, image sources, and demo dashboard records live in this ONE file.
 *
 * REGULATORY COMPLIANCE (India — verified 31 December 2026):
 * - Dental Council of India (DCI) — Revised Dentists (Code of Ethics)
 *   Regulations, 2014 (Chapter VI, Clauses 8.1, 8.2, 8.3)
 * - National Dental Commission (NDC) — Ethics & Dental Registration Board (EDRB)
 *   advisories on social media & digital conduct
 * - MoHFW Telemedicine Practice Guidelines, 2020
 *
 * Because this clinic is in India, ALL FIVE advertising switches MUST remain
 * false (OFF): showReviews, showRating, showSmileGallery, showOffers,
 * showDentistPhotos.
 */

export const SITE_SWITCHES = {
  demoMode: true, // Displays "Demo preview, not the official website" banner + noindex
  showReviews: false, // STRICT OFF — India (DCI Code of Ethics 2014 / NDC EDRB)
  showRating: false, // STRICT OFF — India (DCI Code of Ethics 2014 / NDC EDRB)
  showSmileGallery: false, // STRICT OFF — India (before/after photographs prohibited)
  showOffers: false, // STRICT OFF — India (commercial solicitation/discounts prohibited)
  showDentistPhotos: false, // STRICT OFF — India (conservative compliance; no unverified portraits)
  showVideoConsult: true, // ON with mandatory "Clinic to confirm before going live" tag
  videoConsultNeedsConfirmation: true,
};

export const CLINIC = {
  name: 'The Dental Arc',
  marathiName: 'द डेंटल आर्क',
  marathiSubtitle: 'डॉ डावेस एव्हरस्माईल डेंटल केयर',
  tagline: 'Digital Orthodontics, TMJ Care & Family Dentistry',
  country: 'India',
  city: 'Mumbai',
  state: 'Maharashtra',
  neighbourhood: 'D.N. Nagar, Andheri West',
  addressLine1: '1st Floor, Office No. 104, Platinum Casa Millenia',
  addressLine2: 'Next to Nakshatra Hospital, D.N. Nagar',
  addressLine3: 'Andheri West, Mumbai, Maharashtra 400053',
  fullAddress:
    '1st floor, Platinum Casa Millenia, 104, next to Nakshatra Hospital, D.N. Nagar, Andheri West, Mumbai, Maharashtra 400053',
  landmark: 'Next to Nakshatra Hospital (near Azad Nagar Metro & Bhavan’s College)',
  plusCode: '4RFM+M3 Mumbai, Maharashtra',
  coordinates: {
    lat: 19.1241268,
    lng: 72.8326821,
  },
  phoneDisplay: '080974 66515',
  phoneHref: 'tel:+918097466515',
  whatsappNumber: '918097466515', // Derived from listed phone — clinic to confirm WhatsApp availability
  whatsappConfirmed: false,
  email: 'clinic@example.com', // PLACEHOLDER: Replace with clinic's official email
  emailConfirmed: false,
  websiteOfficial: '', // None listed on Google Maps
  instagramHandle: '@[clinic-to-confirm]', // PLACEHOLDER: No Instagram linked on Maps
  instagramConfirmed: false,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The%20Dental%20Arc&query_place_id=ChIJA1n3I7235zsR2Ealo1ndpzM',
  mapsPlaceId: 'ChIJA1n3I7235zsR2Ealo1ndpzM',
  languages: ['English', 'Marathi', 'Hindi (confirm with clinic)'],
  paymentsAccepted: ['Credit cards', 'Debit cards', 'Google Pay'],
  insuranceNote: '[Insurance / TPA acceptance: confirm with clinic]',
  amenities: ['Restroom available', 'Appointments recommended'],
  hours: [
    { day: 'Monday', open: '10:30', close: '20:30', display: '10:30 AM – 8:30 PM', closed: false },
    { day: 'Tuesday', open: '10:30', close: '20:30', display: '10:30 AM – 8:30 PM', closed: false },
    { day: 'Wednesday', open: '10:30', close: '20:30', display: '10:30 AM – 8:30 PM', closed: false },
    { day: 'Thursday', open: '10:30', close: '20:30', display: '10:30 AM – 8:30 PM', closed: false },
    { day: 'Friday', open: '10:30', close: '20:30', display: '10:30 AM – 8:30 PM', closed: false },
    { day: 'Saturday', open: '10:30', close: '20:30', display: '10:30 AM – 8:30 PM', closed: false },
    {
      day: 'Sunday',
      open: null,
      close: null,
      display: 'Closed (signboard notes Sunday by appointment — please call to confirm)',
      closed: true,
    },
  ],
  hoursSummary: 'Mon – Sat · 10:30 AM – 8:30 PM',
  sundayNote: 'Closed on Sundays (exterior signboard notes by appointment; please confirm by phone).',
  emergencyNotice:
    'For swelling that affects breathing or swallowing, bleeding that will not stop, or a serious face or jaw injury, go to the nearest hospital emergency department or call emergency medical services (108 / 112 in India) immediately.',
  emergencyNumbers: {
    indiaAmbulance: '108',
    indiaEmergency: '112',
  },
  // Verified signboard mentions (presented calmly & factually — no hype claims)
  technology: [
    {
      name: 'Intraoral Digital Scanner',
      status: 'Observed on clinic interior wall signage',
      note: 'Digital impressions may reduce the need for traditional putty trays in selected cases.',
    },
    {
      name: 'Digital Orthodontic Planning',
      status: 'Listed on clinic exterior signboard',
      note: 'Used to plan aligner and orthodontic tooth movement sequences; confirm specific systems with the clinic.',
    },
    {
      name: 'TMJ Care Focus',
      status: 'Listed on clinic exterior signboard',
      note: 'Assessment and conservative care pathways for jaw joint discomfort. Requires in-person examination.',
    },
  ],
};

export const DENTISTS = [
  {
    id: 'dr-viral-dave',
    name: 'Dr. Viral K Dave',
    role: 'Orthodontics & Digital Dental Care',
    qualifications: 'BDS (Manipal), MDS (Orthodontics), FCE (Hong Kong)',
    qualificationsVerified: true,
    registrationNumber: '[State Dental Council Reg. No.: confirm with clinic]',
    languages: ['English', 'Marathi'],
    bio: 'Qualifications shown as displayed on the clinic exterior signboard. Additional clinical focus areas, experience details, and council registration number should be confirmed directly by the clinic before launch.',
    availableForVideo: true,
  },
  {
    id: 'dr-amita-dave',
    name: 'Dr. Amita Dave',
    role: 'Dentist — [Specialty to confirm with clinic]',
    qualifications: '[Qualifications: confirm with clinic]',
    qualificationsVerified: false,
    registrationNumber: '[State Dental Council Reg. No.: confirm with clinic]',
    languages: ['English', 'Marathi'],
    bio: 'Name observed on the clinic exterior signboard. Credential text in the listing photograph was not fully legible, so qualifications, specialty, and council registration number are left blank for clinic confirmation.',
    availableForVideo: true,
  },
];

export const IMAGE_ASSETS = {
  heroArch: {
    src: '/images/the-dental-arc-hero-arch.jpg',
    alt: 'Minimal architectural ivory ceramic arch and antique gold arc motif on pale plaster background',
    source: 'AI-generated neutral brand illustration (no people, no premises)',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  checkup: {
    src: '/images/the-dental-arc-illu-checkup.jpg',
    alt: 'Minimal still-life illustration of a dental mouth mirror and explorer on folded ivory linen',
    source: 'AI-generated neutral treatment illustration',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  orthodontics: {
    src: '/images/the-dental-arc-illu-orthodontics.jpg',
    alt: 'Minimal still-life illustration of a clear orthodontic aligner tray on travertine stone',
    source: 'AI-generated neutral treatment illustration',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  restorative: {
    src: '/images/the-dental-arc-illu-restorative.jpg',
    alt: 'Minimal still-life illustration of three smooth white ceramic crown forms on alabaster pedestal',
    source: 'AI-generated neutral treatment illustration',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  tmj: {
    src: '/images/the-dental-arc-illu-tmj.jpg',
    alt: 'Minimal fine-art navy and gold arc linework on textured ivory paper with smooth pebbles',
    source: 'AI-generated neutral treatment illustration',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  pediatric: {
    src: '/images/the-dental-arc-illu-pediatric.jpg',
    alt: 'Minimal still-life illustration of a soft bamboo toothbrush in a dusty-rose ceramic cup',
    source: 'AI-generated neutral treatment illustration',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  whitening: {
    src: '/images/the-dental-arc-illu-whitening.jpg',
    alt: 'Minimal still-life illustration of ivory-to-porcelain ceramic shade guide tiles',
    source: 'AI-generated neutral treatment illustration',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
  hygiene: {
    src: '/images/the-dental-arc-illu-checkup.jpg',
    alt: 'Minimal still-life illustration of clean dental examination instruments on folded ivory linen',
    source: 'AI-generated neutral treatment illustration (reused from check-up motif; separate hygiene image unavailable due to quota)',
    label: 'AI-generated · Sample image',
    isSample: true,
    isAiGenerated: true,
  },
};

export const TREATMENT_CATEGORIES = [
  'All',
  'Orthodontics & TMJ',
  'Preventive & Kids',
  'Restorative',
  'Cosmetic',
  'General & Gum Care',
];

/**
 * Only treatments verified from Google Maps ("Cosmetic dentistry", "Emergency services",
 * "Pediatric care") and exterior signboard ("Digital Orthodontics", "TMJ Care") have
 * verified: true. All others carry verified: false and show "Sample: confirm with clinic".
 */
export const TREATMENTS = [
  {
    slug: 'braces-and-aligners',
    number: '01',
    name: 'Braces & Clear Aligners',
    category: 'Orthodontics & TMJ',
    verified: true,
    verificationNote: 'Listed on clinic exterior signboard (Digital Orthodontics)',
    imageKey: 'orthodontics',
    shortDesc: 'Assessment and planned tooth alignment using fixed braces or removable clear aligners.',
    whatItIs:
      'Orthodontic care gradually moves teeth into a healthier, more balanced position using gentle, controlled forces from fixed brackets or sequential clear trays.',
    whoItsFor:
      'Teenagers and adults with crowding, spacing, bite misalignment, or relapse after earlier orthodontic care. Suitability is decided after an in-person clinical exam and records.',
    steps: [
      'Initial consultation, oral examination, and discussion of goals.',
      'Digital scan (intraoral scanner) and diagnostic records/radiographs if required.',
      'Individual treatment plan outlining options, estimated duration, and home-care rules.',
      'Scheduled adjustment or aligner progress check-ins, followed by retainers.',
    ],
    visitsNeeded: 'Multiple visits over several months; exact schedule depends on the individual plan.',
    aftercare:
      'Brush carefully around brackets or clean aligners daily, avoid sticky or very hard foods with fixed braces, and wear retainers as instructed after active care.',
    risks:
      'Temporary soreness after adjustments, mild speech adaptation with aligners, risk of decalcification if hygiene lapses, or tooth relapse if retainers are not worn.',
    fee: null,
    feeNote: 'Fee discussed after in-person examination (not listed publicly).',
  },
  {
    slug: 'tmj-care',
    number: '02',
    name: 'TMJ Care',
    category: 'Orthodontics & TMJ',
    verified: true,
    verificationNote: 'Listed on clinic exterior signboard (TMJ Care)',
    imageKey: 'tmj',
    shortDesc: 'Structured clinical evaluation and conservative support for jaw joint discomfort and strain.',
    whatItIs:
      'Temporomandibular joint (TMJ) care focuses on assessing how the jaw joints, chewing muscles, and bite work together, starting with conservative, reversible approaches whenever appropriate.',
    whoItsFor:
      'Patients experiencing jaw stiffness, clicking, chewing fatigue, or clenching habits who need a careful in-person dental evaluation.',
    steps: [
      'Clinical examination of jaw movement, muscle comfort, and bite contacts.',
      'Discussion of daily habits, stress-related clenching, and sleep factors.',
      'Conservative care options such as bite guards/splints, jaw exercises, or staged dental planning where indicated.',
      'Follow-up reviews to monitor comfort and adjust appliances.',
    ],
    visitsNeeded: 'Initial evaluation visit plus follow-up reviews tailored to symptoms and plan.',
    aftercare:
      'Follow guidance on soft diets during flare-ups, avoid wide yawning or chewing tough items, and clean night guards gently with cool water each morning.',
    risks:
      'Outcomes vary widely depending on underlying cause; some complex joint conditions may require referral to a medical or oral-medicine specialist.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic after examination.',
  },
  {
    slug: 'childrens-dentistry',
    number: '03',
    name: 'Children’s Dentistry',
    category: 'Preventive & Kids',
    verified: true,
    verificationNote: 'Listed on Google Maps (Pediatric care)',
    imageKey: 'pediatric',
    shortDesc: 'Calm, age-appropriate check-ups, habit guidance, and preventive care for young smiles.',
    whatItIs:
      'Pediatric dental visits introduce children to oral care at a comfortable pace, focusing on monitoring growth, protecting developing teeth, and guiding brushing habits.',
    whoItsFor:
      'Infants, school-age children, and adolescents — including first familiarisation visits, check-ups, and parent guidance.',
    steps: [
      'Gentle visual introduction so the child feels comfortable in the chair.',
      'Examination of milk teeth, erupting permanent teeth, gums, and jaw growth.',
      'Age-appropriate cleaning, preventive fluoride or sealants only if clinically indicated.',
      'Clear brushing, diet, and routine visit advice for parents and guardians.',
    ],
    visitsNeeded: 'Typically once every 6 months, or as advised by the dentist.',
    aftercare:
      'Supervise brushing twice daily with a soft brush and age-appropriate fluoride toothpaste; limit frequent sugary snacks and drinks between meals.',
    risks:
      'Very young or anxious children may need shorter, staged visits. Procedures are discussed with parents/guardians before proceeding.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic prior to any procedure.',
  },
  {
    slug: 'whitening',
    number: '04',
    name: 'Teeth Whitening',
    category: 'Cosmetic',
    verified: true,
    verificationNote: 'Listed under Google Maps category (Cosmetic dentistry) — confirm exact protocol with clinic',
    imageKey: 'whitening',
    shortDesc: 'Dentist-supervised shade lightening options assessed safely against enamel and gum health.',
    whatItIs:
      'Supervised whitening uses controlled, dental-grade agents to lighten surface and mild internal staining after confirming that teeth and gums are healthy.',
    whoItsFor:
      'Adults seeking a modest, natural-looking shade refresh. Not suitable over untreated cavities, active gum disease, or existing crowns/veneers (which do not change colour).',
    steps: [
      'Pre-check of teeth, gums, and existing fillings or crowns.',
      'Professional cleaning if plaque or tartar is present.',
      'Shade record and discussion of realistic expectations (results vary by enamel).',
      'Supervised in-clinic or take-home tray protocol as agreed.',
    ],
    visitsNeeded: 'Usually 1 to 2 visits (or take-home review).',
    aftercare:
      'Avoid deeply pigmented food and drinks (coffee, tea, turmeric, berries) for 24–48 hours, and use a gentle sensitivity toothpaste if needed.',
    risks:
      'Temporary tooth sensitivity or mild gum irritation; colour changes are gradual and not permanent.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic after consultation.',
  },
  {
    slug: 'veneers',
    number: '05',
    name: 'Dental Veneers',
    category: 'Cosmetic',
    verified: true,
    verificationNote: 'Listed under Google Maps category (Cosmetic dentistry) — confirm material options with clinic',
    imageKey: 'restorative',
    shortDesc: 'Thin custom ceramic or composite shells planned conservatively for selected front teeth.',
    whatItIs:
      'Veneers are thin, custom-shaped facings bonded to the front surface of teeth to address chipping, minor spacing, wear, or stubborn discolouration.',
    whoItsFor:
      'Adults with healthy gums and sufficient enamel who want a conservative restorative or aesthetic option after considering simpler alternatives.',
    steps: [
      'Examination, discussion of alternatives, and shade/shape planning.',
      'Minimal tooth preparation where required, followed by digital scan or impression.',
      'Trial fit and patient review before final bonding.',
      'Final bonding, bite check, and care guidance.',
    ],
    visitsNeeded: 'Usually 2 to 3 visits.',
    aftercare:
      'Brush and floss normally, avoid biting directly into hard objects (ice, pens, nutshells), and wear a night guard if you clench.',
    risks:
      'Enamel reduction for porcelain veneers is irreversible; chipping, debonding, or temporary sensitivity can occur over time.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic after examination.',
  },
  {
    slug: 'check-up-and-cleaning',
    number: '06',
    name: 'Check-up & Cleaning',
    category: 'Preventive & Gum Care',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'checkup',
    shortDesc: 'Routine oral examination, plaque/tartar scaling, and personalised preventive care advice.',
    whatItIs:
      'A routine visit combines a careful examination of teeth, gums, and oral tissues with gentle ultrasonic scaling and polishing to remove hardened tartar.',
    whoItsFor:
      'Adults and children keeping up with regular preventive maintenance or returning after a gap between dental visits.',
    steps: [
      'Conversation about any concerns and visual oral examination.',
      'Gentle removal of plaque and calculus (scaling) and polishing.',
      'Discussion of findings, brushing technique, and interdental care.',
      'Suggested timeline for the next routine review.',
    ],
    visitsNeeded: 'Typically 1 visit (approx. 30–45 minutes, confirm with clinic).',
    aftercare:
      'Mild gum tenderness or cold sensitivity may settle within a day or two; continue twice-daily brushing and gentle flossing.',
    risks:
      'Temporary sensitivity where heavy tartar was removed, or brief minor gum bleeding during cleaning.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'fillings',
    number: '07',
    name: 'Tooth Fillings',
    category: 'Restorative',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'checkup',
    shortDesc: 'Tooth-coloured restorations to repair decay, small chips, or worn enamel surfaces.',
    whatItIs:
      'A filling replaces tooth structure lost to decay or minor fracture, restoring shape, seal, and comfortable chewing.',
    whoItsFor:
      'Patients with early-to-moderate cavities, small chipped corners, or worn existing fillings identified during an exam.',
    steps: [
      'Local numbing if required for comfort.',
      'Careful removal of decayed tissue and cleaning of the cavity.',
      'Layered placement and light-curing of tooth-coloured composite material.',
      'Shaping, polishing, and bite adjustment.',
    ],
    visitsNeeded: 'Usually 1 visit.',
    aftercare:
      'Wait until numbness wears off before eating or drinking hot liquids to avoid accidental cheek or lip biting.',
    risks:
      'Short-term temperature sensitivity; deep cavities close to the nerve may later need root canal treatment.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'root-canal',
    number: '08',
    name: 'Root Canal Treatment',
    category: 'Restorative',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'restorative',
    shortDesc: 'Internal cleaning and sealing of an infected or inflamed tooth to help retain the natural tooth.',
    whatItIs:
      'When decay or injury reaches the inner pulp of a tooth, root canal therapy cleans and disinfects the root canals before sealing them to protect the tooth.',
    whoItsFor:
      'Patients diagnosed after clinical examination and imaging with irreversible pulp inflammation or infection inside a savable tooth.',
    steps: [
      'Clinical examination and diagnostic radiograph to check root shape.',
      'Local anaesthesia and gentle isolation of the tooth.',
      'Cleaning, shaping, and disinfection of the root canal spaces.',
      'Filling and sealing the canals, followed by a protective restoration or crown when advised.',
    ],
    visitsNeeded: 'Typically 1 to 2+ visits depending on tooth anatomy and infection.',
    aftercare:
      'Avoid chewing hard foods on the treated tooth until the final crown or restoration is placed; take only medications prescribed by your dentist.',
    risks:
      'Post-visit tenderness for a few days; rarely, complex or curved canals may require retreatment or specialist care.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'extraction',
    number: '09',
    name: 'Tooth Extraction',
    category: 'Restorative',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'checkup',
    shortDesc: 'Careful removal of a tooth that cannot be restored or is causing crowding or infection.',
    whatItIs:
      'An extraction removes a severely damaged, infected, or impacted tooth under local anaesthesia when conservative saving options are not viable.',
    whoItsFor:
      'Patients whose tooth is non-restorable due to severe decay, fracture, advanced gum loss, or problematic wisdom teeth.',
    steps: [
      'Evaluation, X-ray review, and explanation of replacement options if needed.',
      'Local anaesthesia to numb the area comfortably.',
      'Gentle loosening and removal of the tooth.',
      'Gauze placement and clear written post-extraction care instructions.',
    ],
    visitsNeeded: 'Usually 1 visit (plus optional healing check).',
    aftercare:
      'Bite gently on gauze as instructed, avoid spitting/rinsing vigorously or using straws for 24 hours, eat soft cool foods, and avoid smoking.',
    risks:
      'Swelling, bruising, temporary soreness, dry socket, or proximity to nerves/sinus for lower/upper wisdom teeth.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'crowns-and-bridges',
    number: '10',
    name: 'Crowns & Bridges',
    category: 'Restorative',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'restorative',
    shortDesc: 'Custom-fitted protective caps and fixed tooth replacements crafted to match your bite.',
    whatItIs:
      'A crown covers and reinforces a weakened or root-canal-treated tooth. A bridge spans a small gap by joining a replacement tooth to neighbouring crowned teeth.',
    whoItsFor:
      'Patients with heavily restored, cracked, or missing teeth where a fixed option is clinically suitable.',
    steps: [
      'Assessment, preparation of the tooth, and shade selection.',
      'Digital scan or precision impression; temporary cap placed where needed.',
      'Laboratory fabrication in ceramic, zirconia, or metal-ceramic options.',
      'Try-in, bite check, and final cementation.',
    ],
    visitsNeeded: 'Usually 2 to 3 visits.',
    aftercare:
      'Brush twice daily and clean carefully underneath bridges using floss threaders or interdental brushes.',
    risks:
      'Mild initial sensitivity, wear or chipping of ceramic over years, or decay beneath margins if hygiene lapses.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'dentures',
    number: '11',
    name: 'Dentures',
    category: 'Restorative',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'restorative',
    shortDesc: 'Removable partial or full replacements to support chewing, speech, and facial balance.',
    whatItIs:
      'Dentures are custom-made removable prostheses that replace several missing teeth (partial) or an entire arch (complete).',
    whoItsFor:
      'Patients seeking a non-surgical, removable option for multiple missing teeth.',
    steps: [
      'Examination of gums, jaw ridge, and remaining teeth.',
      'Impressions and bite registration measurements.',
      'Wax trial visit to verify fit, comfort, and speech.',
      'Delivery of the final denture and follow-up ease adjustments.',
    ],
    visitsNeeded: 'Typically 3 to 5 visits.',
    aftercare:
      'Remove and rinse after meals, brush gently with a soft denture brush, and soak overnight as instructed by your dentist.',
    risks:
      'Initial adjustment period for speech and chewing; gums gradually reshape over time and may need relining.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'implants',
    number: '12',
    name: 'Dental Implants',
    category: 'Restorative',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'restorative',
    shortDesc: 'Planned titanium or ceramic root replacements supporting a crown, bridge, or denture.',
    whatItIs:
      'A dental implant is a small biocompatible post placed gently into the jawbone to act as an anchor for a custom replacement tooth.',
    whoItsFor:
      'Healthy adults with missing teeth and adequate bone volume, assessed through clinical exam and 3D imaging where indicated.',
    steps: [
      'Detailed exam, bone assessment, and medical clearance review.',
      'Surgical placement of the implant post under local anaesthesia.',
      'Healing phase while the bone integrates with the implant.',
      'Digital scan and placement of the custom abutment and crown.',
    ],
    visitsNeeded: 'Staged over several visits across a healing period (varies by case).',
    aftercare:
      'Maintain thorough brushing and interdental cleaning around the implant, avoid smoking, and attend periodic review visits.',
    risks:
      'Surgical swelling, bruising, temporary soreness, or rare implant non-integration; bone grafting may be required in some cases.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
  {
    slug: 'gum-care',
    number: '13',
    name: 'Gum Care (Periodontics)',
    category: 'General & Gum Care',
    verified: false,
    verificationNote: 'Sample: confirm with clinic',
    imageKey: 'hygiene',
    shortDesc: 'Gentle periodontal assessment, deep cleaning, and maintenance for healthier gum support.',
    whatItIs:
      'Gum care focuses on diagnosing and managing inflammation, bleeding, and deeper plaque deposits beneath the gumline to protect the bone supporting your teeth.',
    whoItsFor:
      'Patients noticing bleeding while brushing, gum swelling, bad breath, or gum recession — requiring an in-person examination.',
    steps: [
      'Periodontal charting to gently measure gum pocket depths.',
      'Thorough scaling and root surface cleaning (often staged by area).',
      'Tailored oral hygiene instruction using interdental brushes or floss.',
      'Scheduled maintenance visits to monitor gum stability.',
    ],
    visitsNeeded: '1 to 2+ visits plus regular maintenance reviews.',
    aftercare:
      'Warm saltwater rinses if advised, gentle brushing with a soft-bristled brush, and consistent daily interdental cleaning.',
    risks:
      'Mild tenderness or cold sensitivity after deep cleaning; advanced gum disease requires ongoing home care and specialist follow-up.',
    fee: null,
    feeNote: 'Fee confirmed by the clinic.',
  },
];

export const WHAT_BRINGS_YOU_IN = [
  {
    id: 'toothache',
    label: 'Toothache',
    sub: 'Discomfort or sensitivity',
    links: [
      { label: 'Check-up & Cleaning', slug: 'check-up-and-cleaning' },
      { label: 'Tooth Fillings', slug: 'fillings' },
      { label: 'Root Canal Treatment', slug: 'root-canal' },
    ],
  },
  {
    id: 'bleeding-gums',
    label: 'Bleeding gums',
    sub: 'During brushing or flossing',
    links: [
      { label: 'Gum Care', slug: 'gum-care' },
      { label: 'Check-up & Cleaning', slug: 'check-up-and-cleaning' },
    ],
  },
  {
    id: 'crooked-teeth',
    label: 'Crooked teeth',
    sub: 'Crowding, spacing, or bite',
    links: [
      { label: 'Braces & Clear Aligners', slug: 'braces-and-aligners' },
      { label: 'TMJ Care', slug: 'tmj-care' },
    ],
  },
  {
    id: 'missing-tooth',
    label: 'Missing tooth',
    sub: 'Considering replacement options',
    links: [
      { label: 'Crowns & Bridges', slug: 'crowns-and-bridges' },
      { label: 'Dental Implants', slug: 'implants' },
      { label: 'Dentures', slug: 'dentures' },
    ],
  },
  {
    id: 'whiter-smile',
    label: 'Whiter smile',
    sub: 'Natural-looking shade care',
    links: [
      { label: 'Teeth Whitening', slug: 'whitening' },
      { label: 'Dental Veneers', slug: 'veneers' },
    ],
  },
  {
    id: 'childs-first-visit',
    label: "Child's first visit",
    sub: 'Calm introduction for kids',
    links: [{ label: "Children's Dentistry", slug: 'childrens-dentistry' }],
  },
];

export const VISIT_STEPS = [
  {
    step: '01',
    title: 'Request a convenient time',
    body: 'Book a clinic visit or request an initial video discussion online. Nothing is confirmed until our team replies with your slot.',
  },
  {
    step: '02',
    title: 'Unhurried conversation & exam',
    body: 'We listen to your questions first, then perform a careful clinical examination (and digital scan if helpful) to understand what is going on.',
  },
  {
    step: '03',
    title: 'Clear options before deciding',
    body: 'Findings, possible treatment paths, visits needed, aftercare, and fee estimates are explained plainly so you can take your time deciding.',
  },
  {
    step: '04',
    title: 'Ongoing preventive care',
    body: 'After any visit, you receive practical home-care instructions and a realistic schedule for future check-ups.',
  },
];

export const HYGIENE_STANDARDS = [
  {
    title: 'Sterilisation Protocol',
    status: 'Placeholder — confirm with clinic',
    body: 'Confirm autoclave class (e.g., Class B), cycle monitoring logs, and spore-testing frequency directly with the clinic before publishing.',
  },
  {
    title: 'Single-Use Disposables',
    status: 'Placeholder — confirm with clinic',
    body: 'Confirm list of single-use items opened fresh per patient (gloves, masks, suction tips, barrier sleeves, cups).',
  },
  {
    title: 'Instrument Packaging',
    status: 'Placeholder — confirm with clinic',
    body: 'Confirm whether handpieces and instruments are individually pouched, dated, and heat-sealed prior to sterilisation.',
  },
  {
    title: 'Surface Disinfection',
    status: 'Placeholder — confirm with clinic',
    body: 'Confirm between-patient surface disinfection checklist and medical-grade disinfectants used across operatories.',
  },
];

export const FAQS = [
  {
    q: 'Do I need an appointment before visiting?',
    a: 'Appointments are recommended so we can set aside unhurried time for your examination. You can send a booking request online or call 080974 66515.',
  },
  {
    q: 'Are you open on Sundays?',
    a: 'Google Maps lists Sunday as Closed, while the clinic’s exterior signboard notes Sunday by appointment. Please call the clinic ahead of time to confirm.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'According to the Google Maps listing, the clinic accepts Credit cards, Debit cards, and Google Pay. Please confirm directly regarding dental insurance or TPA claims.',
  },
  {
    q: 'Does booking online confirm my slot immediately?',
    a: 'No. Submitting the form opens WhatsApp or email with your pre-filled request. Your appointment is only confirmed once the clinic replies directly.',
  },
  {
    q: 'Can a video consultation replace an in-person check-up?',
    a: 'No. A video discussion suits an initial conversation, second opinion, braces check-in, or follow-up. Diagnosis and hands-on dental treatment require an in-person examination.',
  },
  {
    q: 'Which languages are spoken at the clinic?',
    a: 'The clinic’s listing and signboard feature English and Marathi. Please confirm additional spoken languages directly with the front desk.',
  },
];

export const ARTICLES = [
  {
    slug: 'preparing-for-your-first-dental-visit',
    title: 'What to expect at an unhurried first dental visit',
    category: 'Patient Basics',
    readTime: '3 min read',
    status: 'Draft: to be reviewed by the dentist',
    imageKey: 'checkup',
    excerpt:
      'Knowing how an examination is structured can make booking a dental appointment feel much calmer, especially if it has been a while since your last visit.',
    body: [
      'Many people delay routine dental visits simply because they are unsure what will happen once they sit in the chair. A good first visit usually begins with a conversation rather than instruments.',
      'Your dentist will typically look at your teeth, gums, and bite, ask about any general discomfort or goals, and explain what they observe using plain language. If X-rays or a digital scan are helpful, they will explain why before taking them.',
      'You never need to rush into a treatment decision on the same day. Asking for written steps, estimated visits, and clear aftercare instructions helps you make an informed choice at your own pace.',
    ],
  },
  {
    slug: 'caring-for-clear-aligners-daily',
    title: 'Simple daily habits for keeping clear aligners clean',
    category: 'Orthodontics',
    readTime: '3 min read',
    status: 'Draft: to be reviewed by the dentist',
    imageKey: 'orthodontics',
    excerpt:
      'Clear trays sit closely against teeth for many hours each day. Gentle rinsing, cool water, and consistent brushing help protect both the trays and enamel.',
    body: [
      'Rinse aligners gently with cool or lukewarm water every time you remove them. Avoid hot water, which can warp the thin plastic shape.',
      'Brush your teeth before placing aligners back in so food particles and sugars are not trapped against the enamel. When eating or drinking anything other than plain water, store the trays in a ventilated protective case rather than a napkin.',
      'If you notice a crack, rough edge, or lost tray, contact your dental clinic for guidance rather than skipping ahead to another stage on your own.',
    ],
  },
  {
    slug: 'gentle-brushing-for-healthy-gums',
    title: 'Why gentle brushing matters more than scrubbing harder',
    category: 'Daily Hygiene',
    readTime: '2 min read',
    status: 'Draft: to be reviewed by the dentist',
    imageKey: 'hygiene',
    excerpt:
      'Pressing harder does not remove more plaque — soft bristles, small circular strokes, and interdental cleaning do the real work.',
    body: [
      'Using a stiff toothbrush or firm scrubbing pressure can gradually wear down enamel near the gumline and irritate delicate gum tissue.',
      'Angle a soft-bristled brush gently toward the gumline, move in short relaxed strokes for two minutes twice daily, and clean between teeth with floss or interdental brushes as shown by your dentist.',
      'Replace your toothbrush roughly every three months, or sooner if the bristles begin to splay outward.',
    ],
  },
  {
    slug: 'childs-first-dental-visit-guide',
    title: 'Preparing a child for a calm first visit to the dentist',
    category: 'Pediatric Care',
    readTime: '3 min read',
    status: 'Draft: to be reviewed by the dentist',
    imageKey: 'pediatric',
    excerpt:
      'Keeping language light, booking a well-rested morning slot, and treating the check-up like a normal routine helps build comfort early.',
    body: [
      'Children often pick up on how adults talk about dental visits. Using simple, neutral words—like saying the dentist will count their teeth and check their smile—helps keep expectations relaxed.',
      'Try to schedule visits at a time when your child is usually rested and fed. Bringing a familiar comfort item can also make a new environment feel friendlier.',
      'An early familiarisation visit allows your child to meet the team calmly and gives parents practical advice on brushing, fluoride, and everyday snack habits.',
    ],
  },
];

export const EDUCATIONAL_INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    topic: 'Daily Habit',
    title: '2 minutes, twice a day — soft bristles angled toward the gumline.',
    caption: 'Educational reminder only. Draft content pending clinic review.',
  },
  {
    id: 'ig-2',
    topic: 'Aligner Care',
    title: 'Plain cool water only when rinsing clear orthodontic trays.',
    caption: 'Hot water can distort aligner fit. Store trays in their case during meals.',
  },
  {
    id: 'ig-3',
    topic: 'Child Oral Health',
    title: 'Supervise brushing until children can tie their own shoelaces.',
    caption: 'A pea-sized smear of age-appropriate fluoride toothpaste is usually advised.',
  },
  {
    id: 'ig-4',
    topic: 'When to Call',
    title: 'Swelling affecting breathing or jaw trauma needs urgent hospital care.',
    caption: 'Always seek immediate emergency medical attention for severe symptoms.',
  },
];

export const REGULATORY_LINKS = [
  {
    label: 'Dental Council of India (DCI) — Official Portal',
    url: 'https://dciindia.gov.in/',
    note: 'Revised Dentists (Code of Ethics) Regulations, 2014 — Chapter VI, Clauses 8.1, 8.2, 8.3',
  },
  {
    label: 'MoHFW Telemedicine Practice Guidelines (2020)',
    url: 'https://www.mohfw.gov.in/',
    note: 'Framework for remote consultation consent, identity verification, and limits',
  },
  {
    label: 'National Dental Commission / EDRB Social Media Advisories',
    url: 'https://dciindia.gov.in/',
    note: 'Prohibits testimonials, before-and-after photos, live procedures, and self-promotion',
  },
];

export const DEMO_BOOKINGS_SEED = [
  {
    id: 'DEMO-1001',
    type: 'clinic',
    patientName: 'Sample Patient A (Fictional)',
    age: 29,
    phone: '90000 00001',
    email: 'sample.a@example.com',
    dentist: 'Dr. Viral K Dave',
    reason: 'Braces & Clear Aligners — New concern',
    patientStatus: 'New',
    date: new Date().toISOString().split('T')[0],
    slot: '11:00 AM',
    status: 'Confirmed',
    amount: 0,
    paymentStatus: 'Pay at clinic (Demo)',
    meetingLink: '',
  },
  {
    id: 'DEMO-1002',
    type: 'video',
    patientName: 'Sample Patient B (Fictional)',
    age: 34,
    phone: '90000 00002',
    email: 'sample.b@example.com',
    country: 'India',
    state: 'Maharashtra',
    dentist: 'Dr. Viral K Dave',
    reason: 'Second opinion',
    patientStatus: 'New',
    date: new Date().toISOString().split('T')[0],
    slot: '02:30 PM',
    status: 'Pending',
    amount: 500,
    paymentStatus: 'Demo paid (₹0 real money)',
    meetingLink: '',
  },
  {
    id: 'DEMO-1003',
    type: 'clinic',
    patientName: 'Sample Patient C (Fictional)',
    age: 8,
    phone: '90000 00003',
    email: 'sample.c@example.com',
    guardianName: 'Demo Guardian',
    dentist: 'Dr. Amita Dave',
    reason: "Children's Dentistry — Follow-up",
    patientStatus: 'Returning',
    date: new Date().toISOString().split('T')[0],
    slot: '05:00 PM',
    status: 'Completed',
    amount: 800,
    paymentStatus: 'Demo paid (₹0 real money)',
    meetingLink: '',
  },
  {
    id: 'DEMO-1004',
    type: 'clinic',
    patientName: 'Sample Patient D (Fictional)',
    age: 41,
    phone: '90000 00004',
    email: 'sample.d@example.com',
    dentist: 'Dr. Viral K Dave',
    reason: 'TMJ Care — New concern',
    patientStatus: 'New',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    slot: '06:00 PM',
    status: 'Cancelled',
    amount: 0,
    paymentStatus: 'Cancelled (Demo)',
    meetingLink: '',
  },
  {
    id: 'DEMO-1005',
    type: 'video',
    patientName: 'Sample Patient E (Fictional)',
    age: 23,
    phone: '90000 00005',
    email: 'sample.e@example.com',
    country: 'India',
    state: 'Maharashtra',
    dentist: 'Dr. Viral K Dave',
    reason: 'Braces check-in / Follow-up',
    patientStatus: 'Returning',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    slot: '04:00 PM',
    status: 'No-show',
    amount: 500,
    paymentStatus: 'Demo paid (₹0 real money)',
    meetingLink: '',
  },
];

// Clearly labelled DEMO owner login — NOT secure for real patient data.
export const DEMO_AUTH = {
  username: 'owner-demo',
  pin: '1234',
};
