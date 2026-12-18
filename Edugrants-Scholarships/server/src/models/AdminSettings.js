import mongoose from 'mongoose';

const paymentMethodSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    accountTitle: { type: String, required: true },
    accountNumber: { type: String, required: true },
    instructions: { type: String, default: '' },
    enabled: { type: Boolean, default: true },
  },
  { _id: false },
);

const adminSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'singleton', unique: true },
    platformTitle: { type: String, default: 'Scholar Motive' },
    district: { type: String, default: 'Dera Ismail Khan, KP, Pakistan' },
    contactPhone: { type: String, default: '03369057588' },
    contactEmail: { type: String, default: 'scholarmotive2@gmail.com' },
    defaultPaymentRequired: { type: Boolean, default: true },
    defaultApplicationFeePkr: { type: Number, default: 250 },
    globalPaymentInstructions: {
      type: String,
      default:
        'Send the application processing fee to one of the official accounts below, then enter your Transaction ID (TID), Sender Mobile Number, Account Title, and upload your payment screenshot.',
    },
    paymentMethods: [paymentMethodSchema],
    defaultRequiredDocCategories: [{ type: String }],
    defaultOptionalDocCategories: [{ type: String }],
    requireSupportSectionByDefault: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const AdminSettingsModel = mongoose.model('AdminSettings', adminSettingsSchema);
