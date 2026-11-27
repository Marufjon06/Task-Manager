const mongoose = require('mongoose');

const DATABASE_URL = 'mongodb+srv://taskuser:taskuser12345@cluster0.ovijent.mongodb.net/taskmanager';

async function connectDatabase() {
    console.log('Database connected');
    try {
        await mongoose.connect(DATABASE_URL);
    } catch (error) {
        console.log('something went wrong', error);
        process.exit(1);
    }
}

module.exports = { connectDatabase };