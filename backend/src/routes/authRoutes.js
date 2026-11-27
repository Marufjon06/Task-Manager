const express = require('express'); 
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

function createToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Iltimos, name, email, password kerak' });
        }

        const user = await User.create({ name, email, password });
        res.status(201).json({
            token: createToken(user._id),
            user: {id: user._id, name: user.name, email: user.email },
        });
    } catch (error) {
        next(error);
    }
});

router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({message: "Email yoki parol noto'g'ri" });
        }

        res.json({
            token: createToken(user._id),
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;