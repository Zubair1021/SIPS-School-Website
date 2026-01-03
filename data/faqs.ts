export interface FAQ {
  id: string
  question: string
  answer: string
  category: 'general' | 'admission' | 'academic' | 'technical'
}

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What makes The Islamic Public School different from other schools?',
    answer: 'We combine traditional Islamic values with modern educational practices, offering a holistic approach to education that nurtures both academic excellence and character development.',
    category: 'general'
  },
  {
    id: '2',
    question: 'What are the admission requirements?',
    answer: 'Admission requirements include completed application form, previous academic records, assessment test, and an interview. Specific requirements may vary by grade level.',
    category: 'admission'
  },
  {
    id: '3',
    question: 'What curriculum does the school follow?',
    answer: 'We follow a comprehensive curriculum that integrates national educational standards with Islamic studies, ensuring students receive a well-rounded education.',
    category: 'academic'
  },
  {
    id: '4',
    question: 'How do online classes work?',
    answer: 'Our online classes are conducted through a secure, interactive platform with live sessions, recorded lectures, assignments, and regular assessments. Students can access materials 24/7.',
    category: 'technical'
  },
  {
    id: '5',
    question: 'What support is available for students?',
    answer: 'We provide comprehensive support including academic counseling, technical assistance, tutoring services, and parent engagement programs to ensure student success.',
    category: 'general'
  },
  {
    id: '6',
    question: 'Are there extracurricular activities?',
    answer: 'Yes, we offer a wide range of extracurricular activities including sports, arts, clubs, competitions, and community service programs.',
    category: 'general'
  },
  {
    id: '7',
    question: 'How can parents track their child\'s progress?',
    answer: 'Parents receive regular progress reports, can access an online portal to view grades and assignments, and participate in scheduled parent-teacher meetings.',
    category: 'academic'
  },
  {
    id: '8',
    question: 'What technology is required for online learning?',
    answer: 'Students need a computer or tablet with internet connection, webcam, and microphone. We provide technical support and can assist with setup.',
    category: 'technical'
  },
  {
    id: '9',
    question: 'Is financial aid available?',
    answer: 'Yes, we offer various financial aid options and scholarships based on merit and need. Please contact our admissions office for more information.',
    category: 'admission'
  },
  {
    id: '10',
    question: 'How do I enroll my child?',
    answer: 'You can start the enrollment process by filling out our online inquiry form, scheduling a visit, or contacting our admissions office directly.',
    category: 'admission'
  }
]

