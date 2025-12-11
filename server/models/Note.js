import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    body: {
        type: String,
        required: true
    },
    isOCR: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true // Automatically creates createdAt and updatedAt
});

// Index for faster queries
noteSchema.index({ userId: 1, updatedAt: -1 });

const Note = mongoose.model('Note', noteSchema);

export default Note;
