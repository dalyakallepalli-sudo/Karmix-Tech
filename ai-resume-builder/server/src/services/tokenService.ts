import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const signToken = (userId: string, role: string): string => {
  return jwt.sign({ userId, role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  } as jwt.SignOptions);
};
