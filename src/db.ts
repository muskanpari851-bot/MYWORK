import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
    try {
        const MONGO_URL = process.env.MONGO_URL;

        if (!MONGO_URL) {
            throw new Error("MONGO_URL is missing in .env");
        }

        await mongoose.connect(MONGO_URL);

        console.log("MongoDB Connected Successfully");

    } catch (error) {
        console.error("MongoDB Connection Failed:", error);
        throw error;
    }
};