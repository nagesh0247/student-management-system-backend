const mongoose = require('mongoose');

// Define the Student Schema with strict validations as requested
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Student name is required'],
        minlength: [3, 'Name must be at least 3 characters long'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true, // Ensures email uniqueness in the collection
        trim: true,
        lowercase: true,
        // Standard regular expression to validate email format
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address'
        ]
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [1, 'Age must be greater than 0']
    },
    course: {
        type: String,
        required: [true, 'Course is required'],
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now // Automatically set when student is registered
    }
});

// Create and export the Student model
module.exports = mongoose.model('Student', studentSchema);
