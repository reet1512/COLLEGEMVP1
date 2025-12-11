# 🔧 Fixing MongoDB Authentication Error

## ❌ Current Error
```
❌ MongoDB connection error: bad auth : authentication failed
```

This means your MongoDB Atlas username or password is incorrect.

## ✅ How to Fix

### Option 1: Update MongoDB Atlas Credentials

1. **Go to MongoDB Atlas Dashboard**
   - Visit https://cloud.mongodb.com
   - Log in to your account

2. **Reset Database User Password**
   - Click on "Database Access" in the left sidebar
   - Find your database user
   - Click "Edit" 
   - Click "Edit Password"
   - Set a NEW password (write it down!)
   - **Important**: Avoid special characters like `@`, `:`, `#`, `?`, `/` in the password
   - Click "Update User"

3. **Update Your .env.local File**
   - Open `.env.local` in your project
   - Update the `MONGODB_URI` with the new password
   
   Format:
   ```env
   MONGODB_URI=mongodb+srv://USERNAME:NEW_PASSWORD@cluster.mongodb.net/college-notes?retryWrites=true&w=majority
   ```

   Example:
   ```env
   MONGODB_URI=mongodb+srv://myuser:MyNewPass123@cluster0.abc123.mongodb.net/college-notes?retryWrites=true&w=majority
   ```

4. **Verify IP Whitelist**
   - In MongoDB Atlas, go to "Network Access"
   - Make sure your IP is whitelisted
   - For development, you can add `0.0.0.0/0` (allows all IPs)

5. **Test the Connection**
   ```bash
   npm run test-db
   ```

### Option 2: Use Local MongoDB (Easier for Development)

If you have MongoDB installed locally:

1. **Update .env.local**
   ```env
   MONGODB_URI=mongodb://localhost:27017/college-notes
   PORT=5000
   GEMINI_API_KEY=your_gemini_key
   ```

2. **Make sure MongoDB is running**
   - Windows: Check Services for "MongoDB Server"
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

3. **Test the Connection**
   ```bash
   npm run test-db
   ```

## 🎯 Quick Fix Steps

1. Edit `.env.local` file
2. Update `MONGODB_URI` with correct credentials OR switch to local MongoDB
3. Run `npm run test-db` to verify
4. Run `npm run dev` to start the app

## ✨ Expected Success Output

When working correctly, you should see:
```
✅ MongoDB connection successful!
📊 Database: college-notes
🚀 Server running on http://localhost:5000
```

## 🆘 Still Having Issues?

### If using MongoDB Atlas:
- Double-check username and password (no typos!)
- Ensure database name is in the URI: `/college-notes?`
- Check Network Access whitelist
- Try creating a new database user with a simple password (no special chars)

### If using Local MongoDB:
- Verify MongoDB service is running
- Try connecting with MongoDB Compass to test
- Check if port 27017 is available

---

**Need to switch between Atlas and Local?** Just update the `MONGODB_URI` in `.env.local`!
