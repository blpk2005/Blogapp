import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

const app = express();

// --- 1. CORS Middleware (Must be defined early) ---
const corsOptions = {
    // Frontend port is assumed to be 3000 based on your screenshot
    origin: 'http://localhost:3000', 
    allowedHeaders: ['Content-Type', 'Authorization'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true, 
};

app.use(cors(corsOptions));

// --- 2. Body Parser Middleware ---
// This must come after CORS but before routes
app.use(express.json());

// --- 3. Test Route (Verification) ---
// This test route helps confirm the server is responsive
app.get('/', (req, res) => {
    res.send('API is running successfully!');
});

// --- 4. Application Routes ---
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

// --- Server Startup ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
