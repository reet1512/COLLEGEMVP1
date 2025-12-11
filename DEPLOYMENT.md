# 🚀 Deployment Guide - College Notes MVP

## Step-by-Step Deployment

### Part 1: Deploy Backend to Render (15 minutes)

#### 1. Create GitHub Repository
```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create repo on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/college-notes-mvp.git
git branch -M main
git push -u origin main
```

#### 2. Deploy on Render
1. Go to **https://render.com** and sign up (free)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name:** `college-notes-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server/index.js`
   - **Plan:** Free

5. Add Environment Variables:
   - Click **"Environment"** tab
   - Add these variables:
     ```
     MONGODB_URI = your_mongodb_atlas_connection_string
     GEMINI_API_KEY = your_gemini_api_key
     PORT = 5000
     ```

6. Click **"Create Web Service"**
7. Wait 5-10 minutes for deployment
8. **Copy your backend URL** (e.g., `https://college-notes-backend.onrender.com`)

---

### Part 2: Update Frontend for Production

#### 1. Update API URL
Open `services/storageService.ts` and change:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

#### 2. Create `.env.production` file:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_GEMINI_API_KEY=your_gemini_api_key
```

---

### Part 3: Deploy Frontend to Vercel (5 minutes)

#### 1. Install Vercel CLI
```bash
npm install -g vercel
```

#### 2. Deploy
```bash
vercel --prod
```

Follow the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Your account
- **Link to existing project?** No
- **Project name:** college-notes-mvp
- **Directory:** ./
- **Override settings?** No

#### 3. Add Environment Variables on Vercel
1. Go to **https://vercel.com/dashboard**
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add:
   ```
   VITE_API_URL = https://your-backend-url.onrender.com/api
   VITE_GEMINI_API_KEY = your_gemini_api_key
   ```
5. Redeploy: `vercel --prod`

---

## 🎉 Your App is Live!

**Frontend URL:** `https://college-notes-mvp.vercel.app`
**Backend URL:** `https://college-notes-backend.onrender.com`

---

## Quick Alternative: Deploy Everything to Render

If you want everything in one place:

1. Go to **Render Dashboard**
2. Create **Web Service** for backend (as above)
3. Create **Static Site** for frontend:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
   - Add environment variables

---

## Troubleshooting

### Backend Issues:
- Check Render logs for errors
- Verify MongoDB connection string
- Ensure all environment variables are set

### Frontend Issues:
- Check browser console for errors
- Verify API_URL is correct
- Check CORS settings in backend

### CORS Error:
Update `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend-url.vercel.app', 'http://localhost:3000'],
  credentials: true
}));
```

---

## Testing Deployment

1. Open your Vercel URL
2. Create a note
3. Upload an image (OCR)
4. Generate AI summary
5. Check MongoDB Atlas to see data

---

## Free Tier Limits

**Render Free:**
- Spins down after 15 min of inactivity
- First request may be slow (cold start)

**Vercel Free:**
- 100 GB bandwidth/month
- Unlimited deployments

**MongoDB Atlas Free:**
- 512 MB storage
- Shared cluster

---

## Need Help?

If deployment fails:
1. Check build logs on Render/Vercel
2. Verify all environment variables
3. Test backend API directly: `https://your-backend.onrender.com/api/health`

---

**Ready to deploy? Start with Part 1!** 🚀
