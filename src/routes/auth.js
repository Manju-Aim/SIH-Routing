import express from 'express';
import User from '../models/user.js'; // Import your User model

const router = express.Router();

// Mock function to simulate session/token creation (will be replaced by JWT in a real app)
const createMockToken = (userId) => {
    return `mock-token-${userId}-${Date.now()}`;
};

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: 'Invalid Credentials: User not found' });
        }
        
        // ⚠️ In a real app, use: await bcrypt.compare(password, user.password)
        const isMatch = (password === user.password); // MOCK password check

        if (isMatch) {
            // Success: Create a mock token/session ID
            const token = createMockToken(user._id);
            // Frontend will need to store this token (e.g., in localStorage)
            return res.status(200).json({ 
                message: 'Login successful', 
                token: token,
                userId: user._id 
            });
        } else {
            return res.status(401).json({ message: 'Invalid Credentials: Password mismatch' });
        }

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
});

// @route   POST /api/auth/register
// @desc    Register new user
router.post('/register', async (req, res) => {
    // This is conceptual; the frontend doesn't have a dedicated register form yet.
    // In a real flow, you would hash the password here before creating the user.
    try {
        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const newUser = new User(req.body);
        await newUser.save();
        
        // Log the user in immediately after registration
        const token = createMockToken(newUser._id);
        res.status(201).json({ 
            message: 'User registered successfully', 
            token: token, 
            userId: newUser._id 
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration', error: error.message });
    }
});

export default router;
