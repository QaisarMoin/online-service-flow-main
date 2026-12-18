import express from 'express';
const router = express.Router();
import {
  getPublicTenants,
  getTenantBySlug,
  getTenantById,
  getTenants,
  updateTenant,
  updateTenantSubscription
} from '../controllers/tenantController.js';
import { protect, superAdmin } from '../middleware/authMiddleware.js';

// Public endpoints
router.get('/public', getPublicTenants);
router.get('/slug/:slug', getTenantBySlug);
router.get('/:id', getTenantById);

// Protected endpoints
router.route('/')
  .get(protect, superAdmin, getTenants);

router.route('/:id')
  .patch(protect, updateTenant);

router.route('/:id/subscription')
  .patch(protect, superAdmin, updateTenantSubscription);

export default router;
