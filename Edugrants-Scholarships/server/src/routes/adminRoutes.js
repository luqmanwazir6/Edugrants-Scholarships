import bcrypt from 'bcryptjs';
import express from 'express';
import jwt from 'jsonwebtoken';
import { requireAdminAuth } from '../middleware/auth.js';
import { AdminSettingsModel } from '../models/AdminSettings.js';
import { AdminUserModel } from '../models/AdminUser.js';
import { ApplicationModel } from '../models/Application.js';
import { ContactInquiryModel } from '../models/ContactInquiry.js';
import { ScholarshipModel } from '../models/Scholarship.js';

const router = express.Router();

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Email and password are required.',
      });
    }

    const user = await AdminUserModel.findOne({
      email: String(email).trim().toLowerCase(),
    });
    if (!user) {
      return res.status(401).json({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid admin email or password.',
      });
    }

    const valid = await bcrypt.compare(String(password), user.passwordHash);
    if (!valid) {
      return res.status(401).json({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid admin email or password.',
      });
    }

    const secret = process.env.JWT_SECRET || 'scholar-motive-local-dev-secret-2026';
    const token = jwt.sign(
      { sub: user._id.toString(), email: user.email, role: user.role },
      secret,
      { expiresIn: '7d' },
    );

    return res.json({
      data: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
        token,
      },
      message: 'Signed in successfully.',
    });
  } catch (err) {
    next(err);
  }
});

router.use(requireAdminAuth);

router.get('/applications', async (_req, res, next) => {
  try {
    const apps = await ApplicationModel.find().sort({ createdAt: -1 }).lean();
    res.json({ data: apps });
  } catch (err) {
    next(err);
  }
});

router.patch('/applications/:id/review', async (req, res, next) => {
  try {
    const { status, internalNotes, missingInfoMessage, historyAction } = req.body || {};
    const app = await ApplicationModel.findOne({ id: req.params.id });
    if (!app) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Application not found.' });
    }

    const today = new Date().toISOString().slice(0, 10);
    if (status) app.status = status;
    if (internalNotes !== undefined) app.internalNotes = internalNotes;
    if (missingInfoMessage !== undefined) app.missingInfoMessage = missingInfoMessage;
    if (historyAction) {
      app.history.push({
        id: `h-${Date.now()}`,
        action: historyAction,
        date: today,
        by: 'Admin',
      });
    }

    await app.save();
    res.json({ data: app.toObject(), message: 'Application updated.' });
  } catch (err) {
    next(err);
  }
});

router.patch('/applications/:id/documents/:docId', async (req, res, next) => {
  try {
    const { status, rejectionReason } = req.body || {};
    const app = await ApplicationModel.findOne({ id: req.params.id });
    if (!app) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Application not found.' });
    }

    const doc = app.documents.find((d) => d.id === req.params.docId);
    if (!doc) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Document not found.' });
    }

    doc.status = status;
    doc.rejectionReason = status === 'Rejected' ? rejectionReason : undefined;

    const today = new Date().toISOString().slice(0, 10);
    app.history.push({
      id: `h-${Date.now()}`,
      action: `Document (${doc.label}) marked ${status}`,
      date: today,
      by: 'Admin',
    });

    await app.save();
    res.json({ data: app.toObject(), message: `Document marked ${status}.` });
  } catch (err) {
    next(err);
  }
});

router.patch('/applications/:id/payment', async (req, res, next) => {
  try {
    const { status, rejectionReason } = req.body || {};
    const app = await ApplicationModel.findOne({ id: req.params.id });
    if (!app) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Application not found.' });
    }

    app.payment.status = status;
    app.payment.rejectionReason = status === 'Rejected' ? rejectionReason : undefined;

    const today = new Date().toISOString().slice(0, 10);
    app.history.push({
      id: `h-${Date.now()}`,
      action: `Payment marked ${status}`,
      date: today,
      by: 'Admin',
    });

    await app.save();
    res.json({ data: app.toObject(), message: `Payment marked ${status}.` });
  } catch (err) {
    next(err);
  }
});

router.post('/scholarships', async (req, res, next) => {
  try {
    const payload = req.body || {};
    const created = await ScholarshipModel.create({
      ...payload,
      id: payload.id || `sch-${Date.now()}`,
      createdAt: payload.createdAt || new Date().toISOString().slice(0, 10),
    });
    res.status(201).json({ data: created.toObject(), message: 'Scholarship created.' });
  } catch (err) {
    next(err);
  }
});

router.put('/scholarships/:id', async (req, res, next) => {
  try {
    const updated = await ScholarshipModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true },
    ).lean();
    if (!updated) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Scholarship not found.' });
    }
    res.json({ data: updated, message: 'Scholarship updated.' });
  } catch (err) {
    next(err);
  }
});

router.delete('/scholarships/:id', async (req, res, next) => {
  try {
    const deleted = await ScholarshipModel.findOneAndDelete({ id: req.params.id }).lean();
    if (!deleted) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Scholarship not found.' });
    }
    res.json({ data: deleted, message: 'Scholarship deleted.' });
  } catch (err) {
    next(err);
  }
});

router.put('/settings', async (req, res, next) => {
  try {
    const updated = await AdminSettingsModel.findOneAndUpdate(
      { key: 'singleton' },
      { $set: req.body },
      { new: true, upsert: true },
    ).lean();
    res.json({ data: updated, message: 'Settings saved.' });
  } catch (err) {
    next(err);
  }
});

router.get('/inquiries', async (_req, res, next) => {
  try {
    const list = await ContactInquiryModel.find().sort({ createdAt: -1 }).lean();
    res.json({ data: list });
  } catch (err) {
    next(err);
  }
});

export default router;
