import mongoose from 'mongoose';

const uploadedDocSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    category: { type: String, required: true },
    label: { type: String, required: true },
    requirement: { type: String, enum: ['Required', 'Optional'], default: 'Required' },
    fileName: { type: String, required: true },
    fileSize: { type: String, default: '' },
    fileType: { type: String, default: 'application/octet-stream' },
    previewUrl: { type: String },
    status: {
      type: String,
      enum: ['Uploaded', 'Pending', 'Verified', 'Rejected'],
      default: 'Uploaded',
    },
    rejectionReason: { type: String },
  },
  { _id: false },
);

const historyEntrySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    action: { type: String, required: true },
    date: { type: String, required: true },
    by: { type: String, required: true },
  },
  { _id: false },
);

const applicationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    referenceNumber: { type: String, required: true, unique: true, index: true },
    scholarshipId: { type: String, required: true },
    scholarshipTitle: { type: String, required: true },
    status: {
      type: String,
      enum: [
        'Submitted',
        'Under Review',
        'Documents Required',
        'Verified',
        'Approved',
        'Rejected',
      ],
      default: 'Submitted',
    },
    submittedAt: { type: String, required: true },
    personal: {
      fullName: { type: String, required: true },
      dateOfBirth: { type: String, required: true },
      gender: { type: String, default: 'Not specified' },
      phone: { type: String, required: true, index: true },
      email: { type: String, default: '' },
      address: { type: String, required: true },
      area: { type: String, required: true },
      guardianName: { type: String, required: true },
      guardianPhone: { type: String, required: true },
    },
    education: {
      matricInstitutionName: { type: String, required: true },
      currentClass: {
        type: String,
        enum: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
        required: true,
      },
      academicSession: { type: String, required: true },
      board: { type: String, required: true },
      rollNumber: { type: String, default: '' },
    },
    academic: {
      previousExam: { type: String, required: true },
      previousClass: { type: String, required: true },
      totalMarks: { type: Number, required: true },
      obtainedMarks: { type: Number, required: true },
      percentage: { type: Number, required: true },
      grade: { type: String, default: '' },
      academicYear: { type: String, default: '' },
      marksheetFileName: { type: String, default: '' },
      marksheetPreviewUrl: { type: String },
    },
    support: {
      familyIncomeRange: { type: String, default: '' },
      guardianOccupation: { type: String, default: '' },
      dependentsCount: { type: String, default: '' },
      financialSupportNeed: { type: String, default: '' },
    },
    documents: [uploadedDocSchema],
    payment: {
      required: { type: Boolean, default: true },
      amountPkr: { type: Number, default: 250 },
      method: { type: String, default: 'Easypaisa' },
      transactionRef: { type: String, default: '' },
      senderPhone: { type: String, default: '' },
      senderAccountTitle: { type: String, default: '' },
      proofFileName: { type: String },
      proofPreviewUrl: { type: String },
      status: {
        type: String,
        enum: ['Unpaid', 'Pending Verification', 'Paid', 'Rejected', 'Refund'],
        default: 'Pending Verification',
      },
      rejectionReason: { type: String },
    },
    internalNotes: { type: String, default: '' },
    missingInfoMessage: { type: String },
    history: [historyEntrySchema],
  },
  { timestamps: true },
);

export const ApplicationModel = mongoose.model('Application', applicationSchema);
