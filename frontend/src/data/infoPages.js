// Text for the simple pages. Legal pages are drafts: get them reviewed before launch.
const soon = (title, text) => ({ title, description: text, paragraphs: [text, 'This page is being built in the next phase. The demo resources on the homepage already work.'] })

export const infoPages = {
  'previous-year-papers': soon('Previous Year Papers', 'Search and filter question papers by board, class, stream, subject and year.'),
  'study-materials': soon('Study Materials', 'Chapter-wise notes, important questions, revision notes and formula sheets.'),
  'mock-tests': soon('Mock Tests', 'Timed multiple-choice tests with scores and answer review.'),
  login: {
    title: 'Login / Register',
    description: 'Student accounts are coming soon.',
    paragraphs: ['Student accounts arrive in Phase 4. You can use the demo resources without signing up.'],
  },
  about: {
    title: 'About Us',
    description: 'BoardPrep helps Class 10 and Class 12 students prepare for board exams.',
    paragraphs: [
      'BoardPrep brings question papers, notes and practice tests for Class 10 and Class 12 students into one organised place.',
      'BoardPrep is an independent platform. It is not affiliated with CBSE, the Maharashtra State Board or any government body.',
    ],
  },
  contact: { title: 'Contact Us', description: 'Get in touch with BoardPrep.', paragraphs: ['Questions, corrections or copyright concerns are welcome.'], showContact: true },
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'How BoardPrep handles your data.',
    paragraphs: [
      'Draft policy for the demo version.',
      'This version has no accounts, forms, analytics or advertising, and BoardPrep does not ask for personal information. Your hosting provider may keep standard server logs.',
      'This policy will be updated before accounts, analytics or advertisements are added. Many of our users are under 18, so those features need special care, including parental consent where the law requires it.',
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    description: 'Terms for using BoardPrep.',
    paragraphs: [
      'Draft terms for the demo version.',
      'Resources are provided for personal study. Do not sell or republish them without permission.',
      'Content may contain mistakes. Check syllabus, dates and exam patterns with your official board.',
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    description: 'Important information about BoardPrep content.',
    paragraphs: [
      'Everything marked DEMO is sample content made to show how the website works. It is not an official question paper.',
      'BoardPrep is not affiliated with or endorsed by any examination board, and does not guarantee any marks or results.',
    ],
  },
  notFound: { title: 'Page not found', description: 'This page does not exist.', paragraphs: ['Check the address, or go back to the homepage.'] },
}
