import http from 'http';
import dotenv from 'dotenv';
import app from './app';
import { connectDB } from './config/db';
import logger from '../src/utils/logger';
import { Server } from 'socket.io';

// Configure Environment Variables
dotenv.config();

// Handle uncaught exceptions globally
process.on('uncaughtException', (err) => {
  logger.error('UNCAUGHT EXCEPTION! Shutting down...', err);
  process.exit(1);
});

// Create HTTP server
const server = http.createServer(app);

import { setupSocketHandlers } from './services/socketService';

// Initialize Socket.io (ready for chat and live tracking modules)
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for socket connection during dev
    methods: ['GET', 'POST'],
  },
});

// Setup socket handlers
setupSocketHandlers(io);

// Bind MongoDB & Start Listening
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => {
    logger.info(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: any) => {
  logger.error('UNHANDLED REJECTION! Shutting down...', err);
  server.close(() => {
    process.exit(1);
  });
});

export { server, io };
