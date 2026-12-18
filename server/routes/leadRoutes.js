import express from 'express';
import { createLead, getLeads, updateLeadStatus } from '../controllers/leadController.js';
import { protect, superAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(createLead)
  .get(protect, superAdmin, getLeads);

router.route('/:id')
  .patch(protect, superAdmin, updateLeadStatus);

export default router;
