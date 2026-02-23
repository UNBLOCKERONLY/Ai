# Quick Start Guide

## Step 1: Install Node.js (if not already installed)

### Check if Node.js is installed:
Open Terminal and run:
```bash
node --version
npm --version
```

If you see version numbers, skip to Step 2.

### Install Node.js:
1. Go to https://nodejs.org/
2. Download the LTS (Long Term Support) version
3. Install it (follow the installer instructions)
4. Restart your Terminal

## Step 2: Install Dependencies

Open Terminal, navigate to this folder, and run:
```bash
cd "/Users/rishishah/Minemcraft mod maker"
npm install
```

This will install all required packages (express, archiver, etc.)

## Step 3: Start the Server

Run:
```bash
npm start
```

You should see:
```
Minecraft Mod Maker server running on http://localhost:3001
```

## Step 4: Open in Browser

Open your web browser and go to:
```
http://localhost:3001
```

## Troubleshooting

### "Cannot connect to localhost"
1. Make sure the server is running (you should see the message in Terminal)
2. Check that you're using `http://localhost:3001` (not https)
3. Make sure nothing else is using port 3001

### "Port 3001 is already in use"
Edit `server.js` and change `const PORT = 3001;` to a different number like `3002` or `8080`, then use that port in your browser.

### "npm: command not found"
Node.js is not installed. Follow Step 1 above.

### "Cannot find module 'express'"
Dependencies aren't installed. Run `npm install` (Step 2).

## To Stop the Server

Press `Ctrl + C` in the Terminal where the server is running.
