# WorkHub - Modern Labour Marketplace Platform 🚀

WorkHub is a comprehensive, production-ready full-stack application connecting Employers with Skilled/Unskilled Workers. It features real-time chat, geospatial job searching, secure role-based JWT authentication, and a dedicated admin moderation panel.

## Features ✨

### For Employers
- Post jobs with required skills, budgets, and exact geographic coordinates.
- View a dedicated dashboard for active jobs and applicants.
- Hire workers with a single click.
- Real-time chat with prospective workers.

### For Workers
- Comprehensive profiles detailing skills, hourly rates, and categories.
- Advanced Global Search (filter by category, text, or distance).
- Apply to jobs seamlessly.
- Real-time notifications when a job application is accepted.

### Platform Architecture
- **Real-time Engine**: Socket.io for instant messaging and live notifications.
- **Security**: Robust JWT authentication with HTTP-only cookie refresh tokens, Helmet, and express-rate-limit.
- **Database**: MongoDB with `2dsphere` indexing for lightning-fast geospatial queries.
- **Frontend**: Vite + React 19, Tailwind CSS, shadcn/ui components, Framer Motion animations.
- **Storage**: Direct-to-Cloudinary image streaming utilizing Multer memory storage.

---

## Getting Started (Local Development) 💻

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas cluster URL (or local instance)
- Cloudinary Account (for image uploads)

### 1. Backend Setup
1. Open the terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory based on `.env.example`:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/workhub?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_SECRET=your_super_secret_refresh_key
   JWT_REFRESH_EXPIRES_IN=7d
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`.

---

## Deployment Guide 🚀

### Backend Deployment (e.g., Render, Railway, DigitalOcean)
1. Set the Build Command to: `npm run build`
2. Set the Start Command to: `npm start`
3. Ensure all Environment Variables (`MONGO_URI`, `JWT_SECRET`, etc.) from your `.env` are configured in your hosting provider's dashboard.
4. **Important**: Since the backend uses cookies for the Refresh Token, ensure your frontend and backend share the same root domain in production, or configure CORS and `SameSite` cookie policies appropriately if hosted on different domains.

### Frontend Deployment (e.g., Vercel, Netlify)
1. Set the Build Command to: `npm run build`
2. Set the Output Directory to: `dist`
3. Add the Environment Variable `VITE_API_URL` pointing to your deployed backend API (e.g., `https://api.yourdomain.com/api`).
4. If using React Router with BrowserRouter, ensure your hosting provider redirects all 404 traffic to `index.html` (Vercel does this automatically via `vercel.json` if configured, Netlify uses `_redirects`).

---

## Team
Built meticulously adhering to Enterprise Architecture standards.
