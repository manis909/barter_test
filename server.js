// server.js
// Minimal Express + Socket.io server, just to test whether GoDaddy's
// Node.js Hosting keeps a WebSocket connection alive.
// Not part of the real Barter project — throwaway test only.

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Send a heartbeat every 3 seconds so we can visibly see the
  // connection staying alive in the browser, not just connecting once.
  const interval = setInterval(() => {
    socket.emit('heartbeat', { time: new Date().toISOString() });
  }, 3000);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    clearInterval(interval);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Test server running on port ${PORT}`));