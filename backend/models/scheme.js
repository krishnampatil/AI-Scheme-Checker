const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    eligibility: {
        minAge: Number,
        maxAge: Number,
        gender: String, // Male, Female, All
        incomeLimit: Number,
        state: String
    },
    benefits: String,
    category: String, // e.g., Agriculture, Education, Health
    link: String
});

module.exports = mongoose.model('Scheme', SchemeSchema);