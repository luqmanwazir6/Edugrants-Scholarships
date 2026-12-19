import bcrypt from 'bcryptjs';
import express from 'express';
import jwt from 'jsonwebtoken';
import { uploadMiddleware } from '../middleware/upload.js';
import { AdminSettingsModel } from '../models/AdminSettings.js';
import { AdminUserModel } from '../models/AdminUser.js';
import { ApplicationModel } from '../models/Application.js';
import { ContactInquiryModel } from '../models/ContactInquiry.js';
import { ScholarshipModel } from '../models/Scholarship.js';
import { StudentUserModel } from '../models/StudentUser.js';

const router = express.Router();

function cleanPhone(value = '') {
  return String(value).replace(/\D/g, '');
}

function calcPercentage(obtained, total) {
  if (!total || total <= 0) return 0;
  return Number(((obtained / total) * 100).toFixed(2));
}

async function generateUniqueReference() {
  const year = new Date().getFullYear();
  for (let i = 0; i < 8; i++) {
    const num = Math.floor(1000 + Math.random() * 8999);
    const ref = `SM-${year}-${num}`;
    const exists = await ApplicationModel.exists({ referenceNumber: ref });
    if (!exists) return ref;
  }
  return `SM-${year}-${Date.now().toString().slice(-6)}`;
}

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'scholar-motive-api' });
});

router.get('/scholarships', async (req, res, next) => {
  try {
    const { search = '', classLevel, scholarshipType, status } = req.query;
    const query = {};
    if (classLevel && classLevel !== 'all') {
      query.classLevels = classLevel;
    }
    if (scholarshipType && scholarshipType !== 'all') {
      query.scholarshipType = scholarshipType;
    }
    if (status && status !== 'all') {
      query.status = status;
    }
    let items = await ScholarshipModel.find(query).sort({ createdAt: -1 }).lean();
    if (search && String(search).trim()) {
      const q = String(search).trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.scholarshipType.toLowerCase().includes(q),
      );
    }
    res.json({
      data: items,
      meta: {
        total: items.length,
        page: 1,
        pageSize: items.length || 10,
        totalPages: 1,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/settings/public', async (_req, res, next) => {
  try {
    const settings = await AdminSettingsModel.findOne({ key: 'singleton' }).lean();
    res.json({ data: settings });
  } catch (err) {
    next(err);
  }
});

router.post('/uploads', uploadMiddleware.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      code: 'NO_FILE',
      message: 'Please attach a valid image or PDF file.',
    });
  }
  const sizeKb = Math.max(1, Math.round(req.file.size / 1024));
  const fileSize =
    sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
  const url = req.file.buffer
    ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
    : `/uploads/${req.file.filename}`;
  return res.status(201).json({
    data: {
      url,
      fileName: req.file.originalname,
      fileSize,
      fileType: req.file.mimetype,
    },
  });
});

