export interface SupportSystem {
  id: string
  title: string
  description: string
  features: string[]
  icon: string
}

export const supportSystems: SupportSystem[] = [
  {
    id: '1',
    title: 'Counseling & Guidance',
    description: 'Empowering students with personalized counseling and guidance focusing on academic excellence, personality development, and career guidance.',
    features: [
      'Academic Excellence',
      'Personality Development',
      'Career Guidance'
    ],
    icon: '💬'
  },
  {
    id: '2',
    title: 'Technical Support',
    description: 'Dedicated technical support to parents and students, ensuring seamless access to learning resources and resolving technical issues.',
    features: [
      '24/7 Technical Assistance',
      'Platform Troubleshooting',
      'Resource Access Support'
    ],
    icon: '🔧'
  },
  {
    id: '3',
    title: 'Academic Support',
    description: 'Comprehensive academic support including tutoring, study groups, and personalized learning plans.',
    features: [
      'One-on-One Tutoring',
      'Study Groups',
      'Personalized Learning Plans'
    ],
    icon: '📚'
  },
  {
    id: '4',
    title: 'Parent Engagement',
    description: 'Regular communication and engagement with parents through reports, meetings, and progress updates.',
    features: [
      'Progress Reports',
      'Parent-Teacher Meetings',
      'Regular Updates'
    ],
    icon: '👨‍👩‍👧‍👦'
  }
]

