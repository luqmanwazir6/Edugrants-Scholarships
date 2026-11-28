import { makeAvatarIllustration } from '@/utils/illustrations';

export interface TestimonialItem {
  id: string;
  studentName: string;
  classAndGroup: string;
  scholarshipWon: string;
  institution: string;
  quote: string;
  avatarUrl: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    studentName: 'Bilal Ahmad (Demo Story)',
    classAndGroup: 'Class 11 · Pre-Engineering (942/1100 · 85.64%)',
    scholarshipWon: 'Intermediate Merit Scholarship (Demo)',
    institution: 'Govt. College No. 1, D.I. Khan',
    quote:
      'Instead of guessing which documents are needed, I saw my exact percentage (85.64%), checked the required Bonafide & DMC list, and tracked review step by step.',
    avatarUrl: makeAvatarIllustration('BA', '#2F80ED'),
  },
  {
    id: 'test-2',
    studentName: 'Ayesha Siddiqa (Demo Story)',
    classAndGroup: 'Class 12 · Pre-Medical (478/550 · 86.91%)',
    scholarshipWon: 'Girls Science Education Grant (Demo)',
    institution: 'Govt. Girls Degree College No. 1, D.I. Khan',
    quote:
      'Edugrants clearly explained who qualifies and why each document was needed. My marksheet and Bonafide letter were verified smoothly in the portal.',
    avatarUrl: makeAvatarIllustration('AS', '#14213D'),
  },
  {
    id: 'test-3',
    studentName: 'Usman Ali (Demo Story)',
    classAndGroup: 'Class 10 · Matric Science (462/550 · 84.0%)',
    scholarshipWon: 'Secondary Talent Award (Demo)',
    institution: 'GHSS No. 1, Dera Ismail Khan',
    quote:
      'When my application needed an Income Affidavit, the status immediately changed to Documents Required with a clear note so I knew what to upload next.',
    avatarUrl: makeAvatarIllustration('UA', '#16A34A'),
  },
];
