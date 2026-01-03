export interface MissionVision {
  mission: string
  vision: string
  values: string[]
}

export interface HistoryMilestone {
  year: string
  event: string
  description: string
}

export const missionVision: MissionVision = {
  mission: 'To provide high-quality, flexible, and engaging education that nurtures academic excellence, critical thinking, and lifelong learning, empowering students to succeed in a dynamic world while upholding Islamic values.',
  vision: 'Transforming lives through accessible quality education for a better world and brighter future, where every student is prepared to contribute meaningfully to society.',
  values: [
    'Excellence in Education',
    'Islamic Values & Ethics',
    'Innovation & Creativity',
    'Respect & Diversity',
    'Integrity & Honesty',
    'Community Service',
    'Lifelong Learning'
  ]
}

export const historyMilestones: HistoryMilestone[] = [
  {
    year: '2010',
    event: 'Foundation',
    description: 'The Islamic Public School was established with a vision to provide quality education combining Islamic values with modern teaching methods.'
  },
  {
    year: '2015',
    event: 'Expansion',
    description: 'Expanded facilities and programs to accommodate growing student population and introduced new academic programs.'
  },
  {
    year: '2018',
    event: 'Digital Transformation',
    description: 'Launched online learning platform and integrated technology into all aspects of education.'
  },
  {
    year: '2020',
    event: 'Recognition',
    description: 'Received accreditation and recognition for excellence in education and innovative teaching practices.'
  },
  {
    year: '2023',
    event: 'Global Reach',
    description: 'Extended educational services globally, welcoming students from around the world.'
  },
  {
    year: '2025',
    event: 'Future Vision',
    description: 'Continuing to innovate and expand, preparing students for success in an ever-changing world.'
  }
]

export const whatWeOffer = [
  {
    title: 'Comprehensive Curriculum',
    description: 'A well-rounded curriculum that balances academic excellence with Islamic education and character development.',
    icon: '📖'
  },
  {
    title: 'Experienced Faculty',
    description: 'Dedicated and qualified teachers committed to student success and personal growth.',
    icon: '👨‍🏫'
  },
  {
    title: 'Modern Facilities',
    description: 'State-of-the-art facilities and technology to support effective learning and development.',
    icon: '🏫'
  },
  {
    title: 'Holistic Development',
    description: 'Programs designed to develop students intellectually, spiritually, physically, and socially.',
    icon: '🌟'
  },
  {
    title: 'Global Perspective',
    description: 'Education that prepares students to be global citizens while maintaining their cultural identity.',
    icon: '🌍'
  },
  {
    title: 'Support Services',
    description: 'Comprehensive support including counseling, tutoring, and parent engagement programs.',
    icon: '🤝'
  }
]

