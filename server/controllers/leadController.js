import Lead from '../models/Lead.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Submit a new shop inquiry lead (Public)
// @route   POST /api/leads
// @access  Public
const createLead = asyncHandler(async (req, res) => {
  const { name, phone, shopName, city } = req.body;

  if (!name?.trim() || !phone?.trim() || !shopName?.trim()) {
    res.status(400);
    throw new Error('Please provide your name, phone number, and shop name');
  }

  const lead = await Lead.create({
    name: name.trim(),
    phone: phone.trim(),
    shopName: shopName.trim(),
    city: city?.trim() || '',
  });

  res.status(201).json(lead);
});

// @desc    Get all leads (Super Admin only)
// @route   GET /api/leads
// @access  Private/SuperAdmin
const getLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find({}).sort('-createdAt');
  res.json(leads);
});

// @desc    Update lead status (Super Admin only)
// @route   PATCH /api/leads/:id
// @access  Private/SuperAdmin
const updateLeadStatus = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  if (req.body.status) {
    lead.status = req.body.status;
  }
  const updated = await lead.save();
  res.json(updated);
});

export { createLead, getLeads, updateLeadStatus };
