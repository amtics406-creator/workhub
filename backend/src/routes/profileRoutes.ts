import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/profileController';
import { protect } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// All profile routes must be protected
router.use(protect);

router.get('/me', getProfile);
router.put('/me', upload.single('profileImage'), updateProfile);

export default router;
