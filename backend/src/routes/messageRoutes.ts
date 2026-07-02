import { Router } from 'express';
import { getMessages, getChatContacts } from '../controllers/messageController';
import { protect } from '../middleware/auth';

const router = Router();

router.use(protect); // All message routes require authentication

router.get('/contacts', getChatContacts);
router.get('/:userId', getMessages);

export default router;
