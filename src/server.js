import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from 'url';

// --- Configuration ---
dotenv.config();

// --- PATH RESOLUTION (Crucial for ES Modules and static files) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); // Points to C:\...\backend\src
const backendRoot = path.join(__dirname, '..'); // Points to C:\...\backend
const projectRoot = path.join(backendRoot, '..'); // Points to C:\Users\modhi\Desktop\SIH2025
// ---------------------

const app = express();
app.use(cors());
app.use(express.json());

// --- Database Connection (Removed deprecated options) ---
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));


// --- STATIC FILE SERVING (FIXED for 'Cannot GET') ---
// 1. Tell Express to serve files from the absolute path of the 'public' folder.
app.use(express.static(path.join(projectRoot, 'public')));

// 2. Set the default root route (http://localhost:8080/)
app.get('/', (req, res) => {
    res.sendFile(path.join(projectRoot, 'public', 'welcome.html'));
});


// --- Import and Use API Routes ---

// Ensure these files exist in src/routes/
import moodRoutes from "./routes/mood.js";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import appointmentRoutes from "./routes/appointment.js";

// Test route
app.get("/api/test", (req, res) => {
    res.send("Backend is running 🚀");
});

app.use("/api/mood", moodRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", profileRoutes);
app.use("/api/appointments", appointmentRoutes);


// 4. Start the Server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${8080}`);
    console.log(`Open the app at: http://localhost:${8080}/`);
});