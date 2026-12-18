import mongoose from 'mongoose';

const adminUserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: 'Scholar Motive Admin' },
    role: { type: String, default: 'admin' },
  },
  { timestamps: true },
);

export const AdminUserModel = mongoose.model('AdminUser', adminUserSchema);
