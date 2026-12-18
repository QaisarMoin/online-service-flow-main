import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Tenant from '../models/Tenant.js';
import Service from '../models/Service.js';
import asyncHandler from '../middleware/asyncHandler.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const makeSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
};

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    // Self-healing check for admin accounts without an associated tenant
    if (user.role === 'admin' && !user.tenant) {
      const shopName = `${user.name}'s Cyber Cafe`;
      let slug = makeSlug(shopName);

      // Ensure uniqueness of slug
      const tenantExists = await Tenant.findOne({ slug });
      if (tenantExists) {
        const suffix = Math.floor(1000 + Math.random() * 9000);
        slug = `${slug}-${suffix}`;
      }

      const createdTenant = await Tenant.create({
        name: shopName,
        slug,
        description: `Welcome to ${shopName}`,
        owner: user._id,
        settings: {
          primaryColor: '#3b82f6',
          fontFamily: 'Inter',
          navbarBg: '#ffffff',
          navbarText: '#1e293b',
          footerBg: '#f8fafc',
          footerText: `© ${new Date().getFullYear()} ${shopName}. All rights reserved.`,
          footerTextColor: '#64748b',
          subscriptionStatus: 'active',
          subscriptionPlan: 'Trial',
        }
      });

      user.tenant = createdTenant._id;
      await user.save();

      // Seed initial sample services for the healed Cafe admin
      const initialServices = [
        {
          title: "Aadhar Card Update",
          titleHindi: "आधार कार्ड अपडेट",
          description: "Update your Aadhar card details including name, address, mobile number, and photo",
          descriptionHindi: "अपने आधार कार्ड के विवरण जैसे नाम, पता, मोबाइल नंबर और फोटो अपडेट करें",
          price: 150,
          estimatedTime: "2-3 business days",
          category: "Identity Documents",
          categoryHindi: "पहचान दस्तावेज",
          isPopular: true,
          requiredDocuments: ["Original Aadhar Card", "Proof of Address", "Photograph"],
          requiredDocumentsHindi: ["मूल आधार कार्ड", "पते का प्रमाण", "फोटो"],
          instructions: ["Ensure documents are clear", "Mobile number must be active"],
          instructionsHindi: ["दस्तावेज स्पष्ट होने चाहिए", "मोबाइल नंबर सक्रिय होना चाहिए"],
          formSchema: [
            { type: "text", label: "Full Name", required: true, order: 1 },
            { type: "text", label: "Aadhar Number", required: true, order: 2 },
            { type: "file", label: "Upload Front Aadhar", required: true, order: 3 },
            { type: "file", label: "Upload Back Aadhar", required: true, order: 4 }
          ],
          tenant: createdTenant._id
        },
        {
          title: "Samagra ID Registration/Update",
          titleHindi: "समग्र आईडी पंजीकरण/अपडेट",
          description: "New Samagra ID registration or update existing details for MP government schemes",
          descriptionHindi: "मध्य प्रदेश सरकारी योजनाओं के लिए नई समग्र आईडी पंजीकरण या मौजूदा विवरण अपडेट करें",
          price: 100,
          estimatedTime: "1-2 business days",
          category: "Government ID",
          categoryHindi: "सरकारी आईडी",
          isPopular: false,
          requiredDocuments: ["Ration Card", "Aadhar Card", "Previous Samagra ID (if updating)"],
          requiredDocumentsHindi: ["राशन कार्ड", "आधार कार्ड", "पिछला समग्र आईडी (यदि अपडेट कर रहे हैं)"],
          instructions: ["Name spelling must match Aadhar Card", "All family members must have Aadhar"],
          instructionsHindi: ["नाम की स्पेलिंग आधार कार्ड से मेल खानी चाहिए", "परिवार के सभी सदस्यों के पास आधार होना चाहिए"],
          formSchema: [
            { type: "text", label: "Family ID / Member ID", required: true, order: 1 },
            { type: "text", label: "Applicant Name", required: true, order: 2 },
            { type: "file", label: "Upload Aadhar Card", required: true, order: 3 }
          ],
          tenant: createdTenant._id
        }
      ];
      await Service.insertMany(initialServices);
    }

    if (user.isActive === false) {
      res.status(403);
      throw new Error('Your account has been deactivated. Please contact support.');
    }

    if (user.role === 'admin' && user.tenant) {
      const shop = await Tenant.findById(user.tenant).select('isActive settings.subscriptionStatus');
      if (shop && !shop.isActive) {
        res.status(403);
        throw new Error('Your shop has been disabled by the Super Admin. Please contact support.');
      }
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      tenant: user.tenant,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new user (public - customers only)
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, tenantId } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const resolvedTenantId = (tenantId && tenantId !== 'undefined' && tenantId !== 'null') ? tenantId : undefined;
  if (resolvedTenantId) {
    const shop = await Tenant.findById(resolvedTenantId).select('isActive settings.subscriptionStatus');
    if (!shop) {
      res.status(404);
      throw new Error('Selected shop not found');
    }
    if (!shop.isActive || shop.settings?.subscriptionStatus === 'inactive' || shop.settings?.subscriptionStatus === 'expired') {
      res.status(403);
      throw new Error('This shop is currently suspended and not accepting new registrations');
    }
  }

  // Public registration is restricted to customer role only.
  // Admin accounts can only be created by the Super Admin.
  const user = await User.create({
    name,
    email,
    password,
    role: 'customer',
    // Link customer to the specific Admin's shop
    tenant: resolvedTenantId,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      tenant: user.tenant,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Create an Admin account (Super Admin only)
// @route   POST /api/users/admin
// @access  Private/SuperAdmin
const createAdminBySuperAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, shopName, phone } = req.body;

  if (!name || !email || !password || !shopName) {
    res.status(400);
    throw new Error('Please provide name, email, password, and shop name');
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('User with this email already exists');
  }

  // Generate a unique slug for the shop
  let slug = makeSlug(shopName);
  const tenantExists = await Tenant.findOne({ slug });
  if (tenantExists) {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    slug = `${slug}-${suffix}`;
  }

  // Create the tenant (shop) first
  const createdTenant = await Tenant.create({
    name: shopName,
    slug,
    description: `Welcome to ${shopName}`,
    settings: {
      primaryColor: '#3b82f6',
      fontFamily: 'Inter',
      navbarBg: '#ffffff',
      navbarText: '#1e293b',
      footerBg: '#f8fafc',
      footerText: `© ${new Date().getFullYear()} ${shopName}. All rights reserved.`,
      footerTextColor: '#64748b',
      subscriptionStatus: 'active',
      subscriptionPlan: 'Trial',
    }
  });

  // Create the admin user linked to the tenant
  const user = await User.create({
    name,
    email,
    password,
    role: 'admin',
    tenant: createdTenant._id,
    phone: phone || '',
  });

  // Link owner to tenant
  createdTenant.owner = user._id;
  await createdTenant.save();

  // Seed initial sample services for the new admin
  const initialServices = [
    {
      title: "Aadhar Card Update",
      titleHindi: "आधार कार्ड अपडेट",
      description: "Update your Aadhar card details including name, address, mobile number, and photo",
      descriptionHindi: "अपने आधार कार्ड के विवरण जैसे नाम, पता, मोबाइल नंबर और फोटो अपडेट करें",
      price: 150,
      estimatedTime: "2-3 business days",
      category: "Identity Documents",
      categoryHindi: "पहचान दस्तावेज",
      isPopular: true,
      requiredDocuments: ["Original Aadhar Card", "Proof of Address", "Photograph"],
      requiredDocumentsHindi: ["मूल आधार कार्ड", "पते का प्रमाण", "फोटो"],
      instructions: ["Ensure documents are clear", "Mobile number must be active"],
      instructionsHindi: ["दस्तावेज स्पष्ट होने चाहिए", "मोबाइल नंबर सक्रिय होना चाहिए"],
      formSchema: [
        { type: "text", label: "Full Name", required: true, order: 1 },
        { type: "text", label: "Aadhar Number", required: true, order: 2 },
        { type: "file", label: "Upload Front Aadhar", required: true, order: 3 },
        { type: "file", label: "Upload Back Aadhar", required: true, order: 4 }
      ],
      tenant: createdTenant._id
    },
    {
      title: "Samagra ID Registration/Update",
      titleHindi: "समग्र आईडी पंजीकरण/अपडेट",
      description: "New Samagra ID registration or update existing details for MP government schemes",
      descriptionHindi: "मध्य प्रदेश सरकारी योजनाओं के लिए नई समग्र आईडी पंजीकरण या मौजूदा विवरण अपडेट करें",
      price: 100,
      estimatedTime: "1-2 business days",
      category: "Government ID",
      categoryHindi: "सरकारी आईडी",
      isPopular: false,
      requiredDocuments: ["Ration Card", "Aadhar Card"],
      requiredDocumentsHindi: ["राशन कार्ड", "आधार कार्ड"],
      instructions: ["Name spelling must match Aadhar Card"],
      instructionsHindi: ["नाम की स्पेलिंग आधार कार्ड से मेल खानी चाहिए"],
      formSchema: [
        { type: "text", label: "Family ID / Member ID", required: true, order: 1 },
        { type: "text", label: "Applicant Name", required: true, order: 2 },
        { type: "file", label: "Upload Aadhar Card", required: true, order: 3 }
      ],
      tenant: createdTenant._id
    }
  ];
  await Service.insertMany(initialServices);

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    tenant: createdTenant,
    phone: user.phone,
  });
});

