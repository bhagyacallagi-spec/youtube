import Video from '../models/Video.js';
import Enrollment from '../models/Enrollment.js';
import VideoProgress from '../models/VideoProgress.js';

/**
 * Get video by ID with unlock status
 */
export const getVideoById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    const video = await Video.findById(id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    // If user is authenticated, check unlock status
    let isUnlocked = true;
    let previousVideo = null;

    if (userId) {
      // Check if enrolled in the subject
      const enrolled = await Enrollment.isEnrolled(userId, video.subject_id);
      
      if (!enrolled) {
        // Auto-enroll on first video access
        await Enrollment.create(userId, video.subject_id);
      }

      // Check if video is unlocked
      isUnlocked = await Video.isVideoUnlocked(userId, id);

      if (!isUnlocked) {
        // Get the first incomplete previous video
        const [incompleteVideos] = await pool.query(
          `SELECT v.id, v.title
           FROM videos v
           LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
           WHERE v.section_id = (SELECT section_id FROM videos WHERE id = ?)
           AND v.order_index < (SELECT order_index FROM videos WHERE id = ?)
           AND (vp.is_completed = FALSE OR vp.is_completed IS NULL)
           ORDER BY v.order_index ASC
           LIMIT 1`,
          [userId, id, id]
        );
        
        if (incompleteVideos.length > 0) {
          previousVideo = incompleteVideos[0];
        }
      }

      // Get user's progress for this video
      const progress = await VideoProgress.findByUserAndVideo(userId, id);
      video.lastPosition = progress ? progress.last_position_seconds : 0;
      video.isCompleted = progress ? progress.is_completed : false;
    }

    // Get previous and next videos for navigation
    const prevVideo = await Video.getPreviousVideo(id);
    const nextVideo = await Video.getNextVideo(id);

    res.json({
      video: {
        ...video,
        isUnlocked,
        previousVideoId: previousVideo ? previousVideo.id : prevVideo?.id,
        previousVideoTitle: previousVideo ? previousVideo.title : prevVideo?.title,
        nextVideoId: nextVideo?.id,
        nextVideoTitle: nextVideo?.title
      }
    });
  } catch (error) {
    console.error('Get video error:', error);
    res.status(500).json({ error: 'Failed to fetch video' });
  }
};

/**
 * Get all videos in a section
 */
export const getVideosBySectionId = async (req, res) => {
  try {
    const { sectionId } = req.params;
    const userId = req.user?.userId;

    const videos = await Video.findBySectionId(sectionId);

    // Add progress info if user is authenticated
    if (userId) {
      for (const video of videos) {
        const progress = await VideoProgress.findByUserAndVideo(userId, video.id);
        video.lastPosition = progress ? progress.last_position_seconds : 0;
        video.isCompleted = progress ? progress.is_completed : false;
        video.isUnlocked = await Video.isVideoUnlocked(userId, video.id);
      }
    } else {
      // Mark all as unlocked for non-authenticated users (preview mode)
      videos.forEach(video => {
        video.isUnlocked = true;
        video.lastPosition = 0;
        video.isCompleted = false;
      });
    }

    res.json({ videos });
  } catch (error) {
    console.error('Get videos error:', error);
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
};
