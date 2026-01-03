export interface Teacher {
  id: string
  name: string
  position: string
  subject: string
  qualifications: string
  experience: string
  bio: string
  image?: string
  specialties: string[]
}

export const teachers: Teacher[] = [
  {
    id: '1',
    name: 'Miss Nisha',
    position: 'Coordinator',
    subject: 'General Education',
    qualifications: 'MA / B.Ed.',
    experience: '4 years',
    bio: 'Dedicated coordinator committed to providing quality education and supporting student development across all academic areas.',
    specialties: ['Coordination', 'Education Management', 'Student Support'],
    image: '/images/teachers/nisha.jpg'
  },
  {
    id: '2',
    name: 'Sir Talha',
    position: 'IT Coordinator',
    subject: 'Computer Science & IT',
    qualifications: 'BSCS',
    experience: '5 years',
    bio: 'Experienced IT coordinator and lecturer at LGU, specializing in computer science and information technology education.',
    specialties: ['IT Coordination', 'Computer Science', 'LGU Lecturer', 'Programming'],
    image: 'IT-Coordinator'
  },
  {
    id: '3',
    name: 'Sir Zain ul Qadri',
    position: 'Mathematics Teacher',
    subject: 'Mathematics',
    qualifications: 'Chemical Engineer from UET',
    experience: '7 years',
    bio: 'Expert mathematics teacher with engineering background, bringing practical applications to mathematical concepts.',
    specialties: ['Mathematics', 'Algebra', 'Calculus', 'Engineering Math'],
    image: 'Math'
  },
  {
    id: '4',
    name: 'Sir Talha Javed',
    position: 'Biology Teacher',
    subject: 'Biology',
    qualifications: 'BS Microbiology from UVAS',
    experience: '3 years',
    bio: 'Specialized biology teacher with expertise in microbiology, dedicated to fostering scientific curiosity and understanding.',
    specialties: ['Biology', 'Microbiology', 'Life Sciences', 'Laboratory Techniques'],
    image: 'Biology'
  },
  {
    id: '5',
    name: 'Sir Asad Qureshi',
    position: 'English Teacher',
    subject: 'English',
    qualifications: 'MPhil English from GCU',
    experience: '5 years',
    bio: 'Experienced English educator with advanced qualifications, committed to developing strong communication and literary skills.',
    specialties: ['English Language', 'Literature', 'Communication', 'Academic Writing'],
    image: 'English'
  },
  {
    id: '6',
    name: 'Sir Ali Raza',
    position: 'Business Teacher',
    subject: 'Business & Accounting',
    qualifications: 'M.COM from PU',
    experience: '4 years',
    bio: 'Expert in business and accounting education, preparing students for careers in commerce and finance.',
    specialties: ['Business Studies', 'Accounting', 'Commerce', 'Finance'],
    image: 'Accounting'
  },
  {
    id: '7',
    name: 'Sir Sajjid',
    position: 'Chemistry Teacher',
    subject: 'Chemistry',
    qualifications: 'BS MIT',
    experience: '2 years',
    bio: 'Dedicated chemistry teacher with strong foundation in chemical sciences, making chemistry engaging and understandable.',
    specialties: ['Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Laboratory Work'],
    image: 'Chemistry'
  },
  {
    id: '8',
    name: 'Sir Bilal',
    position: 'Computer Teacher',
    subject: 'Computer',
    qualifications: 'MSCS from PU',
    experience: '4 years',
    bio: 'Experienced computer science educator with advanced qualifications, dedicated to preparing students for the digital age.',
    specialties: ['Computer Science', 'Programming', 'IT Education', 'Digital Skills'],
    image: 'Computer'
  },
  {
    id: '9',
    name: 'Miss Ayesha',
    position: 'Science Teacher',
    subject: 'Physics and Chemistry',
    qualifications: 'BSc Zoology',
    experience: '3 years',
    bio: 'Passionate science educator specializing in physics and chemistry, making complex scientific concepts accessible to students.',
    specialties: ['Physics', 'Chemistry', 'Science Education', 'Laboratory Work'],
    image: '/images/teachers/ayesha.jpg'
  },
  {
    id: '10',
    name: 'Miss Maryam',
    position: 'Art & Science Teacher',
    subject: 'Art and Science',
    qualifications: 'BSc Fine Arts',
    experience: '2 years',
    bio: 'Creative educator combining artistic expression with scientific understanding, inspiring students through interdisciplinary learning.',
    specialties: ['Fine Arts', 'Art Education', 'Science Integration', 'Creative Expression'],
    image: '/images/teachers/maryam.jpg'
  },
  {
    id: '11',
    name: 'Miss Sheeza',
    position: 'Islamic Studies Teacher',
    subject: 'Islamiate, Al Quran',
    qualifications: 'MA Islamiate',
    experience: '2 years',
    bio: 'Dedicated Islamic studies educator specializing in Islamic teachings and Quranic studies, fostering spiritual and moral development.',
    specialties: ['Islamiate', 'Al Quran', 'Islamic Studies', 'Religious Education'],
    image: '/images/teachers/sheeza.jpg'
  },
  {
    id: '12',
    name: 'Miss Fatima',
    position: 'Junior Section Coordinator',
    subject: 'Statistics',
    qualifications: 'BS Statistics',
    experience: '1 years',
    bio: 'Experienced coordinator and statistics educator, dedicated to supporting junior students and making mathematics accessible.',
    specialties: ['Statistics', 'Junior Coordination', 'Mathematics', 'Student Support'],
    image: '/images/teachers/fatima.jpg'
  }
]

