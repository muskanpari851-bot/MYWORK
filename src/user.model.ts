
import mongoose from "mongoose";

// User Interface
interface IUser extends Document {
    name: string;
    email: string;
    password: string;
}

// User Schema
const userSchema = new mongoose.Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            status:false
        }
    },
    {
        timestamps: true
    }
);

// Create User Model
const userModel = mongoose.model<IUser>(
    "User",
    userSchema
);

export default userModel;
