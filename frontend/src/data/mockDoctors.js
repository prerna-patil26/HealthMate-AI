/**
 * Mock doctors, hospitals, cities, and specialties data.
 * Will be replaced with real provider directory in Phase 9.
 */

// ---------- Cities ----------

export const CITIES = [
  { id: 'all', label: 'All cities' },
  { id: 'mumbai', label: 'Mumbai' },
  { id: 'delhi', label: 'Delhi' },
  { id: 'bangalore', label: 'Bangalore' },
];

// ---------- Specialties ----------

export const SPECIALTIES = [
  { id: 'all', label: 'All specialties' },
  { id: 'cardiologist', label: 'Cardiologist' },
  { id: 'general-physician', label: 'General Physician' },
  { id: 'dermatologist', label: 'Dermatologist' },
  { id: 'pediatrician', label: 'Pediatrician' },
  { id: 'gynecologist', label: 'Gynecologist' },
  { id: 'orthopedic', label: 'Orthopedic Surgeon' },
  { id: 'neurologist', label: 'Neurologist' },
];

// ---------- Hospitals ----------

export const MOCK_HOSPITALS = [
  {
    id: 'apollo-mumbai',
    name: 'Apollo Hospital',
    type: 'Multi-specialty hospital',
    city: 'mumbai',
    cityLabel: 'Mumbai',
    address: 'Plot 13, CIDCO, Navi Mumbai, Maharashtra 400614',
    phone: '+91 22 3355 3355',
    website: 'https://www.apollohospitals.com',
    departments: [
      'Cardiology',
      'Neurology',
      'Orthopedics',
      'Oncology',
      'Emergency',
    ],
    beds: 500,
    established: 1988,
    description:
      'One of India\u2019s leading multi-specialty hospitals, offering advanced cardiac, neuro, and orthopedic care with 24/7 emergency services.',
  },
  {
    id: 'skin-care-delhi',
    name: 'Skin Care Center',
    type: 'Specialty clinic',
    city: 'delhi',
    cityLabel: 'Delhi',
    address: 'A-12, Vasant Vihar, New Delhi 110057',
    phone: '+91 11 4321 6789',
    website: 'https://skincarecenter.in',
    departments: ['Dermatology', 'Cosmetology', 'Trichology'],
    beds: 20,
    established: 2010,
    description:
      'A specialized dermatology clinic in South Delhi offering medical and cosmetic skin treatments under senior dermatologists.',
  },
  {
    id: 'rainbow-bangalore',
    name: 'Rainbow Children\u2019s Hospital',
    type: 'Pediatric hospital',
    city: 'bangalore',
    cityLabel: 'Bangalore',
    address: 'Marathahalli, Outer Ring Road, Bangalore 560037',
    phone: '+91 80 4111 8888',
    website: 'https://rainbowhospitals.in',
    departments: ['Pediatrics', 'Neonatology', 'Pediatric Surgery'],
    beds: 150,
    established: 2005,
    description:
      'Dedicated to the health of children and newborns, with a Level III NICU, pediatric surgery, and child-friendly facilities.',
  },
  {
    id: 'max-delhi',
    name: 'Max Hospital',
    type: 'Multi-specialty hospital',
    city: 'delhi',
    cityLabel: 'Delhi',
    address: '1, Press Enclave Road, Saket, New Delhi 110017',
    phone: '+91 11 2651 5050',
    website: 'https://maxhealthcare.in',
    departments: [
      'Cardiology',
      'Neurology',
      'Orthopedics',
      'Oncology',
      'Gastroenterology',
      'Emergency',
    ],
    beds: 500,
    established: 2001,
    description:
      'A leading multi-specialty hospital in South Delhi with world-class infrastructure and 24/7 critical care.',
  },
  {
    id: 'kokilaben-mumbai',
    name: 'Kokilaben Clinic',
    type: 'General clinic',
    city: 'mumbai',
    cityLabel: 'Mumbai',
    address: '14, Linking Road, Bandra West, Mumbai 400050',
    phone: '+91 22 6122 4455',
    website: 'https://kokilabenclinic.in',
    departments: ['Family Medicine', 'Diagnostics', 'Vaccinations'],
    beds: 10,
    established: 2015,
    description:
      'A family-focused clinic in Bandra offering general consultations, routine check-ups, and diagnostics.',
  },
];

// ---------- Doctors ----------

