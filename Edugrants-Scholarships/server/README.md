# Scholar Motive Backend API (Express + MongoDB)

## Setup
1. Ensure MongoDB is running locally or provide a MongoDB Atlas connection string in `.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/scholarmotive
   JWT_SECRET=your-secret-key
   ADMIN_EMAIL=admin@scholarmotive.pk
   ADMIN_PASSWORD=ScholarAdmin@2026
   CLIENT_ORIGIN=http://localhost:5173
   ```
2. Install dependencies & run:
   ```bash
   npm install
   npm run dev
   ```

The server automatically seeds default Class 9–12 scholarships, payment methods, and the initial admin account on first connection to MongoDB.
