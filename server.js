const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
};

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';

  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Fallback to index.html for SPA-like navigation
        fs.readFile('./index.html', (err2, data2) => {
          if (err2) {
            res.writeHead(500);
            res.end('500 Internal Server Error');
            return;
          }
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(data2);
        });
      } else {
        res.writeHead(500);
        res.end('500 Internal Server Error');
      }
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  const addresses = getIPAddresses();
  console.log('');
  console.log('  ' + '='.repeat(45));
  console.log('  \x1b[31m  THE ROOM SERVER RUNNING\x1b[0m');
  console.log('  ' + '='.repeat(45));
  console.log('');
  console.log('  \x1b[33m  Local:\x1b[0m    http://localhost:' + PORT);
  addresses.forEach(ip => {
    console.log('  \x1b[33m  Network:\x1b[0m  http://' + ip + ':' + PORT);
  });
  console.log('');
  console.log('  \x1b[90m  Share the Network URL with players on other devices\x1b[0m');
  console.log('  \x1b[90m  Press Ctrl+C to stop the server\x1b[0m');
  console.log('');
});

function getIPAddresses() {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push(iface.address);
      }
    }
  }
  return addresses;
}
