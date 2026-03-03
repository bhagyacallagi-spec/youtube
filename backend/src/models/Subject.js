import pool from '../config/database.js';

class Subject {
  static async findAll(publishedOnly = false) {
    const query = publishedOnly 
      ? 'SELECT * FROM subjects WHERE is_published = TRUE ORDER BY created_at DESC'
      : 'SELECT * FROM subjects ORDER BY created_at DESC';
    
    const [rows] = await pool.query(query);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT * FROM subjects WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  static async findBySlug(slug) {
    const [rows] = await pool.query(
      'SELECT * FROM subjects WHERE slug = ?',
      [slug]
    );
    return rows[0] || null;
  }

  static async create({ title, slug, description, isPublished = false }) {
    const [result] = await pool.query(
      'INSERT INTO subjects (title, slug, description, is_published) VALUES (?, ?, ?, ?)',
      [title, slug, description, isPublished]
    );
    return result.insertId;
  }

  static async update(id, { title, slug, description, isPublished }) {
    const [result] = await pool.query(
      'UPDATE subjects SET title = ?, slug = ?, description = ?, is_published = ? WHERE id = ?',
      [title, slug, description, isPublished, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM subjects WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  static async getSubjectTree(subjectId) {
    // Get subject with all sections and videos
    const [subjects] = await pool.query(
      `SELECT s.*, 
        (SELECT COUNT(*) FROM enrollments e WHERE e.subject_id = s.id) as enrollment_count
       FROM subjects s 
       WHERE s.id = ?`,
      [subjectId]
    );

    if (!subjects[0]) return null;

    const [sections] = await pool.query(
      `SELECT * FROM sections WHERE subject_id = ? ORDER BY order_index ASC`,
      [subjectId]
    );

    const tree = { ...subjects[0], sections: [] };

    for (const section of sections) {
      const [videos] = await pool.query(
        `SELECT * FROM videos WHERE section_id = ? ORDER BY order_index ASC`,
        [section.id]
      );

      tree.sections.push({
        ...section,
        videos: videos || []
      });
    }

    return tree;
  }
}

export default Subject;
