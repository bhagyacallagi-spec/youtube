import VideoProgress from '../models/VideoProgress.js';
import Video from '../models/Video.js';

/**
 * Update video progress
 */
export const updateProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { videoId, position } = req.body;

    if (!videoId || position === undefined) {
      return res.status(400).json({ error: 'videoId and position are required' });
    }

    // Verify video exists
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    // Update progress
    await VideoProgress.upsert(userId, videoId, position, false);

    res.json({ message: 'Progress updated successfully' });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ error: 'Failed to update progress' });
  }
};

/**
 * Mark video as complete
 */
export const markVideoComplete = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { videoId } = req.params;

    // Verify video exists
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    // Mark as complete
    await VideoProgress.markComplete(userId, videoId);

    res.json({ message: 'Video marked as complete' });
  } catch (error) {
    console.error('Mark complete error:', error);
    res.status(500).json({ error: 'Failed to mark video as complete' });
  }
};

/**
 * Get user's progress for a subject
 */
export const getSubjectProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { subjectId } = req.params;

    const progress = await VideoProgress.getUserProgress(userId, subjectId);

    res.json({ progress });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ error: 'Failed to get progress' });
  }
};
