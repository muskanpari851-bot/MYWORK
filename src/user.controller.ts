
import {type Request, type Response } from "express";
import userModel from "./user.model.js";

import {
    comparePassword,
    generateToken,
    hashPassword
} from "../lib/hashedpassword.js";

interface User {
    id:number;
    name: string;
    email: string;
    password: string;
}

// Register User
export const registerUser = async (
    req: Request<{}, {}, User>,
    res: Response
): Promise<any> => {
    try {
        const { email, name, password } = req.body;


        // Check Existing User
        const existingUser = await userModel.findOne({ email:email });

        if (existingUser) {
            return res.status(400).json({
                message: "User with this email already exists"
            });
        }

 // Hash Password
        const hashedPassword = await hashPassword(password);        

        // Create New User
        const user = new userModel({
            email:email,
            name:name,
            password: hashedPassword
        });

        await user.save();

        const payload = {
            id: user._id,
            email: user.email,
            name: user.name
        };

        return res.status(201).json({
            message: "User created successfully",
            user: payload
        });

    } catch (error) {
        console.error("Error creating user:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// Login User
export const loginUser = async (
    req: Request<{}, {}, {
        email: string;
        password: string;
    }>,
    res: Response
): Promise<any> => {
    try {
        const { email, password } = req.body;

        // Find User
        const user = await userModel.
        findOne({ email:email })
        .select("+password");

        if (!user) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        // Compare Password
        const isMatch = await comparePassword(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email and password"
            });
        }

        const payload = {
            id: user._id,
            email: user.email,
            name: user.name
        };

    
        // Generate JWT Token
        const token = generateToken(payload);

        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        console.error("Error logging in user:", error);

        return res.status(500).json({
      
            message: "Internal Server Error"
        });
    }
 };
    
          // Get All Users
    export const getUsers = async (
        req: Request,
        res: Response
    ): Promise<any> => {
        try {
            const users = await userModel.find().select("name email");
    
            return res.status(200).json({
                message: "Users fetched successfully",
                users
            });
    
        } catch (error) {
            console.error("Error fetching users:", error);
    
            return res.status(500).json({
                message: "Internal Server Error"
            });
        }
    };