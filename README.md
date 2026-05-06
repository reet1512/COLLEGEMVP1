# College Notes MVP - Full Stack Application

# AI-Powered College Notes Summarizer


## Note
Some API integrations may require refreshed configuration keys before full execution.

A modern college notes application with AI-powered features, built with React, Express, and MongoDB.

## Features

- 📝 Create, edit, and manage notes
- 🤖 AI-powered note generation with Google Gemini
- ✨ **AI Summarization** - Generate concise summaries of your notes
- 🔍 OCR support for extracting text from images
- 💾 MongoDB database for persistent storage
- 🎨 Modern, responsive UI

## Tech Stack

**Frontend:**
- React 19
- TypeScript
- Vite
- React Router
- Lucide Icons

**Backend:**
- Node.js
- Express
- MongoDB with Mongoose
- CORS enabled

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Gemini API Key (for AI features)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory with the following:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/college-notes

# For MongoDB Atlas, use this format:
# MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority

# Server Port
PORT=5000

# Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. MongoDB Setup

**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- The app will connect to `mongodb://localhost:27017/college-notes`

**Option B: MongoDB Atlas (Cloud)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Replace `MONGODB_URI` in `.env.local` with your Atlas connection string

### 4. Run the Application

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend dev server on `http://localhost:3000`

### 5. Access the Application

Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login or create user
- `POST /api/auth/logout` - Logout

### Notes
- `GET /api/notes/user/:userId` - Get all notes for a user
- `GET /api/notes/:id` - Get a specific note
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

### Health Check
- `GET /api/health` - Check server and database status

## Project Structure

```
college-notes-mvp/
├── server/                 # Backend code
│   ├── index.js           # Express server setup
│   ├── models/            # MongoDB models
│   │   ├── Note.js
│   │   └── User.js
│   └── routes/            # API routes
│       ├── auth.js
│       └── notes.js
├── services/              # Frontend services
│   ├── storageService.ts  # API client
│   └── geminiService.ts   # AI service
├── pages/                 # React pages
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   └── NoteEditor.tsx
├── components/            # React components
├── App.tsx               # Main app component
├── index.tsx             # Entry point
└── .env.local            # Environment variables (create this)
```

## Development

- Frontend runs on port 3000 with hot reload
- Backend runs on port 5000
- API requests from frontend are proxied to backend

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (local) or connection string is correct (Atlas)
- Check firewall settings
- Verify network access in MongoDB Atlas

### Port Already in Use
- Change `PORT` in `.env.local` for backend
- Change port in `vite.config.ts` for frontend

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## License

MIT
