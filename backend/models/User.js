const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    // ADD THIS PROFILE OBJECT
    profile: {
        age: Number,
        gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
        state: String,
        occupation: String,
        annualIncome: Number,
        isStudent: { type: Boolean, default: false }
    }
});

module.exports = mongoose.model('User', userSchema);