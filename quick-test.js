// Quick test server - minimal version to test if Express works
const express = require('express');
const app = express();
const PORT = 3001;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Test Server</title></head>
      <body>
        <h1>✅ Server is Working!</h1>
        <p>If you see this, the server is running correctly.</p>
        <p>Port: ${PORT}</p>
        <p><a href="/api/test">Test API</a></p>
      </body>
    </html>
  `);
});

app.get('/api/test', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running!', port: PORT });
});

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('✅ TEST SERVER STARTED');
  console.log(`   Port: ${PORT}`);
  console.log('='.repeat(50));
  console.log(`\n👉 Open: http://localhost:${PORT}\n`);
}).on('error', (err) => {
  console.error('❌ ERROR:', err.message);
  if (err.code === 'EADDRINUSE') {
    console.error(`   Port ${PORT} is already in use!`);
    console.error('   Try: node quick-test.js (with a different PORT)');
  }
  process.exit(1);
});
