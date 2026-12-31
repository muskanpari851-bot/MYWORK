
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Hash Password
export async function hashPassword(
    password: string
): Promise<string> {

    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(
        password,
        saltRounds
    );

    return hashedPassword;
}


// Compare Password
export async function comparePassword(
    plainPassword: string,
    hashedPassword: string
): Promise<boolean> {

    return await bcrypt.compare(
        plainPassword,
        hashedPassword
    );
}


// Generate JWT Token
export function generateToken(
    payload: object
): string {

    const secretKey = process.env.JWT_SECRET;

    if (!secretKey) {
        throw new Error(
            "JWT_SECRET is not defined in environment variables"
        );
    }

    
    return jwt.sign(payload, secretKey, {
        expiresIn: "24h"
    });
}
