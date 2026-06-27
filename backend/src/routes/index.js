const express = require('express');
const router  = express.Router();

const { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const { getAllSubjects, addMark, updateMark, deleteMark } = require('../controllers/markController');
const { studentValidators, markValidators, markUpdateValidators } = require('../middleware/validators');

// ---------- Student routes ----------
router.get   ('/students',     getAllStudents);
router.get   ('/students/:id', getStudentById);
router.post  ('/students',     studentValidators, createStudent);
router.put   ('/students/:id', studentValidators, updateStudent);
router.delete('/students/:id', deleteStudent);

// ---------- Marks routes ----------
router.get   ('/subjects',               getAllSubjects);
router.post  ('/students/:id/marks',     markValidators,       addMark);
router.put   ('/marks/:markId',          markUpdateValidators, updateMark);
router.delete('/marks/:markId',          deleteMark);

module.exports = router;
