import Tenant from '../models/Tenant.js';
import Service from '../models/Service.js';
import User from '../models/User.js';
import Request from '../models/Request.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Get active public shops for customer selection
// @route   GET /api/tenants/public
// @access  Public
const getPublicTenants = asyncHandler(async (req, res) => {
  const tenants = await Tenant.find({
    isActive: true,
    'settings.subscriptionStatus': { $nin: ['inactive', 'expired'] },
  })
    .select('_id name slug description')
    .sort('name');

  res.json(tenants);
});

// @desc    Get tenant details by slug (Public)
// @route   GET /api/tenants/slug/:slug
// @access  Public
const getTenantBySlug = asyncHandler(async (req, res) => {
  const tenant = await Tenant.findOne({ slug: req.params.slug.toLowerCase() });

  if (tenant) {
    res.json(tenant);
  } else {
    res.status(404);
    throw new Error('Shop not found');
  }
});

// @desc    Get tenant details by id
// @route   GET /api/tenants/:id
// @access  Public/Private
const getTenantById = asyncHandler(async (req, res) => {
  const tenant = await Tenant.findById(req.params.id);

  if (tenant) {
    res.json(tenant);
  } else {
    res.status(404);
    throw new Error('Shop not found');
  }
});

// @desc    Get all tenants with monitoring stats (Super Admin only)
// @route   GET /api/tenants
// @access  Private/SuperAdmin
const getTenants = asyncHandler(async (req, res) => {
  const tenants = await Tenant.find({}).populate('owner', 'name email phone').lean();

  const [serviceCounts, customerCounts, requestStats] = await Promise.all([
    Service.aggregate([
      { $match: { tenant: { $ne: null } } },
      { $group: { _id: '$tenant', count: { $sum: 1 } } },
    ]),
    User.aggregate([
      { $match: { role: 'customer', tenant: { $ne: null } } },
      { $group: { _id: '$tenant', count: { $sum: 1 } } },
    ]),
    Request.aggregate([
      { $match: { tenant: { $ne: null } } },
      {
        $group: {
          _id: '$tenant',
          total: { $sum: 1 },
          pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
          completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } },
          revenue: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, '$amount', 0] } },
        },
      },
    ]),
  ]);

  const toMap = (rows) => new Map(rows.map((r) => [String(r._id), r]));
  const serviceMap = toMap(serviceCounts);
  const customerMap = toMap(customerCounts);
  const requestMap = toMap(requestStats);

  const enriched = tenants.map((t) => {
    const id = String(t._id);
    const reqInfo = requestMap.get(id);
    return {
      ...t,
      stats: {
        services: serviceMap.get(id)?.count || 0,
        customers: customerMap.get(id)?.count || 0,
        requests: reqInfo?.total || 0,
        pendingRequests: reqInfo?.pending || 0,
        completedRequests: reqInfo?.completed || 0,
        revenue: reqInfo?.revenue || 0,
      },
    };
  });

  res.json(enriched);
});

// @desc    Update tenant details/settings (Admin or Super Admin)
// @route   PATCH /api/tenants/:id
// @access  Private
const updateTenant = asyncHandler(async (req, res) => {
  const tenant = await Tenant.findById(req.params.id);

  if (!tenant) {
    res.status(404);
    throw new Error('Shop not found');
  }

  // Ensure authorized user (owner of tenant or super_admin)
  if (req.user.role !== 'super_admin' && tenant.owner?.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this shop');
  }

  // Update properties
  tenant.name = req.body.name || tenant.name;
  tenant.description = req.body.description !== undefined ? req.body.description : tenant.description;
  tenant.logo = req.body.logo !== undefined ? req.body.logo : tenant.logo;
  tenant.isActive = req.body.isActive !== undefined ? req.body.isActive : tenant.isActive;

  if (req.body.settings) {
    tenant.settings = {
      ...tenant.settings,
      ...req.body.settings
    };
  }

  const updatedTenant = await tenant.save();
  res.json(updatedTenant);
});

// @desc    Update tenant subscription (Super Admin only)
// @route   PATCH /api/tenants/:id/subscription
// @access  Private/SuperAdmin
const updateTenantSubscription = asyncHandler(async (req, res) => {
  const tenant = await Tenant.findById(req.params.id);

  if (!tenant) {
    res.status(404);
    throw new Error('Shop not found');
  }

  const { 
    subscriptionStatus, 
    subscriptionPlan, 
    subscriptionExpiresAt,
    lastPaymentAmount,
    lastPaymentMethod,
    lastPaymentDate
  } = req.body;

  tenant.settings.subscriptionStatus = subscriptionStatus !== undefined ? subscriptionStatus : tenant.settings.subscriptionStatus;
  tenant.settings.subscriptionPlan = subscriptionPlan !== undefined ? subscriptionPlan : tenant.settings.subscriptionPlan;
  tenant.settings.subscriptionExpiresAt = subscriptionExpiresAt !== undefined ? subscriptionExpiresAt : tenant.settings.subscriptionExpiresAt;
  
  // Custom settings merge
  if (tenant.settings) {
    if (lastPaymentAmount !== undefined) tenant.settings.lastPaymentAmount = lastPaymentAmount;
    if (lastPaymentMethod !== undefined) tenant.settings.lastPaymentMethod = lastPaymentMethod;
    if (lastPaymentDate !== undefined) tenant.settings.lastPaymentDate = lastPaymentDate;
    // Mark modified so mongoose knows settings object has updated sub-properties
    tenant.markModified('settings');
  }

  const updatedTenant = await tenant.save();
  res.json(updatedTenant);
});

export {
  getPublicTenants,
  getTenantBySlug,
  getTenantById,
  getTenants,
  updateTenant,
  updateTenantSubscription
};
