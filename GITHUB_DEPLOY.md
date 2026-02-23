# GitHub Deployment Guide

## Step 1: Initialize Git & Push to GitHub

### On your computer, run these commands:

```bash
cd "/Users/rishishah/Minemcraft mod maker"

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Minecraft 1.21 Mod Maker"

# Create a new repository on GitHub first, then:
# (Replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/minecraft-mod-maker.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy via GitHub

### Option A: Render.com (Recommended - Easiest)

1. **Go to https://render.com**
2. **Sign up** (free, can use GitHub to sign in)
3. **Click "New +" → "Web Service"**
4. **Connect GitHub:**
   - Click "Connect GitHub"
   - Authorize Render
   - Select your `minecraft-mod-maker` repository
5. **Configure:**
   - **Name:** `minecraft-mod-maker` (or any name)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`
6. **Click "Create Web Service"**
7. **Wait 2-3 minutes** - Your site will be live!

**Your URL will be:** `https://minecraft-mod-maker.onrender.com` (or your chosen name)

---

### Option B: Vercel (Fastest)

1. **Go to https://vercel.com**
2. **Sign up with GitHub**
3. **Click "New Project"**
4. **Import your repository:**
   - Select `minecraft-mod-maker`
   - Click "Import"
5. **Deploy settings (auto-detected):**
   - Framework Preset: `Other`
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
   - Install Command: `npm install`
6. **Click "Deploy"**
7. **Done in 30 seconds!** 🚀

**Your URL will be:** `https://minecraft-mod-maker.vercel.app`

---

### Option C: Railway

1. **Go to https://railway.app**
2. **Sign up with GitHub**
3. **Click "New Project"**
4. **Select "Deploy from GitHub repo"**
5. **Choose your repository**
6. **Railway auto-detects everything - just click "Deploy"**
7. **Done!**

---

## After Deployment

Once deployed, your mod maker will be:
- ✅ Live on the internet
- ✅ Accessible to anyone
- ✅ No localhost needed!

Share your URL and users can create mods! 🎮

---

## Updating Your Site

After making changes:

```bash
git add .
git commit -m "Update description"
git push
```

The service will automatically redeploy! ✨
