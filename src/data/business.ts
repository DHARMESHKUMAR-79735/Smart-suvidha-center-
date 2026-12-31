export type ServiceCategoryId =
  | 'all'
  | 'id-govt'
  | 'punjab-seva'
  | 'travel-utility'
  | 'print-office';

export type ServiceIconKey =
  | 'fingerprint'
  | 'credit-card'
  | 'vote'
  | 'plane-takeoff'
  | 'file-badge'
  | 'scroll-text'
  | 'landmark'
  | 'briefcase'
  | 'graduation-cap'
  | 'award'
  | 'zap'
  | 'train-front'
  | 'smartphone'
  | 'printer'
  | 'scan-line'
  | 'layers'
  | 'file-text';

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  icon: ServiceIconKey;
  turnaround: string;
}

export interface CategoryTab {
  id: ServiceCategoryId;
  label: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  note?: string;
}

export interface DocumentChecklistGroup {
  id: string;
  serviceName: string;
  shortLabel: string;
  estimatedTime: string;
  documents: ChecklistItem[];
  tip: string;
}

export const BUSINESS_INFO = {
  brandName: 'Smart Suvidha Center',
  brandHindi: 'स्मार्ट सुविधा सेंटर',
  monogram: 'SSC',
  tagline:
    'Fast, Secure & Hassle-Free Digital, Government & Online Form Services in Amritsar',
  phoneDisplay: '+91 79734 53468',
  phoneHref: 'tel:+917973453468',
  whatsappNumber: '917973453468',
  defaultWhatsAppUrl:
    'https://wa.me/917973453468?text=Hello%20Smart%20Suvidha%20Center,%20I%20need%20help%20with%20a%20service',
  addressLine1: 'Back Side of Tanishq Showroom, Shop No. 4, 5, 6, Simran Avenue',
  addressLine2: 'Near Baba Budha Ji Avenue, Opp. Hotel Euro 98, G.T. Road',
  cityPostal: 'Amritsar, Punjab 143001',
  fullAddress:
    'Back Side of Tanishq Showroom, Shop No. 4, 5, 6, Simran Avenue, Near Baba Budha Ji Avenue, Opp. Hotel Euro 98, G.T. Road, Amritsar, Punjab 143001',
  landmarkShort: 'Back side of Tanishq Showroom, Opp. Hotel Euro 98',
  hoursWeekday: '9:00 AM – 6:00 PM',
  hoursSunday: '10:00 AM – 6:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Smart+Suvidha+Center+Simran+Avenue+Amritsar',
} as const;

