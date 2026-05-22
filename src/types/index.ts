export interface University {
  id: string
  name: string
  type: 'Government' | 'Private' | 'Deemed'
  state: string
  city: string
  established: number
  website: string
  phone: string
  email: string
  rating: number
  description: string
  imageUrl: string
}

export interface Course {
  id: string
  universityId: string
  name: string
  duration: number
  level: 'Diploma' | 'Bachelor' | 'Master' | 'PhD'
  description: string
}

export interface FeeStructure {
  id: string
  universityId: string
  courseId: string
  year: number
  tuitionFee: number
  hostelFee: number
  otherFee: number
  scholarshipAvailable: boolean
}

export interface QuestionPaper {
  id: string
  universityId: string
  courseId: string
  subject: string
  year: number
  semester: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  fileUrl: string
  uploadedAt: string
}

export interface AdmissionInfo {
  id: string
  universityId: string
  courseId: string
  cutoffScore: number
  eligibility: string
  applicationDeadline: string
  exam: string
  eligibilityPercentage: number
}

export interface Bookmark {
  universityId: string
  bookmarkedAt: string
}
