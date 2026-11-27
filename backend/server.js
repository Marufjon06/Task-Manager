require('dotenv').config();

// .env bo'lmasa ham ishlashi uchun zaxira kalit
process.env.JWT_SECRET = process.env.JWT_SECRET || 'task_manager_maxfiy_kalit_123';

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { connectDatabase } = require('./src/database/database');
const User = require('./src/models/User');
const authRoutes = require('./src/routes/authRoutes');
const taskRoutes = require('./src/routes/taskRoutes');

const app = express();

// ================== MIDDLEWARE FUNKSIYALAR ==================

// 1. Har bir so'rovni konsolga yozadi
function logger(req, res, next) {
    console.log(req.method, req.url);
    next();
}

// 2. JWT tokenni tekshiradi, to'g'ri bo'lsa req.user ga foydalanuvchini qo'yadi
async function authMiddleware(req, res, next) {
    try {
        const header = req.headers.authorization;
        if (!header || !header.startsWith('Bearer ')) {
            return res.status(401).send('User is unauthenticated');
        }

        const token = header.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
            return res.status(401).send('User is unauthenticated');
        }

        req.user = user;
        next();
    } catch (error) {
        console.log('Auth xatosi:', error.message);
        res.status(401).send('Token yaroqsiz yoki muddati tugagan');
    }
}

// 3. Topilmagan URL uchun 404
function notFound(req, res) {
    res.status(404).json({ message: 'Topilmadi' });
}

// 4. Barcha xatolar shu yerga tushadi (4 ta parametr bo'lishi shart)
function errorHandler(err, req, res, next) {
    console.log(err);
    let status = 500;
    let message = 'Server xatosi';

    if (err.name === 'ValidationError') { status = 400; message = err.message; }
    if (err.name === 'CastError') { status = 400; message = "ID noto'g'ri"; }
    if (err.code === 11000) { status = 409; message = 'Bu email allaqachon bor'; }

    res.status(status).json({ message });
}

// ================== MIDDLEWARE'LARNI ULASH ==================
app.use(cors());
app.use(express.json());
app.use(logger);

// ================== ROUTE'LAR ==================
app.get('/health', (req, res) => {
    res.send('Health check passed');
});

app.use('/auth', authRoutes);                      // register, login (token kerak emas)
app.get('/auth/me', authMiddleware, (req, res) => {
    res.json({ user: req.user });                  // token kerak
});
app.use('/tasks', authMiddleware, taskRoutes);     // hamma /tasks route'lari himoyalangan

// ================== OXIRIDA ==================
app.use(notFound);
app.use(errorHandler);

// ================== SERVERNI ISHGA TUSHIRISH ==================
Setup();   // <-- shu qator bo'lmasa, server jim tugaydi

async function Setup() {
    await connectDatabase();

    app.listen(7777, () => {
        console.log('Server is running on port 7777');
    });
}