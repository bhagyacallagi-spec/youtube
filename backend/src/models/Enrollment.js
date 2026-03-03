import pool from '../config/database.js';

class Enrollment {
  static async create(userId, subjectId) {
    const [result] = await pool.query(
      'INSERT INTO enrollments (user_id, subject_id) VALUES (?, ?) ON DUPLICATE KEY UPDATE enrolled_at = NOW()',
      [userId, subjectId]
    );
    return result.insertId;
  }

  static async findByUserId(userId) {
    const [rows] = await pool.query(
      `SELECT e.*, s.title, s.slug, s.description
       FROM enrollments e
       JOIN subjects s ON e.subject_id = s.id
       WHERE e.user_id = ?
       ORDER BY e.enrolled_at DESC`,
      [userId]
    );
    return rows;
  }

  static async findEnrollment(userId, subjectId) {
    const [rows] = await pool.query(
      'SELECT * FROM enrollments WHERE user_id = ? AND subject_id = ?',
      [userId, subjectId]
    );
    return rows[0] || null;
  }

  static async isEnrolled(userId, subjectId) {
    const enrollment = await this.findEnrollment(userId, subjectId);
    return !!enrollment;
  }

  static async getProgress(userId, subjectId) {
    const [rows] = await pool.query(
      `SELECT 
        COUNT(DISTINCT v.id) as total_videos,
        COUNT(DISTINCT CASE WHEN vp.is_completed = TRUE THEN v.id END) as completed_videos,
        AVG(vp.last_position_seconds) as avg_position
       FROM enrollments e
       JOIN sections s ON e.subject_id = s.subject_id
       JOIN videos v ON s.id = v.section_id
       LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
       WHERE e.user_id = ? AND e.subject_id = ?`,
      [userId, userId, subjectId]
    );

    return rows[0];
  }
}

export default Enrollment;
