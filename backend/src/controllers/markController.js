const pool = require('../db/pool');
const { validationResult } = require('express-validator');

const handleValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  return null;
};

// GET /subjects  (for dropdown)
const getAllSubjects = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name FROM subjects ORDER BY name ASC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// POST /students/:id/marks
const addMark = async (req, res) => {
  const validationError = handleValidation(req, res);
  if (validationError) return;

  try {
    const { id: student_id } = req.params;
    const { subject_id, score, max_score = 100, exam_date } = req.body;

    // Verify student exists
    const studentCheck = await pool.query('SELECT id FROM students WHERE id = $1', [student_id]);
    if (studentCheck.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Verify subject exists
    const subjectCheck = await pool.query('SELECT id FROM subjects WHERE id = $1', [subject_id]);
    if (subjectCheck.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }

    const result = await pool.query(
      `INSERT INTO marks (student_id, subject_id, score, max_score, exam_date)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, student_id, subject_id, score, max_score, exam_date, created_at`,
      [student_id, subject_id, score, max_score, exam_date || new Date().toISOString().split('T')[0]]
    );

    // Fetch with subject name
    const markWithSubject = await pool.query(
      `SELECT m.id, m.score, m.max_score, m.exam_date, sub.name AS subject_name
       FROM marks m JOIN subjects sub ON sub.id = m.subject_id WHERE m.id = $1`,
      [result.rows[0].id]
    );

    res.status(201).json({ success: true, data: markWithSubject.rows[0], message: 'Mark added successfully' });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ success: false, message: 'Mark for this subject on this date already exists' });
    }
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// PUT /marks/:markId
const updateMark = async (req, res) => {
  const validationError = handleValidation(req, res);
  if (validationError) return;

  try {
    const { markId } = req.params;
    const { score, max_score } = req.body;

    const result = await pool.query(
      `UPDATE marks SET score = $1, max_score = $2, updated_at = NOW()
       WHERE id = $3 RETURNING id, score, max_score, exam_date`,
      [score, max_score || 100, markId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Mark not found' });
    }

    res.json({ success: true, data: result.rows[0], message: 'Mark updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// DELETE /marks/:markId
const deleteMark = async (req, res) => {
  try {
    const { markId } = req.params;

    const result = await pool.query('DELETE FROM marks WHERE id = $1 RETURNING id', [markId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Mark not found' });
    }

    res.json({ success: true, message: 'Mark deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = { getAllSubjects, addMark, updateMark, deleteMark };