export const CATEGORY_TABS: CategoryTab[] = [
  { id: 'all', label: 'All Services' },
  { id: 'id-govt', label: 'ID & Govt Cards' },
  { id: 'punjab-seva', label: 'Punjab Seva & Forms' },
  { id: 'travel-utility', label: 'Travel & Utility' },
  { id: 'print-office', label: 'Print & Office' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'aadhaar-update',
    name: 'Aadhaar Update & Print',
    category: 'id-govt',
    categoryLabel: 'ID & Govt Cards',
    description:
      'Address update assistance, PVC/smart card download, high-resolution color print, and Aadhaar-PAN status checks.',
    icon: 'fingerprint',
    turnaround: 'Same-day print',
  },
  {
    id: 'pan-card',
    name: 'PAN Card (New / Correction)',
    category: 'id-govt',
    categoryLabel: 'ID & Govt Cards',
    description:
      'Fresh NSDL/UTIITSL PAN applications, name or DOB corrections, reprint requests, and Aadhaar-PAN linking.',
    icon: 'credit-card',
    turnaround: '10–15 min filing',
  },
  {
    id: 'voter-id',
    name: 'Voter ID',
    category: 'id-govt',
    categoryLabel: 'ID & Govt Cards',
    description:
      'New voter registration (Form 6), constituency transfer, mobile linking, and e-EPIC card download & print.',
    icon: 'vote',
    turnaround: 'Quick online filing',
  },
  {
    id: 'passport-assistance',
    name: 'Passport Application Assistance',
    category: 'id-govt',
    categoryLabel: 'ID & Govt Cards',
    description:
      'Fresh & renewal Passport Seva forms, Tatkaal slot booking, document verification, and appointment printouts.',
    icon: 'plane-takeoff',
    turnaround: 'Slot booking support',
  },
  {
    id: 'income-caste-residence',
    name: 'Income, Caste & Residence Certificates',
    category: 'punjab-seva',
    categoryLabel: 'Punjab Seva & Forms',
    description:
      'Complete online filing and verification prep for Income, SC/BC/OBC Caste, and Punjab Domicile certificates.',
    icon: 'file-badge',
    turnaround: 'Verified documentation',
  },
  {
    id: 'birth-death-certificates',
    name: 'Birth/Death Certificates',
    category: 'punjab-seva',
    categoryLabel: 'Punjab Seva & Forms',
    description:
      'Assistance with new registrations, delayed entry applications, corrections, and certified copy downloads.',
    icon: 'scroll-text',
    turnaround: 'Portal-tracked',
  },
  {
    id: 'e-district-punjab',
    name: 'E-District Punjab Services',
    category: 'punjab-seva',
    categoryLabel: 'Punjab Seva & Forms',
    description:
      'Fast submission for Seva Kendra citizen services, pension applications, affidavits, and certificate status tracking.',
    icon: 'landmark',
    turnaround: 'End-to-end filing',
  },
  {
    id: 'govt-job-forms',
    name: 'Govt Job Forms',
    category: 'punjab-seva',
    categoryLabel: 'Punjab Seva & Forms',
    description:
      'Error-free applications for SSC, Punjab Police, PSSSB, Railway, Banking, Defence, and admit card downloads.',
    icon: 'briefcase',
    turnaround: 'Double-checked forms',
  },
  {
    id: 'college-admissions',
    name: 'College/University Admissions',
    category: 'punjab-seva',
    categoryLabel: 'Punjab Seva & Forms',
    description:
      'GNDU, Punjab University, CUET, NEET, JEE, and college counselling form submissions with resized photo/signature.',
    icon: 'graduation-cap',
    turnaround: 'Accurate uploads',
  },
  {
    id: 'scholarship-portals',
    name: 'Scholarship Portals',
    category: 'punjab-seva',
    categoryLabel: 'Punjab Seva & Forms',
    description:
      'Dr. Ambedkar Punjab Scholarship, NSP, and Post-Matric scholarship fresh applications & annual renewals.',
    icon: 'award',
    turnaround: 'Complete portal entry',
  },
  {
    id: 'electricity-water-bills',
    name: 'Electricity/Water Bills',
    category: 'travel-utility',
    categoryLabel: 'Travel & Utility',
    description:
      'Instant PSPCL electricity, Municipal water/sewerage, and property tax bill payments with printed receipt.',
    icon: 'zap',
    turnaround: 'Instant receipt',
  },
  {
    id: 'ticket-booking',
    name: 'Train/Flight/Bus Ticket Booking',
    category: 'travel-utility',
    categoryLabel: 'Travel & Utility',
    description:
      'Confirmed IRCTC train, domestic/international flight, and AC Volvo bus tickets with instant WhatsApp PDF.',
    icon: 'train-front',
    turnaround: 'Instant confirmation',
  },
  {
    id: 'fastag-recharge',
    name: 'FASTag & Mobile Recharge',
    category: 'travel-utility',
    categoryLabel: 'Travel & Utility',
    description:
      'Quick FASTag top-ups, DTH renewals, postpaid bill clearances, and prepaid mobile recharges across all operators.',
    icon: 'smartphone',
    turnaround: 'Under 2 minutes',
  },
  {
    id: 'high-speed-printing',
    name: 'High-Speed Color/B&W Printing',
    category: 'print-office',
    categoryLabel: 'Print & Office',
    description:
      'Crisp laser prints from WhatsApp or PDF for office reports, college projects, forms, and legal documents.',
    icon: 'printer',
    turnaround: 'Ready on arrival',
  },
  {
    id: 'document-scanning',
    name: 'Document Scanning',
    category: 'print-office',
    categoryLabel: 'Print & Office',
    description:
      'Clean PDF/JPEG scanning with exact file-size compression required for government, visa, and exam portals.',
    icon: 'scan-line',
    turnaround: 'Portal-ready PDFs',
  },
  {
    id: 'lamination',
    name: 'Lamination',
    category: 'print-office',
    categoryLabel: 'Print & Office',
    description:
      'Heavy-duty glossy and matte lamination for Aadhaar, PAN, Voter IDs, marksheets, and important certificates.',
    icon: 'layers',
    turnaround: 'Instant finish',
  },
  {
    id: 'resume-typing',
    name: 'Resume/Biodata Typing',
    category: 'print-office',
    categoryLabel: 'Print & Office',
    description:
      'Clean, modern job resumes, marriage biodata, cover letters, and formal applications in English, Hindi, or Punjabi.',
    icon: 'file-text',
    turnaround: 'Editable PDF + print',
  },
];

