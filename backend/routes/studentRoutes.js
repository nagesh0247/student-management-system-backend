const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Route path relative to /api/students

// 1. Add student (POST /api/students)
// 2. Fetch all students (GET /api/students)
router.route('/')
    .post(studentController.createStudent)
    .get(studentController.getStudents);

// 3. Fetch single student by ID (GET /api/students/:id)
// 4. Update student details (PUT /api/students/:id)
// 5. Delete student record (DELETE /api/students/:id)
router.route('/:id')
    .get(studentController.getStudentById)
    .put(studentController.updateStudent)
    .delete(studentController.deleteStudent);

module.exports = router;
