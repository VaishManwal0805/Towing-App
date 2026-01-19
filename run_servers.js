// TowApp/run-servers.js
const { spawn } = require('child_process');
const ngrok = require('ngrok');

console.log('🚀 Starting both servers...');

// Start FastAPI server
console.log('🔧 Starting FastAPI on port 8000...');
const fastapi = spawn('uvicorn', ['main:app', '--reload', '--host', '0.0.0.0', '--port', '8000'], {
  cwd: '../TowApp-Backend', // Path to your FastAPI project
  stdio: 'inherit',
  shell: true
});

// Wait for FastAPI to start, then start ngrok
setTimeout(async () => {
  console.log('🌐 Starting ngrok tunnel...');
  try {
    const url = await ngrok.connect({
      addr: 8000,
      authtoken: '38Tr2M4hZ5mtXN6xnbbQEWKaus3_5xAhRfLKquoTpioSzSaGX', // Replace with your token
      region: 'us' // or 'eu', 'ap', 'au'
    });
    
    console.log('✅ ngrok URL:', url);
    console.log('📋 Use this URL in your React Native app:');
    console.log(`API_BASE_URL = "${url}"`);
    
    // Save URL to file for React Native to read
    const fs = require('fs');
    fs.writeFileSync('.ngrok-url', url);
    
  } catch (error) {
    console.error('❌ ngrok error:', error);
  }
}, 3000);

// Handle exit
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down servers...');
  fastapi.kill();
  ngrok.kill();
  process.exit();
});