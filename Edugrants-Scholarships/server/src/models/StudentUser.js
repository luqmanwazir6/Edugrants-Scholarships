import mongoose from 'mongoose';

const studentUserSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, index: true },
    rawPhone: { type: String, required: true },
    email: { type: String, default: '', lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);

export const StudentUserModel = mongoose.model('StudentUser', studentUserSchema);
