import mongoose from 'mongoose';

const documentRequirementSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    category: { type: String, required: true },
    label: { type: String, required: true },
    requirement: { type: String, enum: ['Required', 'Optional'], default: 'Required' },
    note: { type: String },
  },
  { _id: false },
);

const scholarshipSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    scholarshipType: { type: String, required: true },
    status: { type: String, enum: ['Open', 'Closing Soon', 'Closed'], default: 'Open' },
    classLevels: [{ type: String, enum: ['Class 9', 'Class 10', 'Class 11', 'Class 12'] }],
    awardAmount: { type: String, required: true },
    minPercentage: { type: Number, default: 60 },
    deadline: { type: String, required: true },
    description: { type: String, required: true },
    academicRequirementNote: { type: String, default: '' },
    financialCriteriaNote: { type: String, default: '' },
    collectSupportInfo: { type: Boolean, default: true },
    supportFieldKeys: [{ type: String }],
    paymentRequired: { type: Boolean, default: true },
    applicationFeePkr: { type: Number, default: 250 },
    requiredDocuments: [documentRequirementSchema],
    createdAt: { type: String },
  },
  { timestamps: true },
);

export const ScholarshipModel = mongoose.model('Scholarship', scholarshipSchema);
