import { Router } from 'express';
import { getNotifications, markAsRead } from '../controllers/notificationController';
import { protect } from '../middleware/auth';

const router = Router();

router.use(protect); // All notification routes require authentication

router.get('/', getNotifications);
router.patch('/:id/read', markAsRead);

export default router;
