export type ModuleKey =
  | 'dashboard'
  | 'curriculum'
  | 'videos'
  | 'assessments'
  | 'students'
  | 'rewards'
  | 'audit';

export type BoardCode = 'CBSE' | 'ICSE' | 'OTHER';
export type LanguageCode = 'en' | 'hi';
export type ContentStatus = 'PUBLISHED' | 'DRAFT' | 'SCHEDULED' | 'ARCHIVED';
export type MediaState = 'READY' | 'PROCESSING' | 'UPLOADING' | 'FAILED';
export type OrderStatus = 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface KpiItem {
  label: string;
  value: string;
  delta: string;
  tone?: 'positive' | 'warning' | 'danger' | 'neutral';
}

export interface CurriculumItem {
  id: string;
  board: BoardCode;
  studentClass: number;
  subject: string;
  language: LanguageCode;
  chapterTitle: string;
  lessonsCount: number;
  freeLessons: number;
  status: ContentStatus;
  updatedAt: string;
}

export interface VideoJob {
  id: string;
  chapterId?: string;
  title: string;
  lessonTitle?: string;
  board: BoardCode;
  studentClass: number;
  subject?: string;
  language?: LanguageCode;
  provider: string;
  duration: string;
  resolution: string;
  state: MediaState;
  updatedAt: string;
  isFree?: boolean;
  fileName?: string;
  playbackUrl?: string;
}

export interface QuestionItem {
  id: string;
  assessmentTitle: string;
  subject: string;
  studentClass: number;
  board: BoardCode;
  prompt: string;
  correctOption: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  passingPct: number;
  status: ContentStatus;
}

export interface StudentRecord {
  id: string;
  fullName: string;
  phoneNumber: string;
  studentClass: number;
  board: BoardCode;
  language: LanguageCode;
  guardianName: string;
  guardianPhone: string;
  lessonsCompleted: number;
  testsPassed: number;
  pointsBalance: number;
  status: 'Active' | 'Pending Onboarding' | 'Inactive';
}

export interface RewardProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  pointPrice: number;
  stock: number;
  isActive: boolean;
}

export interface RewardOrder {
  id: string;
  studentName: string;
  studentClass: number;
  productName: string;
  sku: string;
  pointsPaid: number;
  city: string;
  status: OrderStatus;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  resource: string;
  ip: string;
  severity: 'Info' | 'Warning' | 'Critical';
}

export interface RoleDefinition {
  role: string;
  usersCount: number;
  description: string;
  permissions: string[];
}

export const MODULE_META: Record<ModuleKey, { label: string; subtitle: string }> = {
  dashboard: {
    label: 'Dashboard',
    subtitle: 'EduSpark Operations & Content Overview',
  },
  curriculum: {
    label: 'Curriculum (5–12)',
    subtitle: 'Manage Boards, Classes, Subjects, Chapters & Lessons',
  },
  videos: {
    label: 'Video Pipeline',
    subtitle: 'Monitor HLS transcoding jobs, providers & playback readiness',
  },
  assessments: {
    label: 'Question Bank',
    subtitle: 'Manage chapter assessments, MCQs, difficulty & passing criteria',
  },
  students: {
    label: 'Students & Guardians',
    subtitle: 'Student profiles, onboarding status, progress & points balance',
  },
  rewards: {
    label: 'Rewards & Orders',
    subtitle: 'Manage reward catalog inventory & physical shipment fulfillment',
  },
  audit: {
    label: 'Audit & Roles',
    subtitle: 'Track privileged admin actions & role-based access control',
  },
};

export const DASHBOARD_KPIS: KpiItem[] = [
  { label: 'Active Students (5–12)', value: '12,480', delta: '+8.2% this week', tone: 'positive' },
  { label: 'Published Lessons', value: '1,420', delta: '94% video READY', tone: 'positive' },
  { label: 'Tests Passed Today', value: '3,190', delta: '78% avg pass rate', tone: 'positive' },
  { label: 'Pending Shipments', value: '46', delta: '12 dispatched today', tone: 'warning' },
];

