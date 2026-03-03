import pool from '../config/database.js';

class Video {
  static async findById(id) {
    const [rows] = await pool.query(
      `SELECT v.*, s.title as section_title, s.subject_id
       FROM videos v
       JOIN sections s ON v.section_id = s.id
       WHERE v.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  static async findBySectionId(sectionId) {
    const [rows] = await pool.query(
      'SELECT * FROM videos WHERE section_id = ? ORDER BY order_index ASC',
      [sectionId]
    );
    return rows;
  }

  static async getPreviousVideo(videoId) {
    const [rows] = await pool.query(
      `SELECT v.* FROM videos v
       WHERE v.section_id = (SELECT section_id FROM videos WHERE id = ?)
       AND v.order_index < (SELECT order_index FROM videos WHERE id = ?)
       ORDER BY v.order_index DESC
       LIMIT 1`,
      [videoId, videoId]
    );
    return rows[0] || null;
  }

  static async getNextVideo(videoId) {
    const [rows] = await pool.query(
      `SELECT v.* FROM videos v
       WHERE v.section_id = (SELECT section_id FROM videos WHERE id = ?)
       AND v.order_index > (SELECT order_index FROM videos WHERE id = ?)
       ORDER BY v.order_index ASC
       LIMIT 1`,
      [videoId, videoId]
    );
    return rows[0] || null;
  }

  static async isVideoUnlocked(userId, videoId) {
    // Check if all previous videos are completed
    const [result] = await pool.query(
      `SELECT COUNT(*) as incomplete_count
       FROM videos v
       LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
       WHERE v.section_id = (SELECT section_id FROM videos WHERE id = ?)
       AND v.order_index < (SELECT order_index FROM videos WHERE id = ?)
       AND (vp.is_completed = FALSE OR vp.is_completed IS NULL)`,
      [userId, videoId, videoId]
    );

    return result[0].incomplete_count === 0;
  }

  static async create({ sectionId, title, description, youtubeUrl, orderIndex, durationSeconds }) {
    const [result] = await pool.query(
      'INSERT INTO videos (section_id, title, description, youtube_url, order_index, duration_seconds) VALUES (?, ?, ?, ?, ?, ?)',
      [sectionId, title, description, youtubeUrl, orderIndex, durationSeconds]
    );
    return result.insertId;
  }
}

export default Video;
