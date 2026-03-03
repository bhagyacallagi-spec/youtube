import pool from '../config/database.js';

class VideoProgress {
  static async upsert(userId, videoId, positionSeconds, isCompleted = false) {
    const [result] = await pool.query(
      `INSERT INTO video_progress (user_id, video_id, last_position_seconds, is_completed)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE 
         last_position_seconds = VALUES(last_position_seconds),
         is_completed = VALUES(is_completed),
         completed_at = CASE WHEN VALUES(is_completed) = TRUE THEN NOW() ELSE completed_at END`,
      [userId, videoId, positionSeconds, isCompleted]
    );
    return result.insertId;
  }

  static async findByUserAndVideo(userId, videoId) {
    const [rows] = await pool.query(
      'SELECT * FROM video_progress WHERE user_id = ? AND video_id = ?',
      [userId, videoId]
    );
    return rows[0] || null;
  }

  static async markComplete(userId, videoId) {
    const [result] = await pool.query(
      'UPDATE video_progress SET is_completed = TRUE, completed_at = NOW() WHERE user_id = ? AND video_id = ?',
      [userId, videoId]
    );
    return result.affectedRows > 0;
  }

  static async updatePosition(userId, videoId, positionSeconds) {
    const [result] = await pool.query(
      'UPDATE video_progress SET last_position_seconds = ? WHERE user_id = ? AND video_id = ?',
      [positionSeconds, userId, videoId]
    );
    return result.affectedRows > 0;
  }

  static async getUserProgress(userId, subjectId) {
    const [rows] = await pool.query(
      `SELECT v.id as video_id, v.title, vp.last_position_seconds, vp.is_completed, vp.completed_at
       FROM videos v
       JOIN sections s ON v.section_id = s.id
       LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
       WHERE s.subject_id = ?
       ORDER BY s.order_index, v.order_index`,
      [userId, subjectId]
    );
    return rows;
  }
}

export default VideoProgress;
