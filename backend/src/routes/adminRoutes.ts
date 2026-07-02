import { Router } from 'express';
import { getAdminStats, getAllUsers, updateUserStatus } from '../controllers/adminController';
import { protect, requireRole } from '../middleware/auth';

const router = Router();

// Protect all admin routes and restrict to 'admin' role
router.use(protect);
router.use(requireRole('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.patch('/users/:userId/status', updateUserStatus);

export default router;
