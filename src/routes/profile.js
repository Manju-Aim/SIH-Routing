import express from 'express';
import User from '../models/user.js'; // Import your User model

const router = express.Router();

// Middleware to simulate user authentication (required for real profile routes)
// In a production app, this middleware verifies the JWT token from the header.
const protect = (req, res, next) => {
    // For this mock, we'll use a fixed mock user ID.
    // Replace with actual token verification logic later.
    req.user = { _id: '60c72b1f9b3b9b0015b3b9b3' }; // Mock User ID
    next();
};

// @route   GET /api/users/profile
// @desc    Fetch user profile data
router.get('/profile', protect, async (req, res) => {
    try {
        // Find user by the ID attached during the mock 'protect' middleware step
        const user = await User.findById(req.user._id).select('-password'); // Exclude password
        
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Fetch profile error:', error);
        res.status(500).json({ message: 'Server error fetching profile' });
    }
});

// @route   PUT /api/users/profile
// @desc    Update user profile data
router.put('/profile', protect, async (req, res) => {
    const updates = req.body;
    
    // Prevent updating sensitive fields like email or password via this endpoint
    delete updates.email;
    delete updates.password;
    
    try {
        const user = await User.findByIdAndUpdate(
            req.user._id, 
            { $set: updates }, 
            { new: true, runValidators: true } // Return the updated document
        ).select('-password');

        if (user) {
            res.status(200).json({ 
                message: 'Profile updated successfully', 
                user: user 
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: 'Server error updating profile', error: error.message });
    }
});

export default router;