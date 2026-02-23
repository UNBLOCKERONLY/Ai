// Debug script to check everything
console.log('🔍 Debugging Minecraft Mod Maker Setup...\n');

// Check Node.js
console.log('1. Checking Node.js...');
try {
  const nodeVersion = process.version;
  console.log(`   ✓ Node.js version: ${nodeVersion}`);
} catch (e) {
  console.log('   ✗ Node.js not found!');
  process.exit(1);
}

// Check npm
console.log('\n2. Checking npm...');
const { execSync } = require('child_process');
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf-8' }).trim();
  console.log(`   ✓ npm version: ${npmVersion}`);
} catch (e) {
  console.log('   ✗ npm not found!');
  process.exit(1);
}

// Check dependencies
console.log('\n3. Checking dependencies...');
const fs = require('fs');
const path = require('path');

if (!fs.existsSync('node_modules')) {
  console.log('   ✗ node_modules folder not found!');
  console.log('   → Run: npm install');
  process.exit(1);
}

const dependencies = ['express', 'archiver', 'multer'];
let allFound = true;
dependencies.forEach(dep => {
  const depPath = path.join('node_modules', dep);
  if (fs.existsSync(depPath)) {
    console.log(`   ✓ ${dep} installed`);
  } else {
    console.log(`   ✗ ${dep} NOT installed`);
    allFound = false;
  }
});

if (!allFound) {
  console.log('\n   → Run: npm install');
  process.exit(1);
}

// Check public folder
console.log('\n4. Checking public folder...');
if (fs.existsSync('public')) {
  console.log('   ✓ public folder exists');
  if (fs.existsSync('public/index.html')) {
    console.log('   ✓ index.html exists');
  } else {
    console.log('   ✗ index.html NOT found in public folder!');
    process.exit(1);
  }
} else {
  console.log('   ✗ public folder NOT found!');
  process.exit(1);
}

// Check server.js
console.log('\n5. Checking server.js...');
if (fs.existsSync('server.js')) {
  console.log('   ✓ server.js exists');
  try {
    require('./server.js');
    console.log('   ✗ ERROR: server.js should not be required directly!');
    console.log('   → Use: npm start');
  } catch (e) {
    if (e.code === 'EADDRINUSE') {
      console.log('   ⚠ Port is already in use (this is expected if server is running)');
    } else {
      console.log(`   ⚠ ${e.message}`);
    }
  }
} else {
  console.log('   ✗ server.js NOT found!');
  process.exit(1);
}

console.log('\n' + '='.repeat(50));
console.log('✅ All checks passed!');
console.log('='.repeat(50));
console.log('\nYou can now run: npm start\n');
