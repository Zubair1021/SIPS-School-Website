export interface EnrollmentStep {
  id: number
  title: string
  description: string
  icon: string
}

export interface AdmissionSchedule {
  period: string
  dates: string
  status: 'open' | 'closed' | 'upcoming'
}

export const enrollmentSteps: EnrollmentStep[] = [
  {
    id: 1,
    title: 'Inquiry & Information',
    description: 'Contact us to learn more about our programs, curriculum, and admission requirements.',
    icon: '📞'
  },
  {
    id: 2,
    title: 'Application Submission',
    description: 'Complete and submit the online application form with all required documents.',
    icon: '📝'
  },
  {
    id: 3,
    title: 'Assessment & Interview',
    description: 'Participate in our assessment process and interview to determine the best fit.',
    icon: '🎯'
  },
  {
    id: 4,
    title: 'Admission Decision',
    description: 'Receive admission decision and enrollment package with all necessary information.',
    icon: '✅'
  },
  {
    id: 5,
    title: 'Registration & Orientation',
    description: 'Complete registration, attend orientation, and begin your educational journey with us.',
    icon: '🎓'
  }
]

export const admissionSchedule: AdmissionSchedule[] = [
  {
    period: 'Spring 2025',
    dates: 'January 15 - March 15, 2025',
    status: 'open'
  },
  {
    period: 'Fall 2025',
    dates: 'May 1 - July 31, 2025',
    status: 'upcoming'
  },
  {
    period: 'Winter 2025',
    dates: 'September 1 - November 30, 2025',
    status: 'upcoming'
  }
]

