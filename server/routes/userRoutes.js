import express from 'express';
const router = express.Router();
import { authUser, registerUser, getUserProfile, createAdminBySuperAdmin, getAdmins, deleteAdminBySuperAdmin, setupSuperAdmin, checkSuperAdminSetup } from '../controllers/userController.js';
import { protect, superAdmin } from '../middleware/authMiddleware.js';

router.post('/', registerUser);
router.post('/login', authUser);
router.get('/profile', protect, getUserProfile);

// Super Admin setup (public but locked after first use)
router.get('/super-admin/check-setup', checkSuperAdminSetup);
router.post('/super-admin/setup', setupSuperAdmin);

// Super Admin only routes
router.get('/admins', protect, superAdmin, getAdmins);
router.post('/admin', protect, superAdmin, createAdminBySuperAdmin);
router.delete('/admin/:id', protect, superAdmin, deleteAdminBySuperAdmin);

export default router;
