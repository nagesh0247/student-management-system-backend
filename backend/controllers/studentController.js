const Student = require('../models/Student');

// 1. POST /students - Add a new student
exports.createStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;
        
        // Create a new student instance
        const newStudent = new Student({ name, email, age, course });
        
        // Save to database (this triggers our schema validations)
        const savedStudent = await newStudent.save();
        
        // Send success response
        res.status(201).json({
            success: true,
            message: 'Student added successfully!',
            data: savedStudent
        });
    } catch (error) {
        // Handle database duplicate email error (code 11000)
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email address is already in use by another student.'
            });
        }
        
        // Handle model validation errors (e.g., age <= 0, name < 3 chars)
        if (error.name === 'ValidationError') {
            const errorMessages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: errorMessages.join(', ')
            });
        }
        
        // General server error fallback
        res.status(500).json({
            success: false,
            message: 'Internal Server Error. Failed to add student.'
        });
    }
};

// 2. GET /students - Fetch all students
exports.getStudents = async (req, res) => {
    try {
        // Fetch all students and sort by newest first (descending createdAt)
        const students = await Student.find().sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal Server Error. Failed to fetch students.'
        });
    }
};

// 3. GET /students/:id - Fetch single student by ID
exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        // Check if student exists
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found.'
            });
        }
        
        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        // If ID format is invalid, Mongoose throws a CastError
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format.'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Internal Server Error. Failed to fetch student details.'
        });
    }
};

// 4. PUT /students/:id - Update student details
exports.updateStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;
        
        // Find by ID and update. Set options:
        // - new: true (returns updated document instead of old one)
        // - runValidators: true (ensures validations run during updates)
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            { name, email, age, course },
            { new: true, runValidators: true }
        );
        
        // Check if student exists
        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: 'Student not found.'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Student details updated successfully!',
            data: updatedStudent
        });
    } catch (error) {
        // Handle duplicate email issue during update
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email address is already in use by another student.'
            });
        }
        
        // Handle model validation errors
        if (error.name === 'ValidationError') {
            const errorMessages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: errorMessages.join(', ')
            });
        }
        
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format.'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Internal Server Error. Failed to update student.'
        });
    }
};

// 5. DELETE /students/:id - Delete student record
exports.deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        
        // Check if student exists
        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: 'Student not found.'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Student record deleted successfully!',
            data: deletedStudent
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format.'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Internal Server Error. Failed to delete student.'
        });
    }
};