export const INITIAL_CURRICULUM: CurriculumItem[] = [
  {
    id: 'CUR-101',
    board: 'CBSE',
    studentClass: 6,
    subject: 'Mathematics',
    language: 'en',
    chapterTitle: 'Whole Numbers',
    lessonsCount: 8,
    freeLessons: 2,
    status: 'PUBLISHED',
    updatedAt: '2026-12-22',
  },
  {
    id: 'CUR-102',
    board: 'CBSE',
    studentClass: 6,
    subject: 'Mathematics',
    language: 'hi',
    chapterTitle: 'पूर्ण संख्याएँ (Whole Numbers)',
    lessonsCount: 8,
    freeLessons: 2,
    status: 'PUBLISHED',
    updatedAt: '2026-12-21',
  },
  {
    id: 'CUR-103',
    board: 'CBSE',
    studentClass: 8,
    subject: 'Science',
    language: 'en',
    chapterTitle: 'Force & Pressure',
    lessonsCount: 10,
    freeLessons: 1,
    status: 'PUBLISHED',
    updatedAt: '2026-12-20',
  },
  {
    id: 'CUR-104',
    board: 'ICSE',
    studentClass: 9,
    subject: 'Physics',
    language: 'en',
    chapterTitle: 'Laws of Motion',
    lessonsCount: 12,
    freeLessons: 2,
    status: 'SCHEDULED',
    updatedAt: '2026-12-23',
  },
  {
    id: 'CUR-105',
    board: 'CBSE',
    studentClass: 10,
    subject: 'Mathematics',
    language: 'en',
    chapterTitle: 'Quadratic Equations',
    lessonsCount: 14,
    freeLessons: 3,
    status: 'PUBLISHED',
    updatedAt: '2026-12-19',
  },
  {
    id: 'CUR-106',
    board: 'CBSE',
    studentClass: 7,
    subject: 'English',
    language: 'en',
    chapterTitle: 'Active & Passive Voice',
    lessonsCount: 6,
    freeLessons: 1,
    status: 'DRAFT',
    updatedAt: '2026-12-23',
  },
  {
    id: 'CUR-107',
    board: 'OTHER',
    studentClass: 12,
    subject: 'Chemistry',
    language: 'hi',
    chapterTitle: 'Electrochemistry (वैद्युत रसायन)',
    lessonsCount: 11,
    freeLessons: 1,
    status: 'PUBLISHED',
    updatedAt: '2026-12-18',
  },
  {
    id: 'CUR-108',
    board: 'ICSE',
    studentClass: 5,
    subject: 'Environmental Studies',
    language: 'en',
    chapterTitle: 'Our Solar System',
    lessonsCount: 7,
    freeLessons: 2,
    status: 'ARCHIVED',
    updatedAt: '2026-12-10',
  },
];

export const INITIAL_VIDEO_JOBS: VideoJob[] = [
  {
    id: 'VID-901',
    title: 'Class 6 Maths • Whole Numbers (Properties on Number Line)',
    board: 'CBSE',
    studentClass: 6,
    provider: 'test-hls',
    duration: '14:20',
    resolution: '1080p HLS',
    state: 'READY',
    updatedAt: '2 mins ago',
  },
  {
    id: 'VID-902',
    title: 'Class 8 Science • Force & Pressure (L1)',
    board: 'CBSE',
    studentClass: 8,
    provider: 'mux-hls',
    duration: '18:05',
    resolution: '720p HLS',
    state: 'PROCESSING',
    updatedAt: '5 mins ago',
  },
  {
    id: 'VID-903',
    title: 'Class 10 Maths • Quadratic Equations (Factorization)',
    board: 'CBSE',
    studentClass: 10,
    provider: 'mux-hls',
    duration: '22:10',
    resolution: 'Pending',
    state: 'UPLOADING',
    updatedAt: '8 mins ago',
  },
  {
    id: 'VID-904',
    title: 'Class 7 English • Active & Passive Voice',
    board: 'CBSE',
    studentClass: 7,
    provider: 'test-hls',
    duration: '11:40',
    resolution: 'Error: audio track',
    state: 'FAILED',
    updatedAt: '19 mins ago',
  },
  {
    id: 'VID-905',
    title: 'Class 9 Physics • Newton’s Second Law',
    board: 'ICSE',
    studentClass: 9,
    provider: 'mux-hls',
    duration: '16:52',
    resolution: '1080p HLS',
    state: 'READY',
    updatedAt: '1 hour ago',
  },
  {
    id: 'VID-906',
    title: 'Class 12 Chemistry • Nernst Equation (Hindi)',
    board: 'OTHER',
    studentClass: 12,
    provider: 'mux-hls',
    duration: '25:15',
    resolution: '1080p HLS',
    state: 'READY',
    updatedAt: '3 hours ago',
  },
  {
    id: 'VID-907',
    title: 'Class 5 Science • Food & Digestion',
    board: 'ICSE',
    studentClass: 5,
    provider: 'test-hls',
    duration: '09:45',
    resolution: 'Error: timeout',
    state: 'FAILED',
    updatedAt: '4 hours ago',
  },
];

