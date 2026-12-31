
import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import userRouter from "./user.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "User Authentication API is running"
    });
});

// Authentication Routes
app.use("/auth", userRouter);

// Server Port
const PORT = process.env.PORT || 3000;

// Start Server
const startServer = async (): Promise<void> => {
    try {
        await connectDB();

        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server failed to start:", error);
        process.exit(1);
    }
};

startServer();
