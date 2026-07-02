import { Router } from 'express';
import { createJob, getJobs, getJobById, applyForJob, updateJobStatus } from '../controllers/jobController';
import { protect } from '../middleware/auth';

const router = Router();

// Publicly accessible for viewing jobs
router.get('/', getJobs);
router.get('/:id', getJobById);

// Protected routes
router.use(protect);

router.post('/', createJob); // Creates a job (Employer)
router.post('/:id/apply', applyForJob); // Apply for a job (Worker)
router.patch('/:id/status', updateJobStatus); // Update job status (Employer)

export default router;