export const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: 'Q-401',
    assessmentTitle: 'Whole Numbers Chapter Test',
    subject: 'Mathematics',
    studentClass: 6,
    board: 'CBSE',
    prompt: 'What is the smallest whole number?',
    correctOption: 'B: 0',
    difficulty: 'Easy',
    passingPct: 60,
    status: 'PUBLISHED',
  },
  {
    id: 'Q-402',
    assessmentTitle: 'Whole Numbers Chapter Test',
    subject: 'Mathematics',
    studentClass: 6,
    board: 'CBSE',
    prompt: 'Which property states that a + b = b + a for whole numbers?',
    correctOption: 'A: Commutative property',
    difficulty: 'Easy',
    passingPct: 60,
    status: 'PUBLISHED',
  },
  {
    id: 'Q-403',
    assessmentTitle: 'Force & Pressure Quiz',
    subject: 'Science',
    studentClass: 8,
    board: 'CBSE',
    prompt: 'What is the SI unit of pressure?',
    correctOption: 'C: Pascal (Pa)',
    difficulty: 'Medium',
    passingPct: 60,
    status: 'PUBLISHED',
  },
  {
    id: 'Q-404',
    assessmentTitle: 'Quadratic Equations Mock',
    subject: 'Mathematics',
    studentClass: 10,
    board: 'CBSE',
    prompt: 'If discriminant D = b² - 4ac < 0, the quadratic equation has:',
    correctOption: 'D: No real roots',
    difficulty: 'Medium',
    passingPct: 65,
    status: 'PUBLISHED',
  },
  {
    id: 'Q-405',
    assessmentTitle: 'Laws of Motion Test',
    subject: 'Physics',
    studentClass: 9,
    board: 'ICSE',
    prompt: 'A 2 kg object accelerates at 3 m/s². What net force acts on it?',
    correctOption: 'B: 6 N',
    difficulty: 'Medium',
    passingPct: 60,
    status: 'SCHEDULED',
  },
  {
    id: 'Q-406',
    assessmentTitle: 'Active & Passive Voice Check',
    subject: 'English',
    studentClass: 7,
    board: 'CBSE',
    prompt: 'Convert to passive: "The chef cooked a delicious meal."',
    correctOption: 'A: A delicious meal was cooked by the chef.',
    difficulty: 'Easy',
    passingPct: 60,
    status: 'DRAFT',
  },
  {
    id: 'Q-407',
    assessmentTitle: 'Electrochemistry Board Prep',
    subject: 'Chemistry',
    studentClass: 12,
    board: 'OTHER',
    prompt: 'At which electrode does oxidation occur in a galvanic cell?',
    correctOption: 'C: Anode',
    difficulty: 'Hard',
    passingPct: 70,
    status: 'PUBLISHED',
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'STU-1001',
    fullName: 'Aarav Sharma',
    phoneNumber: '+91 98765 43210',
    studentClass: 6,
    board: 'CBSE',
    language: 'en',
    guardianName: 'Rajesh Sharma',
    guardianPhone: '+91 98111 22334',
    lessonsCompleted: 28,
    testsPassed: 7,
    pointsBalance: 540,
    status: 'Active',
  },
  {
    id: 'STU-1002',
    fullName: 'Ananya Verma',
    phoneNumber: '+91 91234 56789',
    studentClass: 10,
    board: 'CBSE',
    language: 'hi',
    guardianName: 'Sunita Verma',
    guardianPhone: '+91 99887 66554',
    lessonsCompleted: 64,
    testsPassed: 18,
    pointsBalance: 1225,
    status: 'Active',
  },
  {
    id: 'STU-1003',
    fullName: 'Vihaan Patel',
    phoneNumber: '+91 99001 12233',
    studentClass: 8,
    board: 'ICSE',
    language: 'en',
    guardianName: 'Kiran Patel',
    guardianPhone: '+91 98222 33445',
    lessonsCompleted: 19,
    testsPassed: 5,
    pointsBalance: 310,
    status: 'Active',
  },
  {
    id: 'STU-1004',
    fullName: 'Priya Kumari',
    phoneNumber: '+91 97654 32109',
    studentClass: 12,
    board: 'OTHER',
    language: 'hi',
    guardianName: 'Manoj Kumar',
    guardianPhone: '+91 97654 00011',
    lessonsCompleted: 42,
    testsPassed: 11,
    pointsBalance: 760,
    status: 'Active',
  },
  {
    id: 'STU-1005',
    fullName: 'Kabir Singh',
    phoneNumber: '+91 98989 10101',
    studentClass: 7,
    board: 'CBSE',
    language: 'en',
    guardianName: 'Harpreet Singh',
    guardianPhone: '+91 98989 20202',
    lessonsCompleted: 0,
    testsPassed: 0,
    pointsBalance: 0,
    status: 'Pending Onboarding',
  },
  {
    id: 'STU-1006',
    fullName: 'Meera Iyer',
    phoneNumber: '+91 94440 55667',
    studentClass: 9,
    board: 'ICSE',
    language: 'en',
    guardianName: 'Subramanian Iyer',
    guardianPhone: '+91 94440 11223',
    lessonsCompleted: 12,
    testsPassed: 2,
    pointsBalance: 145,
    status: 'Inactive',
  },
];