// @desc    Get all Admin users (Super Admin only)
// @route   GET /api/users/admins
// @access  Private/SuperAdmin
const getAdmins = asyncHandler(async (req, res) => {
  const admins = await User.find({ role: 'admin' })
    .select('-password')
    .populate('tenant', 'name slug settings isActive')
    .sort('-createdAt');
  res.json(admins);
});

// @desc    Delete an Admin user and their tenant (Super Admin only)
// @route   DELETE /api/users/admin/:id
// @access  Private/SuperAdmin
const deleteAdminBySuperAdmin = asyncHandler(async (req, res) => {
  const admin = await User.findById(req.params.id);

  if (!admin || admin.role !== 'admin') {
    res.status(404);
    throw new Error('Admin user not found');
  }

  // Delete their tenant if it exists
  if (admin.tenant) {
    await Tenant.deleteOne({ _id: admin.tenant });
    await Service.deleteMany({ tenant: admin.tenant });
  }

  await User.deleteOne({ _id: admin._id });

  res.json({ message: 'Admin and their shop deleted successfully' });

});

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    if (user.isActive === false) {
      res.status(403);
      throw new Error('Your account has been deactivated. Please contact support.');
    }

    if (user.role === 'admin' && user.tenant) {
      const shop = await Tenant.findById(user.tenant).select('isActive settings.subscriptionStatus');
      if (shop && !shop.isActive) {
        res.status(403);
        throw new Error('Your shop has been disabled by the Super Admin. Please contact support.');
      }
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      tenant: user.tenant,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    First-time Super Admin setup (only if no super_admin exists)
// @route   POST /api/users/super-admin/setup
// @access  Public (but locked after first use)
const setupSuperAdmin = asyncHandler(async (req, res) => {
  // Check if a super admin already exists — prevent duplicate super admins
  const existingSuperAdmin = await User.findOne({ role: 'super_admin' });
  if (existingSuperAdmin) {
    res.status(403);
    throw new Error('Super Admin already exists. Setup is locked.');
  }

  const { name, email, password, setupKey } = req.body;

  // Require a secret setup key from environment for security
  const expectedKey = process.env.SUPER_ADMIN_SETUP_KEY || 'mponline-setup-2026';
  if (setupKey !== expectedKey) {
    res.status(401);
    throw new Error('Invalid setup key. Access denied.');
  }

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please provide name, email, and password');
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('Email already in use');
  }

  const superAdmin = await User.create({
    name,
    email,
    password,
    role: 'super_admin',
  });

  res.status(201).json({
    _id: superAdmin._id,
    name: superAdmin.name,
    email: superAdmin.email,
    role: superAdmin.role,
    token: generateToken(superAdmin._id),
  });
});

// @desc    Check if Super Admin setup has been done
// @route   GET /api/users/super-admin/check-setup
// @access  Public
const checkSuperAdminSetup = asyncHandler(async (req, res) => {
  const existingSuperAdmin = await User.findOne({ role: 'super_admin' });
  res.json({ isSetupDone: !!existingSuperAdmin });
});

export { authUser, registerUser, getUserProfile, createAdminBySuperAdmin, getAdmins, deleteAdminBySuperAdmin, setupSuperAdmin, checkSuperAdminSetup };

