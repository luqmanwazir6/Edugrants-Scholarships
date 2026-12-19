import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { AdminSettingsModel } from '../models/AdminSettings.js';
import { AdminUserModel } from '../models/AdminUser.js';
import { ScholarshipModel } from '../models/Scholarship.js';

const DEFAULT_SCHOLARSHIPS = [
  {
    id: 'sch-dik-merit-11-12',
    slug: 'di-khan-intermediate-merit-scholarship',
    title: 'Intermediate Merit Scholarship (1st Year & 2nd Year)',
    scholarshipType: 'Merit-based',
    status: 'Open',
    classLevels: ['Class 11', 'Class 12'],
    awardAmount: 'PKR 4,000/month + Fee Support',
    minPercentage: 75,
    deadline: '2027-01-20',
    description:
      'Merit scholarship program for 1st Year (Class 11) and 2nd Year (Class 12) students in Dera Ismail Khan with strong previous examination marks.',
    academicRequirementNote: 'Minimum 75% marks in Class 10 or 1st Year examination',
    financialCriteriaNote: 'Optional financial info — awarded primarily on academic merit',
    collectSupportInfo: false,
    supportFieldKeys: ['familyIncomeRange'],
    paymentRequired: true,
    applicationFeePkr: 250,
    requiredDocuments: [
      {
        id: 'doc-req-1',
        category: 'Student Photograph',
        label: 'Student Passport-Size Photograph',
        requirement: 'Required',
      },
      {
        id: 'doc-req-2',
        category: 'Previous Marksheet',
        label: 'Previous Class DMC / Marksheet',
        requirement: 'Required',
      },
      {
        id: 'doc-req-3',
        category: 'School Certificate',
        label: 'Bonafide / Enrollment Certificate',
        requirement: 'Required',
      },
      {
        id: 'doc-req-4',
        category: 'B-Form',
        label: 'Student B-Form Copy',
        requirement: 'Optional',
      },
    ],
    createdAt: '2026-11-01',
  },
  {
    id: 'sch-dik-need-9-12',
    slug: 'di-khan-need-based-fee-support',
    title: 'Need-Based Educational Fee Support (Classes 9–12)',
    scholarshipType: 'Need-based',
    status: 'Open',
    classLevels: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    awardAmount: 'Fee Waiver + PKR 3,500/month',
    minPercentage: 60,
    deadline: '2027-02-05',
    description:
      'Financial assistance program supporting deserving Class 9, Class 10, 1st Year, and 2nd Year students across Dera Ismail Khan.',
    academicRequirementNote: 'Minimum 60% passing marks in previous annual or board exam',
    financialCriteriaNote: 'Requires family income range, guardian occupation & dependents',
    collectSupportInfo: true,
    supportFieldKeys: [
      'familyIncomeRange',
      'guardianOccupation',
      'dependentsCount',
      'financialSupportNeed',
    ],
    paymentRequired: true,
    applicationFeePkr: 250,
    requiredDocuments: [
      {
        id: 'doc-req-5',
        category: 'Student Photograph',
        label: 'Student Photograph',
        requirement: 'Required',
      },
      {
        id: 'doc-req-6',
        category: 'B-Form',
        label: 'Student B-Form / ID',
        requirement: 'Required',
      },
      {
        id: 'doc-req-7',
        category: 'Previous Marksheet',
        label: 'Previous Class Marksheet',
        requirement: 'Required',
      },
      {
        id: 'doc-req-8',
        category: 'Income Certificate',
        label: 'Guardian Income Certificate / Affidavit',
        requirement: 'Required',
      },
      {
        id: 'doc-req-9',
        category: 'Guardian Document',
        label: 'Guardian CNIC Copy',
        requirement: 'Optional',
      },
    ],
    createdAt: '2026-11-05',
  },
  {
    id: 'sch-dik-matric-books',
    slug: 'class-9-10-books-exam-support',
    title: 'Matric Books & Board Exam Support (Class 9 & 10)',
    scholarshipType: 'Books and educational materials',
    status: 'Open',
    classLevels: ['Class 9', 'Class 10'],
    awardAmount: 'Textbooks + Board Exam Fee',
    minPercentage: 55,
    deadline: '2027-02-18',
    description:
      'Provides Class 9 and Class 10 students in Dera Ismail Khan with syllabus textbooks and BISE exam fee support.',
    academicRequirementNote: '55%+ marks in Class 8 or Class 9 examination',
    financialCriteriaNote: 'Basic family income range & financial support reason',
    collectSupportInfo: true,
    supportFieldKeys: ['familyIncomeRange', 'financialSupportNeed'],
    paymentRequired: true,
    applicationFeePkr: 150,
    requiredDocuments: [
      {
        id: 'doc-req-10',
        category: 'Previous Marksheet',
        label: 'Class 8 or Class 9 Result Card',
        requirement: 'Required',
      },
      {
        id: 'doc-req-11',
        category: 'School Certificate',
        label: 'Enrollment Certificate',
        requirement: 'Required',
      },
      {
        id: 'doc-req-12',
        category: 'B-Form',
        label: 'B-Form Copy',
        requirement: 'Optional',
      },
    ],
    createdAt: '2026-11-10',
  },
  {
    id: 'sch-dik-merit-need-all',
    slug: 'combined-merit-need-scholarship',
    title: 'Scholar Motive Combined Merit & Need Grant (Classes 9–12)',
    scholarshipType: 'Merit and need-based',
    status: 'Closing Soon',
    classLevels: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    awardAmount: 'PKR 25,000 Annual Support',
    minPercentage: 70,
    deadline: '2026-12-28',
    description:
      'Combined merit-and-need grant open to Class 9, Class 10, 1st Year, and 2nd Year students in Dera Ismail Khan.',
    academicRequirementNote: 'Minimum 70% marks in previous exam',
    financialCriteriaNote: 'Family income range & guardian occupation',
    collectSupportInfo: true,
    supportFieldKeys: ['familyIncomeRange', 'guardianOccupation', 'dependentsCount'],
    paymentRequired: true,
    applicationFeePkr: 250,
    requiredDocuments: [
      {
        id: 'doc-req-13',
        category: 'Previous Marksheet',
        label: 'Previous Class Marksheet (70%+)',
        requirement: 'Required',
      },
      {
        id: 'doc-req-14',
        category: 'School Certificate',
        label: 'Bonafide Letter',
        requirement: 'Required',
      },
      {
        id: 'doc-req-15',
        category: 'Income Certificate',
        label: 'Income Certificate',
        requirement: 'Optional',
      },
    ],
    createdAt: '2026-11-14',
  },
];

