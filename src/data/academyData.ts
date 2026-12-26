export type CourseCategory = 'all' | 'middle' | 'secondary' | 'senior' | 'foundation';

export interface BatchSlot {
  id: string;
  label: string;
  days: string;
  time: string;
  seatsLeft: number;
}

export interface CourseItem {
  id: string;
  title: string;
  classLabel: string;
  category: Exclude<CourseCategory, 'all'>;
  boards: string;
  subjects: string[];
  monthlyFee: number;
  quarterlyFee: number;
  batchSize: number;
  hoursPerWeek: string;
  summary: string;
  highlights: string[];
  batches: BatchSlot[];
}

export interface FacultyMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  qualifications: string;
  experience: string;
  subjects: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  type: 'student' | 'parent';
  name: string;
  meta: string;
  outcome: string;
  quote: string;
  year: string;
}

export interface ResultStat {
  id: string;
  value: string;
  label: string;
  context: string;
}

export const ACADEMY_INFO = {
  name: 'Achieve Academy',
  shortName: 'Achieve',
  city: 'Lucknow',
  area: 'Gomti Nagar',
  addressLine1: 'B-24, First Floor, Vibhuti Khand',
  addressLine2: 'Near Lohia Park Gate 2, Gomti Nagar, Lucknow 226010',
  phoneDisplay: '+91 98765 43210',
  phoneTel: '+919876543210',
  whatsappNumber: '919876543210',
  email: 'admissions@achieveacademy.in',
  officeHours: 'Mon – Sat · 8:00 AM to 8:00 PM',
  sundayNote: 'Sunday: Weekly Tests (9:00 AM – 11:30 AM)',
  heroImage: '/src/assets/images/hero_classroom_1798267978005.jpg',
  teacherImage: '/src/assets/images/teacher_ananya_1798267978159.jpg',
  studyGroupImage: '/src/assets/images/study_group_1798267978732.jpg',
  campusImage: '/src/assets/images/campus_desk_1798267978532.jpg',
};

export const HERO_METRICS: ResultStat[] = [
  {
    id: 'batch-cap',
    value: '15 Max',
    label: 'Students per batch',
    context: 'Individual desk check & doubt clearing',
  },
  {
    id: 'board-score',
    value: '94%',
    label: 'Scored 85%+ in boards',
    context: 'Class 10 & 12 batch, 2025–26',
  },
  {
    id: 'experience',
    value: '9+ yrs',
    label: 'Classroom teaching',
    context: 'CBSE, ICSE & State Boards',
  },
  {
    id: 'demo-class',
    value: 'Free',
    label: 'First demo session',
    context: 'No advance fee or registration cost',
  },
];

export const COURSE_CATEGORIES: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Classes' },
  { id: 'middle', label: 'Class 6–8' },
  { id: 'secondary', label: 'Class 9–10' },
  { id: 'senior', label: 'Class 11–12' },
  { id: 'foundation', label: 'Foundation' },
];

