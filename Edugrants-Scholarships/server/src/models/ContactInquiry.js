import mongoose from 'mongoose';

const contactInquirySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: String, required: true },
  },
  { timestamps: true },
);

export const ContactInquiryModel = mongoose.model('ContactInquiry', contactInquirySchema);
