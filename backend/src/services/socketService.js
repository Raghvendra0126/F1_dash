let io = null;

function init(socketIo) {
  io = socketIo;

  io.on('connection', (socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);
    socket.on('disconnect', () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
    });
  });
}

function emitStandingsUpdate(data) {
  if (!io) return;
  io.emit('standings:updated', data);
  console.log('[Socket] Emitted standings:updated');
}

function emitRaceCompleted(data) {
  if (!io) return;
  io.emit('race:completed', data);
  console.log('[Socket] Emitted race:completed');
}

function getConnectedClients() {
  if (!io) return 0;
  return io.engine?.clientsCount || 0;
}

module.exports = { init, emitStandingsUpdate, emitRaceCompleted, getConnectedClients };
