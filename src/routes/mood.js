import express from 'express';

const router = express.Router();

// Example test route for mood
router.get('/test', (req, res) => {
  res.send('Mood route operational');
});

export default router;