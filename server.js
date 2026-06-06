import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from './configs/db.js'; // Note: ES Modules me file extension (.js) likhna zaroori hota hai
import studentRoutes from './routes/studentRoutes.js'; // Student routes import kiye

// Load env variables
dotenv.config();

// Initialize App
const app = express();

// Database Connect
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes Links (Yeh line laga di hai)
app.use('/api/students', studentRoutes);

// Base Route
app.get('/', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: "Course Enrollment API is live using ES Modules!" 
  });
});

// Port & Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is up and running on PO: ${PORT}`);
});