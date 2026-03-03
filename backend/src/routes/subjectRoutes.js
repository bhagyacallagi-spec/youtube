import express from 'express';
import { getAllSubjects, getSubjectById, enrollInSubject } from '../controllers/subjectController.js';
import { authenticateToken, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/subjects - Get all published subjects
router.get('/', optionalAuth, getAllSubjects);

// GET /api/subjects/:id/tree - Get subject with full tree structure
router.get('/:id/tree', optionalAuth, getSubjectById);

// POST /api/subjects/:id/enroll - Enroll in a subject
router.post('/:id/enroll', authenticateToken, enrollInSubject);

export default router;
