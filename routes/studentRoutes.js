const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Fetch all students
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Add new student
router.post('/', async (req, res) => {
    try {
        const { name, course, age, city } = req.body;
        
        // Create new student instance
        const newStudent = new Student({ name, course, age, city });
        
        // Save to database
        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        
        res.status(400).json({ message: error.message });
    }
});


// Update student info
router.put('/:id', async (req, res) => {
    try {
        // { new: true } returns the updated document instead of the old one
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(updatedStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;