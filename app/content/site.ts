export type IconName = 'blocks' | 'pencil' | 'book' | 'calculator' | 'heart' | 'chat' | 'menu' | 'close' | 'device' | 'wifi' | 'home' | 'user' | 'check' | 'mail' | 'arrow' | 'arrow-up' | 'facebook' | 'instagram' | 'tiktok' | 'linkedin' | 'twitter'

export interface Programme {
  name: string
  icon: IconName
  range: string
  description: string
  short: string
}

export const siteContent = {
  nav: [
    { label: 'Home', href: '/#home' },
    { label: 'About Us', href: '/#about' },
    { label: 'Programmes', href: '/#programmes' },
    { label: 'Why Choose Us', href: '/#why-choose-us' },
    { label: 'Testimonials', href: '/#testimonials' },
  ],
  hero: {
    lead: 'Personalised online tutoring for children in Mathematics and English, helping every learner grow in confidence.',
    sub: 'Live online Maths and English lessons for Kindergarten, Primary and Middle School learners, tailored to each child’s pace.',
  },
  about: [
    'At Kiddies HomeLab, we believe that every child deserves the opportunity to learn, grow and succeed.',
    'We are a virtual tutoring service dedicated to making learning engaging, accessible and enjoyable for children. We provide personalised online lessons in Mathematics and English, tailored to each child\'s learning needs, pace and ability.',
    'Our approach focuses on building confidence, developing essential academic skills and creating a supportive learning environment where every child feels valued and encouraged.',
    'Whether your child needs extra academic support, help preparing for examinations or a stronger foundation in core subjects, we are here to help them reach their full potential.',
  ],
  aboutMotto: 'Every Child Counts, Every Child Matters.',
  coordinator: 'Ms. Floraqueenet Ijeoma OBIAHUBA',
  coordinatorTitle: 'CO-ORDINATOR',
  founder: {
    name: 'Ms. Floraqueenet Ijeoma OBIAHUBA',
    role: 'CO-ORDINATOR',
  },
  programmes: [
    { name: 'Kindergarten', icon: 'blocks', range: 'Age range 4 - 6', short: 'First numbers, letters and sounds.', description: 'Playful online Maths and English tutoring to build early number, letter and sound skills.' },
    { name: 'Lower Primary', icon: 'pencil', range: 'Primary 1–3 · Grade 1–3', short: 'Reading fluency and number sense.', description: 'Online tutoring for Primary 1–3 learners in reading, writing, Maths and English.' },
    { name: 'Upper Primary', icon: 'book', range: 'Primary 4–6 · Grade 4–6', short: 'Comprehension, writing, problem solving.', description: 'Online English and Maths support for Primary 4–6, including comprehension, writing and problem solving.' },
    { name: 'Middle School', icon: 'calculator', range: 'JSS 1–3 · Grade 7–9', short: 'Deeper maths, confident English.', description: 'Online Maths and English tutoring for middle school and JSS 1–3 learners, with support for more challenging topics.' },
  ] satisfies Programme[],
  special: {
    name: 'Special Education & Individualised Learning Support',
    icon: 'heart' as IconName,
    short: 'Flexible, one-to-one attention.',
    tagline: 'Every Child Learns Differently. Every Child Deserves to Thrive.',
    introduction: [
      'At Kiddies HomeLab, we believe every child has the ability to learn and grow when given the right support.',
      'We provide individualised online special education support tailored to each child’s unique learning needs, abilities and pace.',
      'Our approach focuses on patience, encouragement, structured learning and individual attention to help children develop academic, communication and essential life skills.',
    ],
    support: [
      'Individualised learning programmes.',
      'Literacy and numeracy support.',
      'Reading, spelling and language development.',
      'Support for children with autism and other learning differences.',
      'Attention, memory and cognitive skill development.',
      'Confidence-building and independent learning skills.',
      'Flexible one-on-one virtual sessions.',
    ],
    commitment: [
      'We celebrate every milestone, no matter how small, because every achievement matters.',
      'At Kiddies HomeLab, every child is seen, supported and valued.',
    ],
  },
  subjects: [
    { name: 'Mathematics', href: '/online-math-tutor', icon: 'calculator' as IconName, description: 'Online Mathematics tutoring for children, building number sense and problem-solving skills.' },
    { name: 'English', href: '/online-english-tutor', icon: 'book' as IconName, description: 'Online English tutoring for children, building confidence in reading, writing and speaking.' },
  ],
  principles: [
    { title: 'Individual attention', text: 'Time and focus for one child at a time.' },
    { title: 'Flexible teaching', text: 'Different explanations, pace and breaks.' },
    { title: 'Supportive setting', text: 'Calm, patient lessons without pressure.' },
    { title: 'Respect for differences', text: 'We build on what your child can do.' },
  ],
  steps: [
    { title: 'Message us', text: 'Tell us your child’s name, class and what you need.' },
    { title: 'We talk with you', text: 'We learn about your child and answer your questions on WhatsApp.' },
    { title: 'Agree on a plan', text: 'We settle the programme, schedule and fees.' },
    { title: 'Lessons begin', text: 'Your child joins live online lessons, and we share progress updates with you.' },
  ],
  benefits: [
    { title: 'Qualified tutors', text: 'Patient, individual attention tailored to each child’s learning needs.' },
    { title: 'Engaging lessons', text: 'Children take part, not just watch.' },
    { title: 'Personalised learning', text: 'Lessons start from your child’s level.' },
    { title: 'Flexible schedules', text: '24/7' },
    { title: 'Progress tracking', text: 'Feedback for parents.' },
    { title: 'Supportive environment', text: 'Questions and mistakes are welcome.' },
  ],
  tutors: Array.from({ length: 3 }, () => ({ name: '[Tutor name]', qualification: '[Qualification and subject to confirm]' })),
  online: [
    { title: 'A device', text: 'A laptop, tablet or computer with a camera and microphone.' },
    { title: 'Steady internet', text: 'Enough for live video lessons.' },
    { title: 'A quiet corner', text: 'A calm spot where your child can focus.' },
    { title: 'A parent nearby', text: 'Younger children do best with a parent close by.' },
  ],
  testimonialsIntro: 'At Kiddies HomeLab, our greatest reward is seeing children grow in confidence, develop new skills and enjoy learning. Here’s what parents can share about their experience with us.',
  testimonials: [
    {
      title: 'A Wonderful Learning Experience',
      quote: 'Kiddies HomeLab has made such a positive difference in my child’s learning journey. I have noticed improvements in confidence, participation and understanding. I am grateful for the patience and dedication.',
      author: 'Parent of a Primary School Learner',
    },
    {
      title: 'Improved Academic Performance',
      quote: 'My child looks forward to every lesson. The teaching approach is engaging, and difficult topics are explained in ways that are easy to understand. I have seen remarkable progress.',
      author: 'Parent of a Primary School Learner',
    },
    {
      title: 'Patience and Individual Attention',
      quote: 'What I appreciate most is the patience and individual attention my child receives. The lessons are adapted to my child’s learning pace, and every little achievement is celebrated.',
      author: 'Parent of a Child Receiving Special Education Support',
    },
    {
      title: 'Confidence Beyond the Classroom',
      quote: 'I have noticed a significant improvement in my child’s confidence, especially in reading and speaking. Kiddies HomeLab has helped make learning something my child genuinely enjoys.',
      author: 'Parent of a Young Learner',
    },
    {
      title: 'Convenient and Effective Online Learning',
      quote: 'The virtual classes are convenient, well-organised and productive. My child gets the support needed without having to leave home. I highly recommend this learning experience.',
      author: 'Parent of a Virtual Learner',
    },
  ],
  fees: '[Fees or starting prices to confirm.]',
  schedule: '[Days, times and time zones to confirm, for Nigeria and international families.]',
  privacy: '[Privacy policy text to be supplied by the academy before launch.]',
  images: {
    hero: { src: '', alt: 'Child taking an online lesson wearing headphones', caption: 'Photo: child in an online lesson, headphones on' },
    about: { src: '', alt: 'Tutor supporting a child with learning', caption: 'Photo: tutor and child' },
    reading: { src: '', alt: 'Child reading a book', caption: 'Photo: child reading' },
    tutor: { src: '', alt: 'Academy tutor', caption: 'Tutor photo' },
    founder: { src: '', alt: 'Portrait of Kiddies HomeLab founder Ms. Floraqueenet Ijeoma OBIAHUBA', caption: 'Founder photo' },
  },
} as const
