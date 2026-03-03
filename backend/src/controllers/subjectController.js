import Subject from '../models/Subject.js';
import Enrollment from '../models/Enrollment.js';
import VideoProgress from '../models/VideoProgress.js';

/**
 * Get all published subjects
 */
export const getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.findAll(true);
    res.json({ subjects });
  } catch (error) {
    console.error('Get subjects error:', error);
    res.status(500).json({ error: 'Failed to fetch subjects' });
  }
};

/**
 * Get subject by ID with full tree structure
 */
export const getSubjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    const subjectTree = await Subject.getSubjectTree(id);

    if (!subjectTree) {
      return res.status(404).json({ error: 'Subject not found' });
    }

    // Check enrollment
    let isEnrolled = false;
    let progress = null;

    if (userId) {
      isEnrolled = await Enrollment.isEnrolled(userId, id);
      
      if (isEnrolled) {
        progress = await Enrollment.getProgress(userId, id);
        
        // Add completion status to each video
        const userProgress = await VideoProgress.getUserProgress(userId, id);
        const progressMap = new Map(userProgress.map(p => [p.video_id, p]));

        subjectTree.sections.forEach(section => {
          section.videos.forEach(video => {
            const vp = progressMap.get(video.id);
            video.is_completed = vp ? vp.is_completed : false;
            video.last_position = vp ? vp.last_position_seconds : 0;
          });
        });
      }
    }

    res.json({
      subject: {
        ...subjectTree,
        isEnrolled,
        progress
      }
    });
  } catch (error) {
    console.error('Get subject error:', error);
    res.status(500).json({ error: 'Failed to fetch subject' });
  }
};

/**
 * Enroll in a subject
 */
export const enrollInSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Check if subject exists
    const subject = await Subject.findById(id);
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }

    // Check if already enrolled
    const alreadyEnrolled = await Enrollment.isEnrolled(userId, id);
    if (alreadyEnrolled) {
      return res.status(400).json({ error: 'Already enrolled in this subject' });
    }

    // Create enrollment
    await Enrollment.create(userId, id);

    res.json({ message: 'Successfully enrolled in subject' });
  } catch (error) {
    console.error('Enrollment error:', error);
    res.status(500).json({ error: 'Failed to enroll in subject' });
  }
};
