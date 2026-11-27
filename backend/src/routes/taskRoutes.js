const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

router.get('/', async (req, res, next) => {
    try {
        const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        next(error);
    }
});

router.post('/', async (req, res, next) => {
    try {
        const {title } = req.body;
        if (!title) return res.status(400).json({ message: 'title kerak' });

        const task = await Task.create({ title, user: req.user._id });
        res.status(201).json(task);
    } catch (error) {
        next(error)
    }
});

router.put('/:id', async (req, res, next) => {
    try {
        const {title, completed } = req.body;
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id }, 
            { title, completed },
            { new: true, omitUndefined: true }
        );
        if (!task) return res.status(404).json({ message: 'Vazifa topilmadi' });
        res.json(task);
    } catch (error) {
        next(error);
    }
});

router.delete('/:id', async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!task) return res.status(404).json({ message: 'Vazifa topilmadi' });
        res.json({ message: "O'chirildi" });
    } catch (error) {
        next(error);
    }
});

module.exports = router
