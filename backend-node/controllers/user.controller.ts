import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

// 1. Explicit Validation Schema (Rule: node-api-agent.md)
const CreateUserSchema = z.object({
  email: z.string().email({ message: "Invalid email structure" }),
  username: z.string().min(3, { message: "Username must be 3+ characters" }),
  role: z.enum(['admin', 'user']).default('user'),
});

// Infer strict types directly from the Zod Schema (Zero 'any' allowed)
type CreateUserPayload = z.infer<typeof CreateUserSchema>;

// 2. Controller Layer (Rule: Process HTTP details, delegate business logic)
const createUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Fail early: Runtime data validation before hitting service logic
    const validatedBody: CreateUserPayload = CreateUserSchema.parse(req.body);

    // Call service layer (Abstraction boundary)
    const newUser = await UserService.register(validatedBody);

    res.status(201).json({
      success: true,
      data: newUser,
    });
  } catch (error) {
    // Delegate to central error middleware; never expose raw engine errors
    next(error); 
  }
};

// Mock service layer for compilation consistency
const UserService = {
  register: async (data: CreateUserPayload) => {
    return { id: "usr_12345", ...data, createdAt: new Date().toISOString() };
  }
};

module.exports = { CreateUserSchema, createUserController };
