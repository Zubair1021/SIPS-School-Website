export interface Activity {
  id: string
  title: string
  description: string
  icon: string
  image?: string
}

export const activities: Activity[] = [
  {
    id: '1',
    title: 'Motivational Mondays',
    description: 'Weekly inspiring guest sessions fostering resilience, creativity, leadership, and goal-setting skills.',
    icon: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/motivational.jpg'
  },
  {
    id: '2',
    title: 'Celebration Hour',
    description: 'Fun sessions recognizing achievements with creative activities, talent showcases, and virtual events.',
    icon: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/celebration.jpg'
  },
  {
    id: '3',
    title: 'Global Connect',
    description: 'Virtual tours, language lessons, and pen-pal programs promoting cultural awareness and global appreciation.',
    icon: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/global.jpg'
  },
  {
    id: '4',
    title: 'Project Presentations',
    description: 'Students showcase research, creativity, and teamwork through engaging, well-structured virtual presentations.',
    icon: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/projects.jpg'
  },
  {
    id: '5',
    title: 'School Assembly',
    description: 'Inclusive virtual gatherings fostering community, shared learning, collaboration, and reinforcing school values.',
    icon: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/assembly.jpg'
  },
  {
    id: '6',
    title: 'Mindfulness Moments',
    description: 'Teacher-led yoga and mindfulness exercises enhancing focus, emotional well-being, and physical health.',
    icon: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/mindfulness.jpg'
  },
  {
    id: '7',
    title: 'Health Talk',
    description: 'Tracks student fitness, promotes well-being, and encourages healthy habits through personalized recommendations.',
    icon: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/health.jpg'
  },
  {
    id: '8',
    title: 'Virtual Tours',
    description: 'Interactive online classes that engage students and enhance their digital learning experience dynamically.',
    icon: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&auto=format',
    image: '/images/activities/tours.jpg'
  }
]