router.post('/applications', async (req, res, next) => {
  try {
    const body = req.body || {};
    const personal = body.personal || {};
    const education = body.education || {};
    const academic = body.academic || {};
    const support = body.support || {};
    const payment = body.payment || {};

    if (!personal.fullName || !personal.phone || !education.currentClass) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Student full name, phone number, and current class are required.',
      });
    }

    const allowedClasses = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];
    if (!allowedClasses.includes(education.currentClass)) {
      return res.status(400).json({
        code: 'INVALID_CLASS',
        message: 'Scholarships are only available for Class 9, 10, 1st Year (11), and 2nd Year (12).',
      });
    }

    const scholarship = await ScholarshipModel.findOne({ id: body.scholarshipId }).lean();
    const settings = await AdminSettingsModel.findOne({ key: 'singleton' }).lean();

    const feeRequired = scholarship
      ? Boolean(scholarship.paymentRequired && scholarship.applicationFeePkr > 0)
      : Boolean(settings?.defaultPaymentRequired);
    const feeAmount = scholarship
      ? scholarship.applicationFeePkr
      : settings?.defaultApplicationFeePkr ?? 250;

    if (feeRequired) {
      if (
        !String(payment.transactionRef || '').trim() ||
        !String(payment.senderPhone || '').trim() ||
        !String(payment.senderAccountTitle || '').trim() ||
        !String(payment.proofFileName || '').trim()
      ) {
        return res.status(400).json({
          code: 'PAYMENT_PROOF_REQUIRED',
          message:
            'Transaction ID (TID), sender mobile number, account title, and payment screenshot are required.',
        });
      }
    }

    const totalMarks = Number(academic.totalMarks) || 1100;
    const obtainedMarks = Number(academic.obtainedMarks) || 0;
    const percentage = calcPercentage(obtainedMarks, totalMarks);
    const today = new Date().toISOString().slice(0, 10);
    const referenceNumber = await generateUniqueReference();

    const paymentStatus = !feeRequired
      ? 'Paid'
      : payment.transactionRef && payment.proofFileName
        ? 'Pending Verification'
        : 'Unpaid';

    const created = await ApplicationModel.create({
      id: `app-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      referenceNumber,
      scholarshipId: scholarship?.id ?? body.scholarshipId ?? 'custom',
      scholarshipTitle:
        scholarship?.title ?? body.scholarshipTitle ?? 'Scholar Motive Scholarship',
      status: 'Submitted',
      submittedAt: today,
      personal: {
        fullName: String(personal.fullName).trim(),
        dateOfBirth: String(personal.dateOfBirth || ''),
        gender: String(personal.gender || 'Not specified'),
        phone: String(personal.phone).trim(),
        email: String(personal.email || ''),
        address: String(personal.address || ''),
        area: String(personal.area || 'D.I. Khan City'),
        guardianName: String(personal.guardianName || ''),
        guardianPhone: String(personal.guardianPhone || ''),
      },
      education: {
        matricInstitutionName: String(education.matricInstitutionName || ''),
        currentClass: education.currentClass,
        academicSession: String(education.academicSession || '2026–2027'),
        board: String(education.board || 'BISE Dera Ismail Khan'),
        rollNumber: String(education.rollNumber || ''),
      },
      academic: {
        previousExam: String(academic.previousExam || ''),
        previousClass: String(academic.previousClass || ''),
        totalMarks,
        obtainedMarks,
        percentage,
        grade: String(academic.grade || ''),
        academicYear: String(academic.academicYear || '2026'),
        marksheetFileName: String(academic.marksheetFileName || ''),
        marksheetPreviewUrl: academic.marksheetPreviewUrl,
      },
      support: {
        familyIncomeRange: String(support.familyIncomeRange || ''),
        guardianOccupation: String(support.guardianOccupation || ''),
        dependentsCount: String(support.dependentsCount || ''),
        financialSupportNeed: String(support.financialSupportNeed || ''),
      },
      documents: Array.isArray(body.documents) ? body.documents : [],
      payment: {
        required: feeRequired,
        amountPkr: feeRequired ? feeAmount : 0,
        method: feeRequired ? String(payment.method || 'Easypaisa') : 'No Fee Required',
        transactionRef: String(payment.transactionRef || 'N/A').trim(),
        senderPhone: String(payment.senderPhone || '').trim(),
        senderAccountTitle: String(payment.senderAccountTitle || '').trim(),
        proofFileName: payment.proofFileName,
        proofPreviewUrl: payment.proofPreviewUrl,
        status: paymentStatus,
      },
      internalNotes: 'Submitted by student.',
      history: [
        {
          id: `h-${Date.now()}`,
          action: feeRequired
            ? 'Application & payment proof submitted'
            : 'Application submitted',
          date: today,
          by: 'Student Application Form',
        },
      ],
    });

    res.status(201).json({
      data: created.toObject(),
      message: 'Application submitted successfully.',
    });
  } catch (err) {
    next(err);
  }
});

router.get('/applications/lookup', async (req, res, next) => {
  try {
    const ref = String(req.query.ref || '').trim().toUpperCase();
    const phoneDigits = cleanPhone(req.query.phone || '');

    if (!ref || !phoneDigits) {
      return res.status(400).json({
        code: 'MISSING_PARAMS',
        message: 'Please provide both Application Reference Number and Phone Number.',
      });
    }

    const candidates = await ApplicationModel.find({
      referenceNumber: { $regex: new RegExp(`^${ref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
    }).lean();

    const suffix = phoneDigits.slice(-8);
    const match =
      candidates.find((a) => cleanPhone(a.personal?.phone).endsWith(suffix)) ?? null;

    res.json({ data: match });
  } catch (err) {
    next(err);
  }
});

router.post('/contact', async (req, res, next) => {
  try {
    const { name, phone, subject, message } = req.body || {};
    if (!name || !phone || !subject || !message) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'All inquiry fields are required.',
      });
    }

    const inquiry = await ContactInquiryModel.create({
      id: `inq-${Date.now()}`,
      name: String(name).trim(),
      phone: String(phone).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    });

    res.status(201).json({
      data: inquiry.toObject(),
      message: 'Message received. Our team will contact you soon.',
    });
  } catch (err) {
    next(err);
  }
});

