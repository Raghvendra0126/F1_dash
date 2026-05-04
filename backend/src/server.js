require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const standingsRoutes = require('./routes/standings');
const racesRoutes = require('./routes/races');
const healthRoutes = require('./routes/health');
const socketService = require('./services/socketService');
const raceUpdateJob = require('./jobs/raceUpdateJob');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: [FRONTEND_URL, 'http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST'],
  },
});
socketService.init(io);

// Middleware
app.use(cors({
  origin: [FRONTEND_URL, 'http://localhost:5173', 'http://localhost:3000'],
}));
app.use(express.json());

// Routes
app.use('/api/standings', standingsRoutes);
app.use('/api/races', racesRoutes);
app.use('/api/health', healthRoutes);

// Start cron job
raceUpdateJob.start();

// Start server
server.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║   🏎️  F1 Dashboard Backend                ║
  ║   Running on port ${PORT}                    ║
  ║   Frontend URL: ${FRONTEND_URL}     ║
  ╚═══════════════════════════════════════════╝
  `);
});
