import mongoose from 'mongoose';

const tenantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  description: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  logo: String,
  settings: {
    primaryColor: { type: String, default: '#3b82f6' },
    fontFamily: { type: String, default: 'Inter' },
    navbarBg: { type: String, default: '#ffffff' },
    navbarText: { type: String, default: '#1e293b' },
    footerBg: { type: String, default: '#f8fafc' },
    footerText: { type: String, default: 'All rights reserved.' },
    footerTextColor: { type: String, default: '#64748b' },
    subscriptionStatus: { type: String, enum: ['active', 'inactive', 'expired'], default: 'active' },
    subscriptionPlan: { type: String, default: 'Trial' },
    subscriptionExpiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days default
    },
    allowCustomServices: { type: Boolean, default: true },
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const Tenant = mongoose.model('Tenant', tenantSchema);
export default Tenant;
