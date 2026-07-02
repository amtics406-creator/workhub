import { Server, Socket } from 'socket.io';
import Message from '../models/Message';
import Notification from '../models/Notification';
import logger from '../utils/logger';

// Map to store userId -> socketId
const connectedUsers = new Map<string, string>();

export const setupSocketHandlers = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    logger.info(`New socket connection: ${socket.id}`);

    // When a user authenticates, they join with their userId
    socket.on('join', (userId: string) => {
      connectedUsers.set(userId, socket.id);
      logger.info(`User ${userId} joined with socket ${socket.id}`);
    });

    // Handle sending a message
    socket.on('sendMessage', async (data: { senderId: string, receiverId: string, content: string, jobId?: string }) => {
      try {
        // Save message to database
        const message = await Message.create({
          senderId: data.senderId,
          receiverId: data.receiverId,
          content: data.content,
          jobId: data.jobId,
        });

        // Send to receiver if online
        const receiverSocketId = connectedUsers.get(data.receiverId);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('newMessage', message);
        }

        // Send notification to receiver
        const notification = await Notification.create({
          userId: data.receiverId,
          title: 'New Message',
          message: 'You have received a new message.',
          type: 'new_message',
          link: `/chat/${data.senderId}`
        });

        if (receiverSocketId) {
          io.to(receiverSocketId).emit('newNotification', notification);
        }
      } catch (error) {
        logger.error('Error handling sendMessage:', error);
      }
    });

    // Handle Live Location Subscriptions
    socket.on('location:subscribe', (jobId: string) => {
      socket.join(`job_${jobId}`);
      logger.info(`Socket ${socket.id} subscribed to location updates for job ${jobId}`);
    });

    // Handle Live Location Updates
    socket.on('location:update', (data: { jobId: string, lat: number, lng: number }) => {
      // Broadcast the coordinates to anyone subscribed to this job (e.g. the employer)
      io.to(`job_${data.jobId}`).emit('location:updated', { lat: data.lat, lng: data.lng, timestamp: new Date() });
    });

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`);
      // Remove user from map
      for (const [userId, socketId] of connectedUsers.entries()) {
        if (socketId === socket.id) {
          connectedUsers.delete(userId);
          break;
        }
      }
    });
  });
};
