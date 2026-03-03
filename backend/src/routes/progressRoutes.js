import express from 'express';
import { getVideoById, getVideosBySectionId } from '../controllers/videoController.js';
import { updateProgress, markVideoComplete, getSubjectProgress } from '../controllers/progressController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Video routes
// GET /api/videos/:id - Get video by ID
router.get('/:id', authenticateToken, getVideoById);

// GET /api/videos/section/:sectionId - Get all videos in a section
router.get('/section/:sectionId', authenticateToken, getVideosBySectionId);

// Progress routes
// POST /api/progress/update - Update video progress
router.post('/update', authenticateToken, updateProgress);

// POST /api/progress/complete/:videoId - Mark video as complete
router.post('/complete/:videoId', authenticateToken, markVideoComplete);

// GET /api/progress/subject/:subjectId - Get user's progress for a subject
router.get('/subject/:subjectId', authenticateToken, getSubjectProgress);

export default router;
