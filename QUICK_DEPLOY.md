# 🚀 Quick Deploy - 3 Steps!

## Fastest Way: Render.com (2 minutes)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy on Render
1. Go to **https://render.com**
2. Sign up (free)
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repo
5. Settings:
   - **Name:** minecraft-mod-maker
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Click **"Create Web Service"**

### Step 3: Wait & Done!
- Wait 2-3 minutes
- Your site is live! 🎉
- URL: `https://your-app-name.onrender.com`

---

## Alternative: Vercel (30 seconds)

```bash
npm install -g vercel
vercel
```

Follow prompts → Done! ✨

---

## That's it! Your mod maker is online! 🎮
