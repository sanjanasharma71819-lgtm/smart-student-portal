const express = require('express');
const router = express.Router();
const { getStudents, getStudentById, createStudent, updateStudent, deleteStudent, seedStudents } = require('../controllers/studentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validationMiddleware');
const { studentSchema } = require('../validators/studentValidator');

router.get('/', protect, getStudents);
router.get('/:id', protect, getStudentById);
router.post('/', protect, adminOnly, validateRequest(studentSchema), createStudent);
router.post('/seed', protect, adminOnly, seedStudents);
router.put('/:id', protect, adminOnly, validateRequest(studentSchema), updateStudent);
router.delete('/:id', protect, adminOnly, deleteStudent);

module.exports = router;
