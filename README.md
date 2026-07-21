# The Room - Horror Interactive Experience

## Quick Start

```bash
npm start
```

Or directly:

```bash
node server.js
```

Then open **http://localhost:8080** in your browser.

## How to test on other devices

1. Run the server: `npm start`
2. Look for the **Network** URL in the terminal output (e.g., `http://192.168.1.100:8080`)
3. Open that URL on other devices connected to the same Wi-Fi
4. One device clicks **Host Game**, others click **Join Game**

## Deployment

### Option 1: Node.js (anywhere)

```bash
npm start
```

Set `PORT` environment variable to change port:

```bash
PORT=3000 npm start
```

### Option 2: Static file server (Nginx, Apache, etc.)

Point your web server to this directory. The app is a single `index.html` file with bundled CSS/JS.

### Option 3: Any static hosting (Vercel, Netlify, GitHub Pages)

Upload the entire folder as-is. The app works as a static site — no build step needed.

## Requirements

- **Node.js** v14+ for the server (or any static file server)
- **Internet connection** for clients (PeerJS WebRTC cloud signaling)

## Files

| File | Purpose |
|------|---------|
| `index.html` | The complete application |
| `server.js` | Simple Node.js HTTP server |
| `package.json` | Project metadata |
