# MongoDB Setup Guide

## Quick Start

You need to add your MongoDB connection string to the `.env.local` file.

## Option 1: MongoDB Atlas (Recommended - Free Cloud Database)

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for a free account

2. **Create a Cluster**
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster"

3. **Configure Database Access**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Create a username and password (save these!)
   - Set privileges to "Read and write to any database"

4. **Configure Network Access**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Confirm

5. **Get Connection String**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update .env.local**
   - Open `.env.local` file
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password
   - Add database name after `.net/`: `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/college-notes?retryWrites=true&w=majority`

Example:
```env
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/college-notes?retryWrites=true&w=majority
```

## Option 2: Local MongoDB

1. **Install MongoDB**
   - Windows: Download from https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: Follow instructions at https://docs.mongodb.com/manual/administration/install-on-linux/

2. **Start MongoDB Service**
   - Windows: MongoDB should start automatically as a service
   - Mac/Linux: `brew services start mongodb-community` or `sudo systemctl start mongod`

3. **Update .env.local**
   ```env
   MONGODB_URI=mongodb://localhost:27017/college-notes
   ```

## Verify Connection

After setting up MongoDB, your `.env.local` should look like:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college-notes?retryWrites=true&w=majority

# Server Port
PORT=5000

# Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here
```

Then run:
```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB successfully!
📊 Database: college-notes
🚀 Server running on http://localhost:5000
```

## Troubleshooting

### "MongooseServerSelectionError"
- Check your internet connection
- Verify MongoDB Atlas IP whitelist includes your IP
- Ensure username/password are correct (no special characters need URL encoding)

### "ECONNREFUSED"
- Local MongoDB is not running
- Start MongoDB service

### Special Characters in Password
If your password has special characters, URL encode them:
- `@` → `%40`
- `:` → `%3A`
- `/` → `%2F`
- `?` → `%3F`
- `#` → `%23`