const DEFAULT_SETTINGS = {
  key: 'singleton',
  platformTitle: 'Scholar Motive',
  district: 'Dera Ismail Khan, KP, Pakistan',
  contactPhone: '03369057588',
  contactEmail: 'scholarmotive2@gmail.com',
  defaultPaymentRequired: true,
  defaultApplicationFeePkr: 250,
  globalPaymentInstructions:
    'Send the application processing fee using Easypaisa, JazzCash, or Bank Transfer below, then enter your Transaction ID (TID), Sender Mobile Number, Sender Account Title, and attach the payment screenshot.',
  paymentMethods: [
    {
      id: 'pm-easypaisa',
      name: 'Easypaisa',
      accountTitle: 'Scholar Motive Official',
      accountNumber: '03369057588',
      instructions: 'Send via Easypaisa App → Money Transfer → Enter TID & screenshot below.',
      enabled: true,
    },
    {
      id: 'pm-jazzcash',
      name: 'JazzCash',
      accountTitle: 'Scholar Motive Official',
      accountNumber: '03369057588',
      instructions: 'Send via JazzCash Mobile Account → Enter TID & screenshot below.',
      enabled: true,
    },
    {
      id: 'pm-bank',
      name: 'Bank Transfer',
      accountTitle: 'Scholar Motive Desk',
      accountNumber: '03369057588',
      instructions: 'Transfer via IBFT or branch slip and upload receipt photo.',
      enabled: true,
    },
  ],
  defaultRequiredDocCategories: ['Previous Marksheet', 'School Certificate'],
  defaultOptionalDocCategories: ['B-Form', 'Income Certificate'],
  requireSupportSectionByDefault: true,
};

let connectPromise = null;
let seededOnce = false;

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    if (!seededOnce) {
      await seedDatabaseIfEmpty();
      seededOnce = true;
    }
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri && process.env.VERCEL) {
    const err = new Error('MONGODB_URI environment variable is not configured.');
    err.status = 503;
    err.code = 'DB_NOT_CONFIGURED';
    throw err;
  }

  const finalUri = uri || 'mongodb://127.0.0.1:27017/scholarmotive';

  if (!connectPromise) {
    connectPromise = mongoose
      .connect(finalUri, {
        dbName: 'scholarmotive',
        bufferCommands: false,
        serverSelectionTimeoutMS: 8000,
      })
      .then(async () => {
        if (!seededOnce) {
          await seedDatabaseIfEmpty();
          seededOnce = true;
        }
      })
      .catch((err) => {
        connectPromise = null;
        throw err;
      });
  }

  await connectPromise;
}

export async function seedDatabaseIfEmpty() {
  const schCount = await ScholarshipModel.countDocuments();
  if (schCount === 0) {
    await ScholarshipModel.insertMany(DEFAULT_SCHOLARSHIPS);
  }

  const settings = await AdminSettingsModel.findOne({ key: 'singleton' });
  if (!settings) {
    await AdminSettingsModel.create(DEFAULT_SETTINGS);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@scholarmotive.pk').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ScholarAdmin@2026';

  if (process.env.ADMIN_EMAIL && adminEmail !== 'admin@scholarmotive.pk') {
    await AdminUserModel.deleteMany({ email: 'admin@scholarmotive.pk' });
  }

  const existingAdmin = await AdminUserModel.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await AdminUserModel.create({
      email: adminEmail,
      passwordHash,
      name: 'Scholar Motive Admin',
      role: 'admin',
    });
  } else if (process.env.ADMIN_PASSWORD) {
    const matches = await bcrypt.compare(adminPassword, existingAdmin.passwordHash);
    if (!matches) {
      existingAdmin.passwordHash = await bcrypt.hash(adminPassword, 10);
      await existingAdmin.save();
    }
  }
}
