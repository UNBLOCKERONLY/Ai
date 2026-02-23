# Troubleshooting Guide

## Step-by-Step Diagnosis

### Step 1: Run the Debug Script
```bash
node debug.js
```

This will check:
- ✅ Node.js installation
- ✅ npm installation  
- ✅ Dependencies installed
- ✅ Required files exist

### Step 2: Check What Happens When You Start the Server

Run:
```bash
npm start
```

**What should happen:**
- You should see a message like: `✓ Server started successfully!`
- You should see: `Listening on port 3001`
- The terminal should stay open (server is running)

**If you see an error, note what it says:**
- `EADDRINUSE` = Port is already in use
- `Cannot find module` = Dependencies not installed
- `ENOENT` = A file is missing
- `EACCES` = Permission issue

### Step 3: Test the Server

**Option A: Test in Browser**
1. Open browser
2. Go to: `http://localhost:3001/api/test`
3. You should see: `{"status":"ok","message":"Server is running!"}`

**Option B: Test with curl (Terminal)**
```bash
curl http://localhost:3001/api/test
```

### Step 4: Check the Main Page

Go to: `http://localhost:3001`

**If you see:**
- ✅ The mod maker form = Everything works!
- ❌ "Cannot connect" = Server isn't running
- ❌ "404 Not Found" = Public folder issue
- ❌ Blank page = Check browser console (F12)

## Common Issues & Solutions

### Issue: "Cannot connect to localhost"

**Possible causes:**
1. Server isn't running
   - **Fix:** Run `npm start` in Terminal
   - **Check:** You should see server messages in Terminal

2. Wrong URL
   - **Fix:** Use `http://localhost:3001` (not https, not port 3000)

3. Firewall blocking
   - **Fix:** Check macOS firewall settings

4. Port already in use
   - **Fix:** Change port in `server.js` (line 8) to something else like `8080`

### Issue: "npm: command not found"

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart Terminal
3. Run `node --version` to verify

### Issue: "Cannot find module 'express'"

**Solution:**
```bash
npm install
```

### Issue: Port Already in Use

**Solution:**
1. Open `server.js`
2. Find line: `const PORT = 3001;`
3. Change to: `const PORT = 8080;` (or any other number)
4. Restart server
5. Use new port in browser

### Issue: Server Starts But Page is Blank

**Check:**
1. Open browser Developer Tools (F12 or Cmd+Option+I)
2. Check Console tab for errors
3. Check Network tab - is index.html loading?

## Still Not Working?

1. **Share the exact error message** you see in Terminal when running `npm start`
2. **Share what you see** when visiting `http://localhost:3001/api/test`
3. **Check if anything is blocking** - antivirus, firewall, etc.

## Quick Test Commands

```bash
# Check Node.js
node --version

# Check npm
npm --version

# Check dependencies
npm list express archiver

# Run debug
node debug.js

# Start server
npm start
```