export const MOCK_DOCTORS = [
  {
    id: 'dr-priya-sharma',
    name: 'Dr. Priya Sharma',
    specialty: 'cardiologist',
    specialtyLabel: 'Cardiologist',
    hospitalId: 'apollo-mumbai',
    hospitalName: 'Apollo Hospital',
    city: 'mumbai',
    cityLabel: 'Mumbai',
    experience: 15,
    rating: 4.8,
    reviewCount: 240,
    bio: 'Dr. Sharma is a senior cardiologist with 15+ years of experience treating patients with heart conditions. She specializes in preventive cardiology and heart failure management, and has published research on early cardiac intervention.',
    specialties: [
      'Interventional cardiology',
      'Heart failure management',
      'Preventive cardiology',
    ],
    education: [
      'MBBS, KEM Hospital, Mumbai',
      'MD Cardiology, AIIMS Delhi',
      'Fellowship in Interventional Cardiology, Cleveland Clinic',
    ],
    phone: '+91 22 3355 3355',
    website: 'https://www.apollohospitals.com',
  },
  {
    id: 'dr-rajesh-patel',
    name: 'Dr. Rajesh Patel',
    specialty: 'general-physician',
    specialtyLabel: 'General Physician',
    hospitalId: 'kokilaben-mumbai',
    hospitalName: 'Kokilaben Clinic',
    city: 'mumbai',
    cityLabel: 'Mumbai',
    experience: 12,
    rating: 4.6,
    reviewCount: 180,
    bio: 'Dr. Patel is a general physician with a focus on preventive care and managing chronic conditions like diabetes and hypertension. He believes in patient education and lifestyle-based interventions.',
    specialties: [
      'Preventive healthcare',
      'Diabetes management',
      'Hypertension management',
    ],
    education: [
      'MBBS, Grant Medical College, Mumbai',
      'MD Internal Medicine, KEM Hospital',
    ],
    phone: '+91 22 6122 4455',
    website: 'https://kokilabenclinic.in',
  },
  {
    id: 'dr-anjali-mehta',
    name: 'Dr. Anjali Mehta',
    specialty: 'dermatologist',
    specialtyLabel: 'Dermatologist',
    hospitalId: 'skin-care-delhi',
    hospitalName: 'Skin Care Center',
    city: 'delhi',
    cityLabel: 'Delhi',
    experience: 10,
    rating: 4.9,
    reviewCount: 320,
    bio: 'Dr. Mehta is a dermatologist with special interest in acne treatment, pigmentation disorders, and hair loss. She has trained extensively in both medical and cosmetic dermatology.',
    specialties: [
      'Acne and scar treatment',
      'Pigmentation disorders',
      'Hair loss treatment',
      'Cosmetic dermatology',
    ],
    education: [
      'MBBS, Maulana Azad Medical College, Delhi',
      'MD Dermatology, AIIMS Delhi',
      'Fellowship in Cosmetic Dermatology, Singapore',
    ],
    phone: '+91 11 4321 6789',
    website: 'https://skincarecenter.in',
  },
  {
    id: 'dr-vikram-rao',
    name: 'Dr. Vikram Rao',
    specialty: 'pediatrician',
    specialtyLabel: 'Pediatrician',
    hospitalId: 'rainbow-bangalore',
    hospitalName: 'Rainbow Children\u2019s Hospital',
    city: 'bangalore',
    cityLabel: 'Bangalore',
    experience: 14,
    rating: 4.7,
    reviewCount: 210,
    bio: 'Dr. Rao is a pediatrician with 14 years of experience in newborn and child care. He is known for his calm approach with anxious parents and his expertise in childhood vaccination.',
    specialties: [
      'Newborn care',
      'Childhood vaccination',
      'Growth and development',
    ],
    education: [
      'MBBS, Bangalore Medical College',
      'MD Pediatrics, St. John\u2019s Medical College, Bangalore',
    ],
    phone: '+91 80 4111 8888',
    website: 'https://rainbowhospitals.in',
  },
  {
    id: 'dr-meera-iyer',
    name: 'Dr. Meera Iyer',
    specialty: 'gynecologist',
    specialtyLabel: 'Gynecologist',
    hospitalId: 'apollo-mumbai',
    hospitalName: 'Apollo Hospital',
    city: 'mumbai',
    cityLabel: 'Mumbai',
    experience: 16,
    rating: 4.8,
    reviewCount: 290,
    bio: 'Dr. Iyer is an obstetrician and gynecologist with 16 years of experience. She specializes in high-risk pregnancies and minimally invasive gynecological surgery.',
    specialties: [
      'High-risk pregnancy',
      'Minimally invasive gynecology',
      'Infertility care',
    ],
    education: [
      'MBBS, Seth GS Medical College, Mumbai',
      'MS Obstetrics & Gynaecology, KEM Hospital',
    ],
    phone: '+91 22 3355 3355',
    website: 'https://www.apollohospitals.com',
  },
  {
    id: 'dr-arun-kapoor',
    name: 'Dr. Arun Kapoor',
    specialty: 'orthopedic',
    specialtyLabel: 'Orthopedic Surgeon',
    hospitalId: 'max-delhi',
    hospitalName: 'Max Hospital',
    city: 'delhi',
    cityLabel: 'Delhi',
    experience: 18,
    rating: 4.5,
    reviewCount: 195,
    bio: 'Dr. Kapoor is an orthopedic surgeon specializing in joint replacement and sports injuries. He has performed over 2,000 joint replacement surgeries and works with athletes at various levels.',
    specialties: [
      'Joint replacement surgery',
      'Sports injuries',
      'Arthroscopy',
      'Spine surgery',
    ],
    education: [
      'MBBS, All India Institute of Medical Sciences, Delhi',
      'MS Orthopedics, AIIMS Delhi',
      'Fellowship in Arthroplasty, UK',
    ],
    phone: '+91 11 2651 5050',
    website: 'https://maxhealthcare.in',
  },
  {
    id: 'dr-kavita-singh',
    name: 'Dr. Kavita Singh',
    specialty: 'neurologist',
    specialtyLabel: 'Neurologist',
    hospitalId: 'max-delhi',
    hospitalName: 'Max Hospital',
    city: 'delhi',
    cityLabel: 'Delhi',
    experience: 13,
    rating: 4.9,
    reviewCount: 185,
    bio: 'Dr. Singh is a neurologist specializing in epilepsy, stroke care, and headache disorders. She is actively involved in stroke awareness programs across Delhi.',
    specialties: [
      'Epilepsy management',
      'Stroke care',
      'Headache and migraine',
    ],
    education: [
      'MBBS, Lady Hardinge Medical College, Delhi',
      'DM Neurology, AIIMS Delhi',
    ],
    phone: '+91 11 2651 5050',
    website: 'https://maxhealthcare.in',
  },
  {
    id: 'dr-sanjay-verma',
    name: 'Dr. Sanjay Verma',
    specialty: 'general-physician',
    specialtyLabel: 'General Physician',
    hospitalId: 'max-delhi',
    hospitalName: 'Max Hospital',
    city: 'delhi',
    cityLabel: 'Delhi',
    experience: 9,
    rating: 4.4,
    reviewCount: 120,
    bio: 'Dr. Verma is a general physician with a strong focus on adult primary care, wellness, and managing lifestyle-related conditions through evidence-based medicine.',
    specialties: [
      'Adult primary care',
      'Lifestyle conditions',
      'Preventive check-ups',
    ],
    education: [
      'MBBS, University College of Medical Sciences, Delhi',
      'MD Internal Medicine, Sir Ganga Ram Hospital',
    ],
    phone: '+91 11 2651 5050',
    website: 'https://maxhealthcare.in',
  },
];

