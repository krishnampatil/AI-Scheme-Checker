const express = require('express');
const router = express.Router();
const aiController = require('../controllers/AiController');
const Scheme = require('../models/scheme');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const Tesseract = require('tesseract.js');

const upload = multer({ dest: 'uploads/' });

// --- AUTHENTICATION ---
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword, role });
        await newUser.save();
        res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATED LOGIN: Returns email and profile for the frontend
router.post('/login', async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: "Account not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

        if (user.role !== role) {
            return res.status(403).json({ 
                error: `Access Denied: This account is registered as a ${user.role}.` 
            });
        }

        // Return user data including email and existing profile
        res.json({ 
            name: user.name, 
            email: user.email, 
            role: user.role,
            profile: user.profile 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- PROFILE MANAGEMENT ---
router.post('/update-profile', async (req, res) => {
    try {
        const { email, profileData } = req.body;
        const updatedUser = await User.findOneAndUpdate(
            { email: email },
            { $set: { profile: profileData } },
            { new: true }
        );
        
        if (!updatedUser) return res.status(404).json({ error: "User not found" });
        
        res.json({ message: "Profile updated successfully", profile: updatedUser.profile });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- SCHEME MANAGEMENT ---
router.post('/add', async (req, res) => {
    try {
        const newScheme = new Scheme(req.body);
        await newScheme.save();
        res.status(201).json({ message: "Scheme added" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const schemes = await Scheme.find();
        res.json(schemes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deletedScheme = await Scheme.findByIdAndDelete(req.params.id);
        if (!deletedScheme) return res.status(404).json({ message: "Scheme not found" });
        res.json({ message: "Scheme deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- AI & OCR ---
router.post('/upload-doc', upload.single('document'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

        // LOG: See if the file is reaching the server
        console.log("File received:", req.file.originalname);

        // Perform OCR
        const { data: { text } } = await Tesseract.recognize(req.file.path, 'eng');
        
        res.json({ extractedText: text });
    } catch (err) {
        console.error("OCR Error:", err.message);
        res.status(500).json({ error: "Failed to read document. Please ensure it is a clear image (JPG/PNG)." });
    }
});

router.post('/ask-ai', aiController.checkEligibility);

module.exports = router;