export const COURSES: CourseItem[] = [
  {
    id: 'class-6-8-core',
    title: 'Middle School Core Batch',
    classLabel: 'Class 6, 7 & 8',
    category: 'middle',
    boards: 'CBSE & ICSE',
    subjects: ['Mathematics', 'Science', 'English Grammar'],
    monthlyFee: 1800,
    quarterlyFee: 4800,
    batchSize: 15,
    hoursPerWeek: '6 hrs / week',
    summary:
      'Strong fundamentals in arithmetic, algebra basics, science concepts, and neat written presentation before high school begins.',
    highlights: [
      'Daily homework supervision & concept recap',
      'Printed chapter-wise practice worksheets',
      'Monthly parent update sent on WhatsApp',
    ],
    batches: [
      { id: '68-mwf-330', label: 'Afternoon A', days: 'Mon · Wed · Fri', time: '3:30 PM – 5:30 PM', seatsLeft: 4 },
      { id: '68-tts-400', label: 'Evening B', days: 'Tue · Thu · Sat', time: '4:00 PM – 6:00 PM', seatsLeft: 2 },
    ],
  },
  {
    id: 'class-9-maths-sci',
    title: 'Class 9 Mastery Programme',
    classLabel: 'Class 9',
    category: 'secondary',
    boards: 'CBSE & ICSE',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
    monthlyFee: 2400,
    quarterlyFee: 6500,
    batchSize: 15,
    hoursPerWeek: '7.5 hrs / week',
    summary:
      'Bridges the gap from middle school to board-level reasoning with structured numerical practice and diagram accuracy.',
    highlights: [
      'NCERT + Exemplar step-by-step problem sets',
      'Fortnightly chapter tests with marked sheets',
      'Extra Friday doubt clinic before school exams',
    ],
    batches: [
      { id: '9-mwf-530', label: 'Evening A', days: 'Mon · Wed · Fri', time: '5:30 PM – 7:30 PM', seatsLeft: 3 },
      { id: '9-tts-600', label: 'Evening B', days: 'Tue · Thu · Sat', time: '6:00 PM – 8:00 PM', seatsLeft: 5 },
    ],
  },
  {
    id: 'class-10-board',
    title: 'Class 10 Board Excellence',
    classLabel: 'Class 10',
    category: 'secondary',
    boards: 'CBSE & ICSE',
    subjects: ['Mathematics (Std/Basic)', 'Science (PCM/Bio)'],
    monthlyFee: 2800,
    quarterlyFee: 7600,
    batchSize: 14,
    hoursPerWeek: '9 hrs / week',
    summary:
      'Our flagship board preparation batch covering full syllabus completion by November followed by 10 timed mock board papers.',
    highlights: [
      '10-year previous board paper solving drills',
      '1-on-1 answer sheet review & step-marking tips',
      'Weekly Sunday test + instant parent report',
    ],
    batches: [
      { id: '10-mwf-400', label: 'Batch A', days: 'Mon · Wed · Fri', time: '4:00 PM – 6:00 PM', seatsLeft: 2 },
      { id: '10-tts-430', label: 'Batch B', days: 'Tue · Thu · Sat', time: '4:30 PM – 6:30 PM', seatsLeft: 4 },
      { id: '10-morning', label: 'Morning Batch', days: 'Mon · Wed · Fri', time: '6:30 AM – 8:00 AM', seatsLeft: 3 },
    ],
  },
  {
    id: 'class-11-12-pcm',
    title: 'Senior Secondary Mathematics & Physics',
    classLabel: 'Class 11 & 12',
    category: 'senior',
    boards: 'CBSE & ISC',
    subjects: ['Core Mathematics', 'Physics'],
    monthlyFee: 3600,
    quarterlyFee: 9800,
    batchSize: 12,
    hoursPerWeek: '10 hrs / week',
    summary:
      'Deep conceptual coverage of calculus, vectors, mechanics, and electromagnetism for high board scores and entrance readiness.',
    highlights: [
      'Derivation mastery & numerical speed sheets',
      'Separate Class 11 and Class 12 topic tracks',
      'Dedicated doubt hour every Saturday evening',
    ],
    batches: [
      { id: '1112-mwf-600', label: 'Class 12 Track', days: 'Mon · Wed · Fri', time: '6:00 PM – 8:00 PM', seatsLeft: 2 },
      { id: '1112-tts-615', label: 'Class 11 Track', days: 'Tue · Thu · Sat', time: '6:15 PM – 8:15 PM', seatsLeft: 4 },
    ],
  },
  {
    id: 'class-11-12-bio-chem',
    title: 'Senior Secondary Chemistry & Biology',
    classLabel: 'Class 11 & 12',
    category: 'senior',
    boards: 'CBSE & ISC',
    subjects: ['Chemistry', 'Biology'],
    monthlyFee: 3400,
    quarterlyFee: 9200,
    batchSize: 12,
    hoursPerWeek: '9 hrs / week',
    summary:
      'Line-by-line NCERT clarity, organic reaction flowcharts, and high-yield diagram drills tailored for boards and NEET basics.',
    highlights: [
      'Organic chemistry mechanism summary notes',
      'NCERT assertion-reasoning & case-study tests',
      'Practical viva & project file guidance included',
    ],
    batches: [
      { id: 'bc-tts-400', label: 'Afternoon Batch', days: 'Tue · Thu · Sat', time: '4:00 PM – 6:00 PM', seatsLeft: 3 },
      { id: 'bc-mwf-415', label: 'Evening Batch', days: 'Mon · Wed · Fri', time: '4:15 PM – 6:15 PM', seatsLeft: 5 },
    ],
  },
  {
    id: 'foundation-jee-neet',
    title: 'JEE / NEET & Olympiad Foundation',
    classLabel: 'Class 8, 9 & 10',
    category: 'foundation',
    boards: 'All Boards',
    subjects: ['Logical Aptitude', 'Advanced Maths', 'Core Science'],
    monthlyFee: 3200,
    quarterlyFee: 8700,
    batchSize: 12,
    hoursPerWeek: '6 hrs / week',
    summary:
      'Weekend and evening problem-solving programme designed to build analytical speed for NTSE, SOF Olympiads, and future JEE/NEET.',
    highlights: [
      'Application-based MCQ & assertion drills',
      'Individual speed & accuracy error logbook',
      'Seamless alignment with ongoing school syllabus',
    ],
    batches: [
      { id: 'fnd-wknd', label: 'Weekend Batch', days: 'Sat & Sun', time: '10:30 AM – 1:30 PM', seatsLeft: 3 },
      { id: 'fnd-tts', label: 'Weekday Evening', days: 'Tue & Thu', time: '6:00 PM – 8:00 PM', seatsLeft: 4 },
    ],
  },
];

