# Minecraft 1.21 Mod Maker

A web application that generates Minecraft 1.21 Fabric mods based on user choices. Create custom mods with items and blocks without writing code!

## Features

- 🎮 Generate Fabric mods for Minecraft 1.21
- ✨ Create custom items and blocks
- 📦 Automatic mod packaging as ZIP files
- 🎨 Beautiful, modern web interface
- ⚡ Fast and easy to use

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

### Step 1: Install Node.js (if needed)
If you don't have Node.js installed:
1. Go to https://nodejs.org/
2. Download and install the LTS version
3. Restart your terminal

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Test the setup (optional)
```bash
node test-server.js
```

## Running the Application

1. Start the server:
```bash
npm start
```

You should see:
```
Minecraft Mod Maker server running on http://localhost:3000
```

2. Open your browser and navigate to:
```
http://localhost:3001
```

For development with auto-reload:
```bash
npm run dev
```

## Troubleshooting

**"Cannot connect to localhost"**
- Make sure the server is running (check Terminal for the startup message)
- Try `http://127.0.0.1:3001` instead
- Check if port 3001 is already in use

**"npm: command not found"**
- Node.js is not installed - follow Step 1 above

**"Cannot find module"**
- Run `npm install` to install dependencies

## How to Use

1. Fill in the basic mod information:
   - **Mod ID**: A unique identifier (lowercase, no spaces)
   - **Mod Name**: The display name of your mod
   - **Mod Version**: Version number (e.g., 1.0.0)
   - **Author**: Your name
   - **Description**: A brief description of your mod

2. Add Items:
   - Click "+ Add Item" to add custom items
   - Enter a name for each item
   - Remove items using the "Remove" button

3. Add Blocks:
   - Click "+ Add Block" to add custom blocks
   - Enter a name and set the hardness (0.0 - 50.0)
   - Remove blocks using the "Remove" button

4. Generate Mod:
   - Click "🚀 Generate Mod"
   - Wait for the mod to be generated
   - The mod will automatically download as a ZIP file

## Using the Generated Mod

1. Extract the downloaded ZIP file
2. Open the extracted folder in your IDE (IntelliJ IDEA, Eclipse, etc.)
3. Make sure you have Java 21+ installed
4. Run `./gradlew build` (or `gradlew.bat build` on Windows)
5. The compiled mod will be in `build/libs/`
6. Copy the mod JAR file to your Minecraft `mods` folder
7. Make sure you have Fabric Loader 0.16.0+ and Fabric API installed

## Project Structure

```
.
├── server.js          # Express server and mod generation logic
├── package.json       # Node.js dependencies
├── public/            # Frontend files
│   ├── index.html    # Main HTML page
│   ├── style.css     # Styling
│   └── script.js     # Frontend JavaScript
└── temp/             # Temporary files (created automatically)
```

## Generated Mod Structure

The generated mod follows the standard Fabric mod structure:

- `build.gradle` - Gradle build configuration
- `src/main/java/` - Java source code
- `src/main/resources/` - Resources (JSON files, textures, etc.)
- `fabric.mod.json` - Mod metadata

## Notes

- The generated mods use Fabric API
- Mods are compatible with Minecraft 1.21
- You'll need to add textures manually (place them in `src/main/resources/assets/[modid]/textures/`)
- The mod structure is ready for development - you can extend it with more features!

## License

MIT
