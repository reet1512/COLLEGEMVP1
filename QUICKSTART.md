# 🚀 Quick Start Guide - College Notes MVP

## ✅ What's Been Set Up

Your application has been configured with:
- ✨ React frontend with TypeScript
- 🚀 Express backend server
- 💾 MongoDB database integration
- 🔄 Full CRUD API for notes
- 🎨 Modern UI components

## 📋 Current Status

✅ Dependencies installed
✅ Backend server created
✅ API routes configured
✅ Frontend updated to use MongoDB
⚠️ MongoDB connection needs configuration

## 🔧 Next Steps to Run the Application

### Step 1: Configure MongoDB Connection

You have **two options**:

#### Option A: MongoDB Atlas (Cloud - Recommended)
1. Open your `.env.local` file
2. You already have a connection string that starts with `mongodb+srv://`
3. **Verify the connection string**:
   - Make sure username and password are correct
   - Ensure IP whitelist is configured in MongoDB Atlas
   - Check that the database name is included

Your `.env.local` should look like:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college-notes?retryWrites=true&w=majority
PORT=5000
GEMINI_API_KEY=your_key_here
```

**Common Issues:**
- Password has special characters → URL encode them (see MONGODB_SETUP.md)
- IP not whitelisted → Add `0.0.0.0/0` in Atlas Network Access
- Wrong database name → Add `/college-notes` before the `?`

#### Option B: Local MongoDB
1. Install MongoDB locally
2. Update `.env.local`:
```env
MONGODB_URI=mongodb://localhost:27017/college-notes
```

### Step 2: Test MongoDB Connection

Run this command to verify your MongoDB connection:
```bash
npm run test-db
```

You should see:
```
✅ MongoDB connection successful!
📊 Database: college-notes
```

### Step 3: Run the Application

Once MongoDB connection is successful, run:
```bash
npm run dev
```

This starts:
- 🖥️ Backend server on `http://localhost:5000`
- 🌐 Frontend on `http://localhost:3000`

### Step 4: Access the App

Open your browser to: **http://localhost:3000**

## 📚 Available Commands

```bash
npm run dev        # Run full-stack app (frontend + backend)
npm run client     # Run only frontend
npm run server     # Run only backend
npm run test-db    # Test MongoDB connection
npm run build      # Build for production
```

## 🔍 Troubleshooting

### MongoDB Connection Failed
1. Check `.env.local` has correct `MONGODB_URI`
2. For Atlas: verify IP whitelist and credentials
3. For local: ensure MongoDB service is running
4. See `MONGODB_SETUP.md` for detailed instructions

### Port Already in Use
- Backend (5000): Change `PORT` in `.env.local`
- Frontend (3000): Change in `vite.config.ts`

### Dependencies Issues
```bash
npm install
```

## 📖 Documentation

- `README.md` - Full project documentation
- `MONGODB_SETUP.md` - Detailed MongoDB setup guide
- `.env.example` - Environment variables template

## 🎯 What You Can Do

Once running, you can:
- ✍️ Create and edit notes
- 🤖 Use AI to generate notes (with Gemini API key)
- 🔍 Search and organize notes
- 💾 All data saved to MongoDB

## 🆘 Need Help?

1. Run `npm run test-db` to diagnose MongoDB connection
2. Check `MONGODB_SETUP.md` for setup instructions
3. Verify `.env.local` configuration
4. Ensure all dependencies are installed

---

**Ready to start?** Run `npm run test-db` first, then `npm run dev`! 🚀
