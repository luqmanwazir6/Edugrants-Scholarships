export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who can use Edugrants Dera Ismail Khan?',
    answer:
      'Edugrants is built specifically for school and college students studying in Class 9, Class 10, Class 11, and Class 12 across Dera Ismail Khan, Pakistan, as well as scholarship administrators.',
  },
  {
    id: 'faq-2',
    question: 'How is my percentage calculated from obtained and total marks?',
    answer:
      'When you enter your Obtained Marks and Total Marks (for example, 850 out of 1100), Edugrants automatically computes Percentage = (850 / 1100) × 100 = 77.27% in Academic Records and during your application.',
  },
  {
    id: 'faq-3',
    question: 'Do all scholarships require the same documents?',
    answer:
      'No. Each scholarship defines its own Required and Optional documents. Merit scholarships primarily require your previous DMC and Bonafide Certificate, while need-based or orphan grants may additionally ask for an Income Certificate, utility bill, or NADRA Death Certificate.',
  },
  {
    id: 'faq-4',
    question: 'What happens if I am missing an eligibility rule?',
    answer:
      'During Step 2 of the Application Wizard and on Scholarship Details, Edugrants explains clearly which rule you met and which requirement is missing (such as minimum marks %, class level, or income limit) instead of silently blocking you.',
  },
  {
    id: 'faq-5',
    question: 'Are the scholarships and submissions currently live?',
    answer:
      'No. This is the frontend demo phase using clearly labeled demo scholarships, demo student accounts, and local browser storage. Real backend verification, file storage, and disbursement workflows will be connected in the backend phase.',
  },
];
