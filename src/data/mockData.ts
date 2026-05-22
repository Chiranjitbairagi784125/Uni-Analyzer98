import { University, Course, FeeStructure, QuestionPaper, AdmissionInfo } from '../types'

export const universities: University[] = [
  {
    id: '1',
    name: 'Indian Institute of Technology Delhi',
    type: 'Government',
    state: 'Delhi',
    city: 'New Delhi',
    established: 1961,
    website: 'www.iitd.ac.in',
    phone: '+91-11-26591000',
    email: 'admissions@iitd.ac.in',
    rating: 9.5,
    description: 'One of the premier engineering institutes in India',
    imageUrl: 'https://images.unsplash.com/photo-1427504494786-7d7150bb3b5a?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    name: 'Delhi University',
    type: 'Government',
    state: 'Delhi',
    city: 'New Delhi',
    established: 1922,
    website: 'www.du.ac.in',
    phone: '+91-11-27667263',
    email: 'admissions@du.ac.in',
    rating: 8.8,
    description: 'Prestigious central university offering diverse programs',
    imageUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54d63?w=400&h=300&fit=crop'
  },
  {
    id: '3',
    name: 'Symbiosis International University',
    type: 'Private',
    state: 'Maharashtra',
    city: 'Pune',
    established: 1974,
    website: 'www.siu.edu.in',
    phone: '+91-20-26913247',
    email: 'admissions@siu.edu.in',
    rating: 8.5,
    description: 'Top private university with strong international presence',
    imageUrl: 'https://images.unsplash.com/photo-1462206092226-f81342c0f86d?w=400&h=300&fit=crop'
  },
  {
    id: '4',
    name: 'Manipal University',
    type: 'Private',
    state: 'Karnataka',
    city: 'Manipal',
    established: 1953,
    website: 'www.manipal.edu',
    phone: '+91-820-2925000',
    email: 'admissions@manipal.edu',
    rating: 8.3,
    description: 'Leading private university with excellent research facilities',
    imageUrl: 'https://images.unsplash.com/photo-1491233776740-6b2b8424f1f5?w=400&h=300&fit=crop'
  },
  {
    id: '5',
    name: 'Banaras Hindu University',
    type: 'Deemed',
    state: 'Uttar Pradesh',
    city: 'Varanasi',
    established: 1916,
    website: 'www.bhu.ac.in',
    phone: '+91-542-2330121',
    email: 'admissions@bhu.ac.in',
    rating: 8.2,
    description: 'Deemed university with rich academic heritage',
    imageUrl: 'https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=400&h=300&fit=crop'
  },
  {
    id: '6',
    name: 'BITS Pilani',
    type: 'Deemed',
    state: 'Rajasthan',
    city: 'Pilani',
    established: 1964,
    website: 'www.bits-pilani.ac.in',
    phone: '+91-1596-255001',
    email: 'admissions@bits-pilani.ac.in',
    rating: 9.1,
    description: 'Top-ranked deemed university known for engineering excellence',
    imageUrl: 'https://images.unsplash.com/photo-1516534775068-bb57a960ba99?w=400&h=300&fit=crop'
  }
]

export const courses: Course[] = [
  { id: '1', universityId: '1', name: 'B.Tech Computer Science', duration: 4, level: 'Bachelor', description: 'Comprehensive CS program' },
  { id: '2', universityId: '1', name: 'M.Tech Computer Science', duration: 2, level: 'Master', description: 'Advanced CS specialization' },
  { id: '3', universityId: '2', name: 'B.A Honours', duration: 3, level: 'Bachelor', description: 'Arts degree program' },
  { id: '4', universityId: '2', name: 'B.Sc Honours', duration: 3, level: 'Bachelor', description: 'Science degree program' },
  { id: '5', universityId: '3', name: 'BBA', duration: 3, level: 'Bachelor', description: 'Business administration' },
  { id: '6', universityId: '3', name: 'MBA', duration: 2, level: 'Master', description: 'Master of business administration' },
  { id: '7', universityId: '4', name: 'B.Tech Mechanical', duration: 4, level: 'Bachelor', description: 'Mechanical engineering' },
  { id: '8', universityId: '5', name: 'B.Tech Civil', duration: 4, level: 'Bachelor', description: 'Civil engineering' },
  { id: '9', universityId: '6', name: 'B.Tech Electronics', duration: 4, level: 'Bachelor', description: 'Electronics and communication' },
  { id: '10', universityId: '6', name: 'M.Tech Electronics', duration: 2, level: 'Master', description: 'Advanced electronics studies' }
]