export const INITIAL_PRODUCTS: RewardProduct[] = [
  {
    id: 'PRD-01',
    sku: 'GEO-BOX-01',
    name: 'Precision School Geometry Box',
    category: 'Stationery',
    pointPrice: 480,
    stock: 25,
    isActive: true,
  },
  {
    id: 'PRD-02',
    sku: 'NB-SET-06',
    name: 'EduSpark Spiral Notebook Pack (6 pcs)',
    category: 'Stationery',
    pointPrice: 350,
    stock: 64,
    isActive: true,
  },
  {
    id: 'PRD-03',
    sku: 'BOT-STL-01',
    name: 'Insulated Steel Water Bottle (750ml)',
    category: 'Lifestyle',
    pointPrice: 750,
    stock: 18,
    isActive: true,
  },
  {
    id: 'PRD-04',
    sku: 'BAG-SCH-02',
    name: 'Ergonomic School Backpack',
    category: 'Bags',
    pointPrice: 1800,
    stock: 7,
    isActive: true,
  },
  {
    id: 'PRD-05',
    sku: 'PEN-CAL-03',
    name: 'Calligraphy Pen Gift Set',
    category: 'Stationery',
    pointPrice: 600,
    stock: 0,
    isActive: false,
  },
];

export const INITIAL_ORDERS: RewardOrder[] = [
  {
    id: 'ORD-5041',
    studentName: 'Ananya Verma',
    studentClass: 10,
    productName: 'Precision School Geometry Box',
    sku: 'GEO-BOX-01',
    pointsPaid: 480,
    city: 'Lucknow, UP',
    status: 'PLACED',
    createdAt: '2026-12-23 09:42',
  },
  {
    id: 'ORD-5040',
    studentName: 'Aarav Sharma',
    studentClass: 6,
    productName: 'EduSpark Spiral Notebook Pack (6 pcs)',
    sku: 'NB-SET-06',
    pointsPaid: 350,
    city: 'Jaipur, RJ',
    status: 'CONFIRMED',
    createdAt: '2026-12-23 08:15',
  },
  {
    id: 'ORD-5039',
    studentName: 'Priya Kumari',
    studentClass: 12,
    productName: 'Insulated Steel Water Bottle (750ml)',
    sku: 'BOT-STL-01',
    pointsPaid: 750,
    city: 'Patna, BR',
    status: 'PACKED',
    createdAt: '2026-12-22 17:30',
  },
  {
    id: 'ORD-5038',
    studentName: 'Vihaan Patel',
    studentClass: 8,
    productName: 'Precision School Geometry Box',
    sku: 'GEO-BOX-01',
    pointsPaid: 480,
    city: 'Ahmedabad, GJ',
    status: 'SHIPPED',
    createdAt: '2026-12-21 14:10',
  },
  {
    id: 'ORD-5037',
    studentName: 'Meera Iyer',
    studentClass: 9,
    productName: 'EduSpark Spiral Notebook Pack (6 pcs)',
    sku: 'NB-SET-06',
    pointsPaid: 350,
    city: 'Chennai, TN',
    status: 'DELIVERED',
    createdAt: '2026-12-18 11:05',
  },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-881',
    timestamp: '2026-12-23 10:02',
    actor: 'Lokesh Kumar',
    role: 'Super Admin',
    action: 'PUBLISHED_CHAPTER',
    resource: 'CBSE / Class 6 / Whole Numbers',
    ip: '103.21.124.18',
    severity: 'Info',
  },
  {
    id: 'AUD-880',
    timestamp: '2026-12-23 09:48',
    actor: 'Ritu Nair',
    role: 'Video Ops',
    action: 'RETRY_TRANSCODE',
    resource: 'VID-904 (Active & Passive Voice)',
    ip: '103.21.124.42',
    severity: 'Warning',
  },
  {
    id: 'AUD-879',
    timestamp: '2026-12-23 09:20',
    actor: 'Deepak Joshi',
    role: 'Fulfillment Lead',
    action: 'ORDER_STATUS_UPDATED',
    resource: 'ORD-5038 → SHIPPED',
    ip: '49.36.112.9',
    severity: 'Info',
  },
  {
    id: 'AUD-878',
    timestamp: '2026-12-22 18:55',
    actor: 'Neha Gupta',
    role: 'Assessment Lead',
    action: 'UPDATED_PASSING_SCORE',
    resource: 'Quadratic Equations Mock (65%)',
    ip: '103.21.124.30',
    severity: 'Warning',
  },
  {
    id: 'AUD-877',
    timestamp: '2026-12-22 16:12',
    actor: 'System Auth',
    role: 'Security',
    action: 'FAILED_ADMIN_LOGIN',
    resource: 'ops-temp@eduspark.in (3 attempts)',
    ip: '185.220.101.4',
    severity: 'Critical',
  },
  {
    id: 'AUD-876',
    timestamp: '2026-12-22 14:40',
    actor: 'Lokesh Kumar',
    role: 'Super Admin',
    action: 'ADJUSTED_REWARD_STOCK',
    resource: 'GEO-BOX-01 (+15 units)',
    ip: '103.21.124.18',
    severity: 'Info',
  },
];

export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    role: 'Super Admin',
    usersCount: 2,
    description: 'Full access to curriculum, billing, roles, audit logs, and fulfillment.',
    permissions: ['All Modules', 'Manage Roles', 'Delete Content', 'Manual Points Adjustment'],
  },
  {
    role: 'Content Manager',
    usersCount: 6,
    description: 'Create and publish subjects, chapters, and lessons across boards.',
    permissions: ['Curriculum Read/Write', 'Publish Lessons', 'Draft Assessments'],
  },
  {
    role: 'Video Ops',
    usersCount: 3,
    description: 'Manage video uploads, HLS transcoding queues, and failed retries.',
    permissions: ['Video Pipeline Full', 'Media Asset Retry', 'Curriculum Read'],
  },
  {
    role: 'Assessment Lead',
    usersCount: 4,
    description: 'Maintain MCQ question banks, explanations, and passing thresholds.',
    permissions: ['Question Bank Full', 'Test Analytics Read'],
  },
  {
    role: 'Fulfillment Lead',
    usersCount: 3,
    description: 'Process reward orders, stock updates, and courier dispatches.',
    permissions: ['Orders Read/Update', 'Reward Inventory Read/Write'],
  },
];
