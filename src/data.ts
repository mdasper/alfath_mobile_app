// Real academy content from alfathonlinetutorings.in.
// Student, schedule, progress, assignments, results and notices below are
// PREVIEW SAMPLE DATA — replace with real backend data later.
export const academy = {
  name: 'Alfath Online Tutoring Private Limited',
  shortName: 'Alfath Online Tutoring',
  tagline: 'Empowering Students Through Quality Education',
  grades: 'Grade 4–12',
  boards: ['CBSE', 'TN State Board', 'ICSE', 'IGCSE (O & A Levels)'],
  subjects: ['Maths', 'Sciences', 'Social Science', 'Commerce', 'Languages', 'Skills'],
  languages: ['Tamil', 'Arabic', 'Hindi', 'French'],
  phone: '+91 86107 78845',
  phoneHref: 'tel:+918610778845',
  whatsappHref: 'https://wa.me/918610778845',
  email: 'alfathonlinetutoring@gmail.com',
  emailHref: 'mailto:alfathonlinetutoring@gmail.com',
  website: 'https://www.alfathonlinetutorings.in/',
  approach: 'Structured, personalised one-to-one online tutoring with a free demo class.',
};

// Real programmes and fees published on the website.
export const programmes = [
  { id: 'abacus', name: 'Abacus', detail: 'Levels 1–10', price: '₹2,000 / level', color: '#D9962B' },
  { id: 'vedic-maths', name: 'Vedic Maths', detail: 'Fast mental maths techniques', price: 'Ask on WhatsApp', color: '#2B2118' },
  { id: 'spoken-english', name: 'Spoken English', detail: '3-month course', price: '₹5,999', color: '#B7791F' },
  { id: 'english-grammar', name: 'English Grammar', detail: '2-month course', price: '₹4,999', color: '#7A4E0E' },
  { id: 'neet-jee-foundation', name: 'NEET / JEE Foundation', detail: '4-month foundation course', price: '₹8,999', color: '#8C4A12' },
];

// Sample enrolled student (preview only).
export const student={name:'Aisha Rahman (sample)',className:'Grade 10',board:'CBSE'};
export const courses=[
 {id:'maths',subject:'Maths',teacher:'Your tutor (sample)',progress:78,next:'Today · 5:00 PM',lessons:'Algebra · Chapter 4',color:'#D9962B'},
 {id:'science',subject:'Sciences',teacher:'Your tutor (sample)',progress:64,next:'Tomorrow · 6:00 PM',lessons:'Light · Chapter 9',color:'#2B2118'},
 {id:'english',subject:'English',teacher:'Your tutor (sample)',progress:86,next:'Fri · 4:30 PM',lessons:'Grammar · Tenses',color:'#B7791F'},
 {id:'social',subject:'Social Science',teacher:'Your tutor (sample)',progress:52,next:'Sat · 10:00 AM',lessons:'History · Chapter 2',color:'#7A4E0E'}];
export const schedule=[['Mon','Maths','5:00–6:00 PM'],['Tue','Sciences','6:00–7:00 PM'],['Wed','English','4:30–5:30 PM'],['Thu','Maths','5:00–6:00 PM'],['Fri','English','4:30–5:30 PM'],['Sat','Social Science','10:00–11:00 AM']];
export const assignments=[['Maths worksheet 12','Maths','Due tomorrow',false],['Light diagram notes','Sciences','Due Friday',false],['Essay: My goal','English','Submitted',true]];
export const results=[['Maths',92],['English',88],['Sciences',84],['Social Science',79]];
export const notices=[['Free demo class','New students can book a free demo class on WhatsApp.'],['Monthly test','Unit test starts next Monday. Portions shared in class.'],['Parent meeting','Monthly progress meeting this Sunday, 11 AM.']];

// ---- Role preview sample data (Admin / Staff) ----
export const adminStats = [
  ['Students', '248', 'students'], ['Fees collected', '₹3.84L', 'wallet'],
  ['Active courses', '36', 'courses'], ['Staff', '18', 'staff'],
] as const;
export const sampleStudents = [
  ['Aisha Rahman', 'Grade 10 · CBSE', 'Maths, Sciences'],
  ['Mohammed Faiz', 'Grade 8 · TN State Board', 'Maths, English'],
  ['Priya Nair', 'Grade 12 · CBSE', 'NEET Foundation'],
  ['Arun Kumar', 'Grade 6 · ICSE', 'Abacus Level 4'],
] as const;
export const sampleStaff = [
  ['Tutor — Maths', 'Grade 9–12 · CBSE', '24 students'],
  ['Tutor — Sciences', 'Grade 8–10 · ICSE', '19 students'],
  ['Tutor — English', 'Spoken English · Grammar', '31 students'],
] as const;
export const feeRows = [
  ['Spoken English batch', '₹5,999 × 12', 'Collected'],
  ['Abacus Level 4', '₹2,000 × 18', 'Collected'],
  ['NEET Foundation', '₹8,999 × 9', '3 pending'],
] as const;
export const staffClasses = [
  ['Maths · Grade 10', 'Today · 5:00–6:00 PM', 'Algebra · Chapter 4'],
  ['Maths · Grade 9', 'Today · 6:30–7:30 PM', 'Triangles'],
  ['Abacus Level 4', 'Tomorrow · 4:00–5:00 PM', 'Speed practice'],
] as const;
