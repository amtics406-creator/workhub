import { Request, Response, NextFunction } from 'express';
import Message from '../models/Message';
import User from '../models/User';
import { AppError } from '../utils/AppError';

// Get conversation history with a specific user
export const getMessages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params; // The other user in the conversation
    const currentUserId = req.user?.id;

    const messages = await Message.find({
      $or: [
        { senderId: currentUserId, receiverId: userId },
        { senderId: userId, receiverId: currentUserId }
      ]
    }).sort({ createdAt: 1 }); // Oldest to newest for chat history

    // Mark messages as read
    await Message.updateMany(
      { senderId: userId, receiverId: currentUserId, isRead: false },
      { $set: { isRead: true } }
    );

    res.status(200).json({
      status: 'success',
      data: {
        messages
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get list of users the current user has chatted with
export const getChatContacts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const currentUserId = req.user?.id;

    // Find all unique sender/receivers involved with the current user
    const messages = await Message.find({
      $or: [{ senderId: currentUserId }, { receiverId: currentUserId }]
    }).sort({ createdAt: -1 });

    const contactIds = new Set<string>();
    messages.forEach(msg => {
      if (msg.senderId.toString() !== currentUserId) contactIds.add(msg.senderId.toString());
      if (msg.receiverId.toString() !== currentUserId) contactIds.add(msg.receiverId.toString());
    });

    const contacts = await User.find({ _id: { $in: Array.from(contactIds) } })
      .select('name email role profileImage'); // Assuming profileImage exists or will be populated from profiles

    res.status(200).json({
      status: 'success',
      data: {
        contacts
      }
    });
  } catch (error) {
    next(error);
  }
};
