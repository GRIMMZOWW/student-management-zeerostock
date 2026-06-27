const pool = require('../db/pool');
const { validationResult } = require('express-validator');

// Helper: format validation errors
const handleValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  return null;
};

// GET /students?page=1&limit=10&search=
const getAllStudents = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = '' } = req.query;

    page  = Math.max(1, parseInt(page)  || 1);
    limit = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const offset = (page - 1) * limit;

    const searchPattern = `%${search}%`;

    const countQuery = `
      SELECT COUNT(*) FROM students
      WHERE first_name ILIKE $1 OR last_name ILIKE $1 OR email ILIKE $1 OR class ILIKE $1
    `;

    const dataQuery = `
      SELECT
        s.id, s.first_name, s.last_name, s.email,
        s.phone, s.dob, s.class, s.created_at,
        COALESCE(ROUND(AVG(m.score), 2), NULL) AS average_score,
        COUNT(m.id)::int AS total_marks
      FROM students s
      LEFT JOIN marks m ON m.student_id = s.id
      WHERE s.first_name ILIKE $1 OR s.last_name ILIKE $1
         OR s.email ILIKE $1 OR s.class ILIKE $1
      GROUP BY s.id
      ORDER BY s.created_at DESC
      LIMIT $2 OFFSET $3
    `;

    const [countResult, dataResult] = await Promise.all([
      pool.query(countQuery, [searchPattern]),
      pool.query(dataQuery,  [searchPattern, limit, offset]),
    ]);

    const total      = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: dataResult.rows,
      pagination: { total, page, limit, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// GET /students/:id  (with marks)
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const studentResult = await pool.query(
      `SELECT id, first_name, last_name, email, phone, dob, class, created_at, updated_at
       FROM students WHERE id = $1`,
      [id]
    );

    if (studentResult.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const marksResult = await pool.query(
      `SELECT m.id, m.score, m.max_score, m.exam_date, m.created_at,
              sub.id AS subject_id, sub.name AS subject_name
       FROM marks m
       JOIN subjects sub ON sub.id = m.subject_id
       WHERE m.student_id = $1
       ORDER BY m.exam_date DESC, sub.name ASC`,
      [id]
    );

    const student = studentResult.rows[0];
    student.marks = marksResult.rows;
    student.average_score =
      student.marks.length > 0
        ? parseFloat(
            (student.marks.reduce((sum, m) => sum + parseFloat(m.score), 0) / student.marks.length).toFixed(2)
          )
        : null;

    res.json({ success: true, data: student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// POST /students
const createStudent = async (req, res) => {
  const validationError = handleValidation(req, res);
  if (validationError) return;

  try {
    const { first_name, last_name, email, phone, dob, class: studentClass } = req.body;

    const result = await pool.query(
      `INSERT INTO students (first_name, last_name, email, phone, dob, class)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, first_name, last_name, email, phone, dob, class, created_at`,
      [first_name.trim(), last_name.trim(), email.trim().toLowerCase(), phone || null, dob || null, studentClass || null]
    );

    res.status(201).json({ success: true, data: result.rows[0], message: 'Student created successfully' });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ success: false, message: 'A student with this email already exists' });
    }
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// PUT /students/:id
const updateStudent = async (req, res) => {
  const validationError = handleValidation(req, res);
  if (validationError) return;

  try {
    const { id } = req.params;
    const { first_name, last_name, email, phone, dob, class: studentClass } = req.body;

    const result = await pool.query(
      `UPDATE students
       SET first_name = $1, last_name = $2, email = $3,
           phone = $4, dob = $5, class = $6, updated_at = NOW()
       WHERE id = $7
       RETURNING id, first_name, last_name, email, phone, dob, class, updated_at`,
      [first_name.trim(), last_name.trim(), email.trim().toLowerCase(), phone || null, dob || null, studentClass || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, data: result.rows[0], message: 'Student updated successfully' });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ success: false, message: 'A student with this email already exists' });
    }
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// DELETE /students/:id
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM students WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent };
