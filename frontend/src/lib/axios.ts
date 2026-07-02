import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Important for sending/receiving cookies (refresh token)
  headers: {
    'Content-Type': 'application/json',
  },
});

// We can add an interceptor later if we store accessToken in memory (Zustand/Context)
// For now, this is our base api client.
