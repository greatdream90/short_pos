const http = require('http');
const app = require('./app');
const config = require('./config');
const logger = require('./config/logger');
const db = require('./config/database');
const { Server } = require('socket.io');

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: config.cors,
  transports: ['websocket', 'polling']
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  logger.info(`Client connected: ${socket.id}`);

  // Join room based on user role
  socket.on('join', (data) => {
    const { role, userId } = data;
    
    if (role === 'admin' || role === 'manager') {
      socket.join('backoffice');
      logger.info(`User ${userId} joined backoffice room`);
    } else {
      socket.join('frontoffice');
      logger.info(`User ${userId} joined frontoffice room`);
    }
  });

  // Handle new order event
  socket.on('new_order', (order) => {
    // Broadcast to backoffice
    io.to('backoffice').emit('order_created', order);
    logger.info(`New order broadcast: ${order.order_no}`);
  });

  // Handle order update event
  socket.on('order_updated', (order) => {
    // Broadcast to all connected clients
    io.emit('order_status_changed', order);
    logger.info(`Order updated: ${order.order_no} - ${order.status}`);
  });

  socket.on('disconnect', () => {
    logger.info(`Client disconnected: ${socket.id}`);
  });
});

// Make io available globally (for controllers to use)
global.io = io;

// Test database connection
const startServer = async () => {
  try {
    // Test database connection
    const isConnected = await db.testConnection();
    
    if (!isConnected) {
      logger.error('Failed to connect to database. Exiting...');
      process.exit(1);
    }

    // Create uploads directory if not exists
    const fs = require('fs');
    const path = require('path');
    const uploadDir = path.join(__dirname, '..', config.upload.dir);
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
      logger.info(`Created uploads directory: ${uploadDir}`);
    }

    // Create logs directory if not exists
    const logsDir = path.join(__dirname, '..', 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
      logger.info(`Created logs directory: ${logsDir}`);
    }

    // Start server
    server.listen(config.port, () => {
      logger.info('');
      logger.info('═══════════════════════════════════════════════');
      logger.info(`🚀 Server running in ${config.env} mode`);
      logger.info(`📡 Listening on port ${config.port}`);
      logger.info(`🔗 API: http://localhost:${config.port}${config.apiPrefix}`);
      logger.info(`📚 Health: http://localhost:${config.port}${config.apiPrefix}/health`);
      logger.info(`🔌 WebSocket: ws://localhost:${config.port}`);
      logger.info('═══════════════════════════════════════════════');
      logger.info('');
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection:', err);
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  server.close(() => {
    process.exit(1);
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, closing server gracefully');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, closing server gracefully');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

// Start the server
startServer();
