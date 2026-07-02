import mongoose from 'mongoose';
import logger from '../utils/logger';

export const connectDB = async (): Promise<void> => {
  const connString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/workhub';
  
  const options = {
    autoIndex: true,
  };

  const connectWithRetry = () => {
    logger.info('Attempting MongoDB connection...');
    mongoose
      .connect(connString, options)
      .then(() => {
        logger.info('MongoDB database connected successfully.');
      })
      .catch((err) => {
        logger.error('MongoDB connection failed. Retrying in 5 seconds...', err);
        setTimeout(connectWithRetry, 5000);
      });
  };

  connectWithRetry();
};
