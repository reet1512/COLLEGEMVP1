import express from 'express';
import Note from '../models/Note.js';

const router = express.Router();

// Get all notes for a user
router.get('/user/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const notes = await Note.find({ userId })
            .sort({ updatedAt: -1 })
            .lean();

        // Transform _id to match frontend expectations
        const transformedNotes = notes.map(note => ({
            ...note,
            _id: note._id.toString(),
            createdAt: note.createdAt.toISOString(),
            updatedAt: note.updatedAt.toISOString()
        }));

        res.json(transformedNotes);
    } catch (error) {
        console.error('Error fetching notes:', error);
        res.status(500).json({ error: 'Failed to fetch notes' });
    }
});

// Get a single note by ID
router.get('/:id', async (req, res) => {
    try {
        const note = await Note.findById(req.params.id).lean();

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        const transformedNote = {
            ...note,
            _id: note._id.toString(),
            createdAt: note.createdAt.toISOString(),
            updatedAt: note.updatedAt.toISOString()
        };

        res.json(transformedNote);
    } catch (error) {
        console.error('Error fetching note:', error);
        res.status(500).json({ error: 'Failed to fetch note' });
    }
});

// Create a new note
router.post('/', async (req, res) => {
    try {
        const { userId, title, body, isOCR } = req.body;

        if (!userId || !title || !body) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const note = new Note({
            userId,
            title,
            body,
            isOCR: isOCR || false
        });

        await note.save();

        const transformedNote = {
            ...note.toObject(),
            _id: note._id.toString(),
            createdAt: note.createdAt.toISOString(),
            updatedAt: note.updatedAt.toISOString()
        };

        res.status(201).json(transformedNote);
    } catch (error) {
        console.error('Error creating note:', error);
        res.status(500).json({ error: 'Failed to create note' });
    }
});

// Update a note
router.put('/:id', async (req, res) => {
    try {
        const { title, body, isOCR } = req.body;

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            { title, body, isOCR },
            { new: true, runValidators: true }
        ).lean();

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        const transformedNote = {
            ...note,
            _id: note._id.toString(),
            createdAt: note.createdAt.toISOString(),
            updatedAt: note.updatedAt.toISOString()
        };

        res.json(transformedNote);
    } catch (error) {
        console.error('Error updating note:', error);
        res.status(500).json({ error: 'Failed to update note' });
    }
});

// Delete a note
router.delete('/:id', async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        res.json({ message: 'Note deleted successfully' });
    } catch (error) {
        console.error('Error deleting note:', error);
        res.status(500).json({ error: 'Failed to delete note' });
    }
});

export default router;
