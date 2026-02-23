# Quick Deployment Guide

## Option 1: Render (Easiest - Free)

1. **Sign up at https://render.com** (free account)

2. **Create a New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository (or use their Git)
   - Or use "Public Git repository" and paste your repo URL

3. **Configure:**
   - **Name:** minecraft-mod-maker (or any name)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. **Deploy!**
   - Click "Create Web Service"
   - Wait 2-3 minutes
   - Your site will be live at: `https://your-app-name.onrender.com`

---

## Option 2: Vercel (Very Fast - Free)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Say "yes" to everything
   - Your site will be live in ~30 seconds!

3. **Or use the web interface:**
   - Go to https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Deploy!

---

## Option 3: Railway (Simple - Free Trial)

1. **Go to https://railway.app**
2. **Sign up with GitHub**
3. **Click "New Project" → "Deploy from GitHub repo"**
4. **Select your repository**
5. **Railway auto-detects Node.js - just click "Deploy"**
6. **Done!** Your site will be live in ~2 minutes

---

## Option 4: Heroku (Classic - Free Tier Ended)

If you have a Heroku account:

1. **Install Heroku CLI:**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   ```

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create app:**
   ```bash
   heroku create your-app-name
   ```

4. **Deploy:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

---

## Quickest Method: Render

**Fastest way to get online:**

1. Push your code to GitHub (if not already)
2. Go to https://render.com
3. Sign up (free)
4. Click "New Web Service"
5. Connect GitHub repo
6. Use these settings:
   - Build: `npm install`
   - Start: `npm start`
7. Click "Create Web Service"
8. Wait 2 minutes
9. Done! 🎉

Your mod maker will be live at: `https://your-app.onrender.com`

---

## After Deployment

Once deployed, share the URL with users and they can:
- Visit your site
- Create mods
- Download generated ZIP files

No localhost needed! 🚀