export const feeStructures: FeeStructure[] = [
  { id: '1', universityId: '1', courseId: '1', year: 1, tuitionFee: 212000, hostelFee: 200000, otherFee: 50000, scholarshipAvailable: true },
  { id: '2', universityId: '2', courseId: '3', year: 1, tuitionFee: 50000, hostelFee: 80000, otherFee: 20000, scholarshipAvailable: true },
  { id: '3', universityId: '3', courseId: '5', year: 1, tuitionFee: 500000, hostelFee: 150000, otherFee: 50000, scholarshipAvailable: false },
  { id: '4', universityId: '3', courseId: '6', year: 1, tuitionFee: 1200000, hostelFee: 180000, otherFee: 80000, scholarshipAvailable: true },
  { id: '5', universityId: '4', courseId: '7', year: 1, tuitionFee: 300000, hostelFee: 100000, otherFee: 40000, scholarshipAvailable: true },
  { id: '6', universityId: '5', courseId: '8', year: 1, tuitionFee: 100000, hostelFee: 90000, otherFee: 30000, scholarshipAvailable: true },
  { id: '7', universityId: '6', courseId: '9', year: 1, tuitionFee: 250000, hostelFee: 120000, otherFee: 35000, scholarshipAvailable: true }
]

export const questionPapers: QuestionPaper[] = [
  { id: '1', universityId: '1', courseId: '1', subject: 'Data Structures', year: 2023, semester: 1, difficulty: 'Medium', fileUrl: '/papers/ds-2023-1.pdf', uploadedAt: '2024-01-15' },
  { id: '2', universityId: '1', courseId: '1', subject: 'Database Management', year: 2023, semester: 2, difficulty: 'Hard', fileUrl: '/papers/dbms-2023-2.pdf', uploadedAt: '2024-01-15' },
  { id: '3', universityId: '2', courseId: '3', subject: 'English Literature', year: 2023, semester: 1, difficulty: 'Easy', fileUrl: '/papers/lit-2023-1.pdf', uploadedAt: '2024-01-16' },
  { id: '4', universityId: '3', courseId: '5', subject: 'Business Management', year: 2023, semester: 1, difficulty: 'Medium', fileUrl: '/papers/bm-2023-1.pdf', uploadedAt: '2024-01-16' },
  { id: '5', universityId: '6', courseId: '9', subject: 'Digital Electronics', year: 2023, semester: 1, difficulty: 'Hard', fileUrl: '/papers/de-2023-1.pdf', uploadedAt: '2024-01-17' }
]

export const admissionInfo: AdmissionInfo[] = [
  { id: '1', universityId: '1', courseId: '1', cutoffScore: 250, eligibility: '12th pass with Physics, Chemistry, Maths', applicationDeadline: '2024-03-31', exam: 'JEE Advanced', eligibilityPercentage: 75 },
  { id: '2', universityId: '2', courseId: '3', cutoffScore: 90, eligibility: '12th pass', applicationDeadline: '2024-06-30', exam: 'Merit', eligibilityPercentage: 60 },
  { id: '3', universityId: '3', courseId: '5', cutoffScore: 80, eligibility: '12th pass', applicationDeadline: '2024-05-31', exam: 'Merit/Entrance', eligibilityPercentage: 50 },
  { id: '4', universityId: '3', courseId: '6', cutoffScore: 85, eligibility: 'Bachelor degree in any stream', applicationDeadline: '2024-07-31', exam: 'CAT/NMAT', eligibilityPercentage: 60 },
  { id: '5', universityId: '6', courseId: '9', cutoffScore: 200, eligibility: '12th pass with Physics, Chemistry, Maths', applicationDeadline: '2024-04-30', exam: 'JEE Main', eligibilityPercentage: 70 }
]