// ---------- Helpers ----------

/**
 * Filter doctors by name, specialty, hospital.
 */
export function searchDoctors(query) {
  if (!query || !query.trim()) return MOCK_DOCTORS;
  const q = query.toLowerCase().trim();
  return MOCK_DOCTORS.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.specialtyLabel.toLowerCase().includes(q) ||
      d.hospitalName.toLowerCase().includes(q) ||
      d.cityLabel.toLowerCase().includes(q)
  );
}

/**
 * Filter by city ID.
 */
export function filterByCity(doctors, cityId) {
  if (!cityId || cityId === 'all') return doctors;
  return doctors.filter((d) => d.city === cityId);
}

/**
 * Filter by specialty ID.
 */
export function filterBySpecialty(doctors, specialtyId) {
  if (!specialtyId || specialtyId === 'all') return doctors;
  return doctors.filter((d) => d.specialty === specialtyId);
}

/**
 * Get a doctor by ID.
 */
export function getDoctorById(id) {
  return MOCK_DOCTORS.find((d) => d.id === id) || null;
}

/**
 * Get a hospital by ID.
 */
export function getHospitalById(id) {
  return MOCK_HOSPITALS.find((h) => h.id === id) || null;
}

/**
 * Get doctors by hospital ID.
 */
export function getDoctorsByHospital(hospitalId) {
  return MOCK_DOCTORS.filter((d) => d.hospitalId === hospitalId);
}