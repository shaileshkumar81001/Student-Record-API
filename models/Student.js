const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'], // Basic Validation
        trim: true
    },
    course: {
        type: String,
        required: [true, 'Course is required'], // Basic Validation
        trim: true
    },
    age: {
        type: Number,
        min: 0
    },
    city: {
        type: String,
        default: 'Unspecified'
    }
}, { timestamps: true }); // Adds createdAt and updatedAt automatically

module.exports = mongoose.model('Student', studentSchema);