export type IconName = 'blocks' | 'pencil' | 'book' | 'calculator' | 'heart' | 'chat' | 'menu' | 'close' | 'device' | 'wifi' | 'home' | 'user' | 'check' | 'mail' | 'arrow'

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
    lead: 'Give your child the confidence to learn, grow and excel with Kiddies HomeLab Online Academy.',
    sub: 'Engaging, personalised online tutoring in Mathematics and English for children from Kindergarten to Middle School.',
  },
  about: [
    'Kiddies HomeLab Online Academy offers personalised online tutoring in Mathematics and English for children from Kindergarten to Middle School.',
    'We start with what your child already knows, explain patiently and build confidence one step at a time.',
    '[Academy story, mission and philosophy to be confirmed]',
  ],
  programmes: [
    { name: 'Kindergarten', icon: 'blocks', range: '[Age range to confirm]', short: 'First numbers, letters and sounds.', description: 'A gentle, playful start to numbers, letters and sounds.' },
    { name: 'Lower Primary', icon: 'pencil', range: 'Primary 1–3 · Grade 1–3', short: 'Reading fluency and number sense.', description: 'Firm foundations in reading, writing and number work.' },
    { name: 'Upper Primary', icon: 'book', range: 'Primary 4–6 · Grade 4–6', short: 'Comprehension, writing, problem solving.', description: 'More independent thinking in comprehension and problem solving.' },
    { name: 'Middle School', icon: 'calculator', range: 'JSS 1–3 · Grade 7–9', short: 'Deeper maths, confident English.', description: 'Support for more challenging maths and English.' },
  ] satisfies Programme[],
  special: { name: 'Special Needs Support', icon: 'heart' as IconName, short: 'Flexible, one-to-one attention.' },
  subjects: [
    { name: 'Mathematics', icon: 'calculator' as IconName, description: 'Number sense first, then problem solving, so children understand the why and not just the method.', topics: ['[Confirm topics: counting and numbers]', '[Four operations]', '[Fractions]', '[Word problems]', '[Algebra basics]', '[Geometry]'] },
    { name: 'English', icon: 'book' as IconName, description: 'Reading, writing and speaking with confidence, built through short, regular practice.', topics: ['[Confirm topics: phonics and sounds]', '[Reading fluency]', '[Comprehension]', '[Grammar]', '[Creative writing]', '[Essays]'] },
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
    { title: 'Agree a plan', text: 'We settle the programme, schedule and fees. [Confirm]' },
    { title: 'Lessons begin', text: 'Your child joins live online sessions and you get progress updates. [Confirm]' },
  ],
  benefits: [
    { title: 'Qualified tutors', text: '[Confirm tutor qualifications before launch]' },
    { title: 'Engaging lessons', text: 'Children take part, not just watch.' },
    { title: 'Personalised learning', text: 'Lessons start from your child’s level.' },
    { title: 'Flexible schedules', text: '[Confirm available days and times]' },
    { title: 'Progress tracking', text: 'Feedback for parents. [Confirm how often]' },
    { title: 'Supportive environment', text: 'Questions and mistakes are welcome.' },
  ],
  tutors: Array.from({ length: 3 }, () => ({ name: '[Tutor name]', qualification: '[Qualification and subject to confirm]' })),
  online: [
    { title: 'A device', text: 'A laptop, tablet or computer with a camera and microphone.' },
    { title: 'Steady internet', text: 'Enough for live video lessons. [Confirm minimum]' },
    { title: 'A quiet corner', text: 'A calm spot where your child can focus.' },
    { title: 'A parent nearby', text: 'Younger children do best with a parent close by.' },
  ],
  testimonials: Array.from({ length: 3 }, () => ({ quote: '[Sample testimonial. A real parent’s words about their child go here.]', author: '[Parent name], [City]' })),
  fees: '[Fees or starting prices to confirm.]',
  schedule: '[Days, times and time zones to confirm, for Nigeria and international families.]',
  privacy: '[Privacy policy text to be supplied by the academy before launch.]',
  images: {
    hero: { src: '', alt: 'Child taking an online lesson wearing headphones', caption: 'Photo: child in an online lesson, headphones on' },
    about: { src: '', alt: 'Tutor supporting a child with learning', caption: 'Photo: tutor and child' },
    reading: { src: '', alt: 'Child reading a book', caption: 'Photo: child reading' },
    tutor: { src: '', alt: 'Academy tutor', caption: 'Tutor photo' },
  },
} as const