export const DOCUMENT_CHECKLISTS: DocumentChecklistGroup[] = [
  {
    id: 'pan-card',
    serviceName: 'PAN Card (New / Correction)',
    shortLabel: 'PAN Card',
    estimatedTime: '10–15 mins at counter',
    tip: 'Make sure your name and Date of Birth match your Aadhaar card exactly to avoid rejection.',
    documents: [
      { id: 'pan-aadhaar', label: 'Aadhaar Card (front & back copy)' },
      { id: 'pan-photos', label: '2 recent passport-size color photographs' },
      { id: 'pan-mobile', label: 'Active mobile number & email ID (for e-PAN)' },
      { id: 'pan-sign', label: 'Clear signature on plain white paper' },
      {
        id: 'pan-existing',
        label: 'Existing PAN copy (only if applying for correction/reprint)',
      },
    ],
  },
  {
    id: 'passport',
    serviceName: 'Passport Application Assistance',
    shortLabel: 'Passport',
    estimatedTime: '20–25 mins with slot booking',
    tip: 'Bring originals along with self-attested copies for your PSK Amritsar appointment.',
    documents: [
      { id: 'pp-aadhaar', label: 'Aadhaar Card with updated Amritsar address' },
      { id: 'pp-pan-voter', label: 'PAN Card or Voter ID card' },
      {
        id: 'pp-10th',
        label: '10th Marksheet (for DOB proof & Non-ECR eligibility)',
      },
      { id: 'pp-birth', label: 'Birth Certificate (if born on/after 26 Jan 1989 & no 10th sheet)' },
      { id: 'pp-old', label: 'Old Passport booklet (for renewal/re-issue only)' },
      { id: 'pp-bank', label: 'Updated bank passbook with photo (optional address support)' },
    ],
  },
  {
    id: 'income-certificate',
    serviceName: 'Income Certificate',
    shortLabel: 'Income Certificate',
    estimatedTime: '15–20 mins portal filing',
    tip: 'Keep your latest electricity bill or ration card handy if household verification is needed.',
    documents: [
      { id: 'inc-aadhaar', label: 'Applicant & parent/head-of-family Aadhaar Card' },
      { id: 'inc-photo', label: '1 passport-size photograph of applicant' },
      { id: 'inc-proof', label: 'Salary slip, ITR, or Patwari/MC income self-declaration' },
      { id: 'inc-residence', label: 'Residence proof (Ration Card / Voter ID / Electricity Bill)' },
      { id: 'inc-mobile', label: 'Registered mobile number for OTP & SMS updates' },
    ],
  },
  {
    id: 'caste-certificate',
    serviceName: 'Caste / Residence Certificate',
    shortLabel: 'Caste & Residence',
    estimatedTime: '15–20 mins portal filing',
    tip: 'For SC/BC/OBC certificates, a copy of father’s or sibling’s old certificate speeds up approval.',
    documents: [
      { id: 'cr-aadhaar', label: 'Applicant Aadhaar Card' },
      { id: 'cr-photo', label: 'Passport-size photograph' },
      { id: 'cr-family', label: 'Father’s Aadhaar & Caste/Residence certificate (if available)' },
      { id: 'cr-school', label: '10th certificate or school leaving certificate' },
      { id: 'cr-address', label: 'Electricity bill / Voter ID / Jamabandi copy' },
    ],
  },
  {
    id: 'job-form',
    serviceName: 'Govt Job Form (SSC / Punjab / Railway)',
    shortLabel: 'Job Form',
    estimatedTime: '10–15 mins error-free entry',
    tip: 'Send clear scans on WhatsApp beforehand so we resize photo & signature to exact KB limits.',
    documents: [
      { id: 'job-aadhaar', label: 'Aadhaar Card or valid Government ID' },
      { id: 'job-photo', label: 'Recent passport-size photo (light background)' },
      { id: 'job-sign', label: 'Clear signature & left-thumb impression (if required)' },
      { id: 'job-marks', label: '10th, 12th, Graduation & Diploma marksheets/passing years' },
      { id: 'job-cat', label: 'Category certificate (SC/BC/OBC/EWS), if claiming reservation' },
      { id: 'job-contact', label: 'Active email ID & mobile number for admit card alerts' },
    ],
  },
  {
    id: 'aadhaar-update',
    serviceName: 'Aadhaar Update (Address / Print)',
    shortLabel: 'Aadhaar Update',
    estimatedTime: '5–10 mins',
    tip: 'Keep the Aadhaar-linked mobile phone with you to receive the UIDAI OTP instantly.',
    documents: [
      { id: 'aad-copy', label: 'Current Aadhaar Card number or e-Aadhaar copy' },
      { id: 'aad-otp', label: 'Linked mobile phone for OTP verification' },
      {
        id: 'aad-address',
        label: 'Valid address proof (Voter ID, Passport, Bank Passbook, or Gas Bill)',
      },
      { id: 'aad-head', label: 'Head-of-Family document (if updating via HOF method)' },
    ],
  },
];

export const VISIT_TIME_SLOTS = [
  'Morning (9:00 AM – 11:30 AM)',
  'Midday (11:30 AM – 2:00 PM)',
  'Afternoon (2:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 6:00 PM)',
  'Sunday Special (10:00 AM – 6:00 PM)',
] as const;

export const TRUST_HIGHLIGHTS = [
  { label: '7 Days Open', detail: 'Mon–Sun convenience' },
  { label: 'Instant Print & Pickup', detail: 'Zero counter wait' },
  { label: '100% Data Privacy', detail: 'Files cleared post-use' },
  { label: 'Accurate Form Filling', detail: 'Reviewed before submit' },
] as const;