export const TEACHING_PRINCIPLES = [
  {
    index: '01',
    title: 'Concept clarity before formulas',
    description:
      'Students learn why a theorem or reaction works in plain language first, so unfamiliar board questions never cause panic.',
  },
  {
    index: '02',
    title: 'Weekly Sunday tests & WhatsApp reports',
    description:
      'Every Sunday includes a 45-minute topic test. Graded marks, attendance, and one actionable improvement tip reach parents by Monday.',
  },
  {
    index: '03',
    title: 'Unrushed doubt-clearing hour',
    description:
      'Because batches are capped at 15 students, shy learners ask questions freely during class or stay back for our dedicated Friday clinic.',
  },
];

export const SUPPORT_FACULTY: FacultyMember[] = [
  {
    id: 'rohit-verma',
    name: 'Rohit Verma',
    initials: 'RV',
    role: 'Senior Physics Faculty',
    qualifications: 'B.Tech (NIT Allahabad)',
    experience: '7 years experience',
    subjects: 'Class 11–12 Physics & Foundation',
    note: 'Known for turning tough mechanics and electrostatics numericals into intuitive visual steps.',
  },
  {
    id: 'meera-kulkarni',
    name: 'Dr. Meera Tiwari',
    initials: 'MT',
    role: 'Chemistry & Biology Mentor',
    qualifications: 'M.Sc. Chemistry, Ph.D.',
    experience: '8 years experience',
    subjects: 'Class 9–12 Chemistry & Biology',
    note: 'Focuses on NCERT precision, organic reaction maps, and neat high-scoring board diagrams.',
  },
];

export const RESULTS_SUMMARY: ResultStat[] = [
  { id: 'r1', value: '98/100', label: 'Highest Class 10 Maths', context: 'CBSE Board 2026' },
  { id: 'r2', value: '96/100', label: 'Highest Class 12 Physics', context: 'CBSE Board 2026' },
  { id: 'r3', value: '38', label: 'Students scored 90%+', context: 'Across 2025–26 batches' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    type: 'student',
    name: 'Aarav Mishra',
    meta: 'Class 10 · CBSE (City Montessori School)',
    outcome: '68% → 93% in Maths',
    quote:
      'I used to leave geometry proofs blank in school tests. Here we practised every step on the board and wrote 10 timed mock papers before February. In the final boards, Maths became my highest-scoring subject.',
    year: 'Batch of 2026',
  },
  {
    id: 't2',
    type: 'parent',
    name: 'Sunita & Rajesh Gupta',
    meta: 'Parents of Diya Gupta · Class 12',
    outcome: '94.6% Board Aggregate',
    quote:
      'What gave us complete peace of mind was the Monday WhatsApp report. We never had to guess how Diya was performing or whether she skipped a test. Ananya ma’am even called us personally before pre-boards.',
    year: 'Batch of 2026',
  },
  {
    id: 't3',
    type: 'student',
    name: 'Ishita Srivastava',
    meta: 'Class 12 · ISC (Loreto Convent)',
    outcome: '74% → 95% in Chemistry',
    quote:
      'Organic chemistry felt impossible until Meera ma’am gave us her two-page conversion maps. The small batch meant I could actually ask silly doubts without feeling judged in front of 60 students.',
    year: 'Batch of 2026',
  },
  {
    id: 't4',
    type: 'parent',
    name: 'Alok Pandey',
    meta: 'Parent of Kartik Pandey · Class 9',
    outcome: 'Ranked Top 3 in Section',
    quote:
      'Earlier Kartik hated studying Science and avoided homework. Within two months of joining the Tue–Thu–Sat batch, his notebook organization and confidence in school unit tests changed completely.',
    year: 'Current Parent',
  },
];

export const formatINR = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export function buildWhatsAppMessage(payload: {
  studentName: string;
  phone: string;
  courseTitle: string;
  classLabel: string;
  batchTiming: string;
  mode: 'Offline Classroom' | 'Online Live';
  note: string;
}): string {
  const lines = [
    `Namaste ${ACADEMY_INFO.name}!`,
    'Mujhe Free Demo Class book karni hai.',
    '',
    `Student Name: ${payload.studentName.trim()}`,
    `Phone: +91 ${payload.phone.trim()}`,
    `Course: ${payload.courseTitle} (${payload.classLabel})`,
    `Preferred Batch: ${payload.batchTiming}`,
    `Mode: ${payload.mode}`,
  ];
  if (payload.note.trim()) {
    lines.push(`Note: ${payload.note.trim()}`);
  }
  lines.push('', 'Please confirm the available slot. Thank you!');
  return lines.join('\n');
}