router.post('/student/register', async (req, res, next) => {
  try {
    const { fullName, phone, email = '', password } = req.body || {};
    const normalizedPhone = cleanPhone(phone);

    if (!String(fullName || '').trim() || normalizedPhone.length < 10 || !password || String(password).length < 4) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Full name, valid mobile number (10+ digits), and password (min 4 chars) are required.',
      });
    }

    const existing = await StudentUserModel.findOne({ phone: normalizedPhone });
    if (existing) {
      return res.status(409).json({
        code: 'ALREADY_EXISTS',
        message: 'An account with this mobile number already exists. Please Sign In.',
      });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const created = await StudentUserModel.create({
      id: `stu-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      fullName: String(fullName).trim(),
      phone: normalizedPhone,
      rawPhone: String(phone).trim(),
      email: String(email || '').trim().toLowerCase(),
      passwordHash,
    });

    const secret = process.env.JWT_SECRET || 'scholar-motive-local-dev-secret-2026';
    const token = jwt.sign(
      { sub: created.id, phone: created.phone, role: 'student' },
      secret,
      { expiresIn: '30d' },
    );

    return res.status(201).json({
      data: {
        id: created.id,
        fullName: created.fullName,
        phone: created.rawPhone,
        email: created.email,
        role: 'student',
        token,
      },
      message: 'Account created! Opening your scholarship form.',
    });
  } catch (err) {
    next(err);
  }
});

router.post('/student/login', async (req, res, next) => {
  try {
    const { identifier, password } = req.body || {};
    const rawId = String(identifier || '').trim();
    if (!rawId || !password) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Mobile number (or email) and password are required.',
      });
    }

    const digits = cleanPhone(rawId);
    const user = await StudentUserModel.findOne(
      rawId.includes('@')
        ? { email: rawId.toLowerCase() }
        : { phone: digits },
    );

    if (!user) {
      return res.status(401).json({
        code: 'INVALID_CREDENTIALS',
        message: 'Account not found or wrong password. New student? Tap Create Account.',
      });
    }

    const valid = await bcrypt.compare(String(password), user.passwordHash);
    if (!valid) {
      return res.status(401).json({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid mobile number or password.',
      });
    }

    const secret = process.env.JWT_SECRET || 'scholar-motive-local-dev-secret-2026';
    const token = jwt.sign(
      { sub: user.id, phone: user.phone, role: 'student' },
      secret,
      { expiresIn: '30d' },
    );

    return res.json({
      data: {
        id: user.id,
        fullName: user.fullName,
        phone: user.rawPhone,
        email: user.email,
        role: 'student',
        token,
      },
      message: 'Signed in successfully.',
    });
  } catch (err) {
    next(err);
  }
});

router.post('/auth/login', async (req, res, next) => {
  try {
    const { identifier, password } = req.body || {};
    const rawId = String(identifier || '').trim();
    if (!rawId || !password) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Mobile number or email and password are required.',
      });
    }

    const secret = process.env.JWT_SECRET || 'scholar-motive-local-dev-secret-2026';

    if (rawId.includes('@')) {
      const adminUser = await AdminUserModel.findOne({
        email: rawId.toLowerCase(),
      });
      if (adminUser && (await bcrypt.compare(String(password), adminUser.passwordHash))) {
        const token = jwt.sign(
          { sub: adminUser._id.toString(), email: adminUser.email, role: 'admin' },
          secret,
          { expiresIn: '7d' },
        );
        return res.json({
          data: {
            id: adminUser._id.toString(),
            email: adminUser.email,
            name: adminUser.name,
            role: 'admin',
            token,
          },
          message: 'Signed in to Admin Dashboard.',
        });
      }
    }

    const digits = cleanPhone(rawId);
    const studentUser = await StudentUserModel.findOne(
      rawId.includes('@')
        ? { email: rawId.toLowerCase() }
        : { phone: digits },
    );

    if (!studentUser || !(await bcrypt.compare(String(password), studentUser.passwordHash))) {
      return res.status(401).json({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid mobile number/email or password.',
      });
    }

    const token = jwt.sign(
      { sub: studentUser.id, phone: studentUser.phone, role: 'student' },
      secret,
      { expiresIn: '30d' },
    );

    return res.json({
      data: {
        id: studentUser.id,
        fullName: studentUser.fullName,
        phone: studentUser.rawPhone,
        email: studentUser.email,
        role: 'student',
        token,
      },
      message: 'Signed in successfully.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
