import { RequestHandler } from "express";
import { z } from "zod";

// Define the request schema for validation
const registerSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    email: string;
    createdAt: string;
  };
}

export const handleRegister: RequestHandler = async (req, res) => {
  try {
    // Validate the request body
    const validatedData = registerSchema.parse(req.body);
    const { email, password } = validatedData;

    // Simulate user creation (in a real app, you'd save to database)
    // For demo purposes, we'll just return success with mock data
    const mockUser = {
      id: `user_${Date.now()}`,
      email: email,
      createdAt: new Date().toISOString(),
    };

    // In a real application, you would:
    // 1. Hash the password
    // 2. Check if user already exists
    // 3. Save user to database
    // 4. Send verification email
    // 5. Return JWT token or session

    console.log(`Demo: Creating user with email: ${email}`);
    
    const response: RegisterResponse = {
      success: true,
      message: "User created successfully",
      user: mockUser,
    };

    res.status(201).json(response);
  } catch (error) {
    console.error("Error in register handler:", error);

    if (error instanceof z.ZodError) {
      // Validation error
      res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors,
      });
    } else {
      // Server error
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
};
