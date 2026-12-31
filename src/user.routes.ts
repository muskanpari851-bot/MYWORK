
import { Router } from "express";

import {
    registerUser,
    loginUser,
    getUsers
} from "./user.controller.js";

import { authMiddleware } from "./user.middleware.js";

const router = Router();

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Protected Route (JWT Authentication Test)
router.get("/get",authMiddleware,getUsers, (req, res) => {
    res.status(200).json({
        message: "Authentication successful"
    });
});

export default router;
