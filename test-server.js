// Simple test to check if server can start
console.log('Testing server setup...\n');

// Check Node.js version
const nodeVersion = process.version;
console.log('✓ Node.js version:', nodeVersion);

// Check if required modules can be loaded
try {
  require('express');
  console.log('✓ Express module found');
} catch (e) {
  console.log('✗ Express module NOT found - run: npm install');
  process.exit(1);
}

try {
  require('archiver');
  console.log('✓ Archiver module found');
} catch (e) {
  console.log('✗ Archiver module NOT found - run: npm install');
  process.exit(1);
}

try {
  require('multer');
  console.log('✓ Multer module found');
} catch (e) {
  console.log('✗ Multer module NOT found - run: npm install');
  process.exit(1);
}

console.log('\n✓ All dependencies found!');
console.log('\nYou can now run: npm start');
