import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Login or create user
router.post('/login', async (req, res) => {
    try {
        const { username } = req.body;

        if (!username || username.trim() === '') {
            return res.status(400).json({ error: 'Username is required' });
        }

        // Find or create user
        let user = await User.findOne({ username: username.trim() });

        if (!user) {
            user = new User({ username: username.trim() });
            await user.save();
        }

        res.json({
            id: user._id.toString(),
            username: user.username
        });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Logout (client-side only, but keeping for consistency)
router.post('/logout', async (req, res) => {
    res.json({ message: 'Logged out successfully' });
});

export default router;
