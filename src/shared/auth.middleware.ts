import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/http-error";

// Simple demo authentication middleware.
// In real apps, replace this with JWT or session-based auth.

const API_KEY_HEADER = "x-api-key";
const VALID_API_KEY = "super-secret-api-key";

export function authenticate(req: Request, _res: Response, next: NextFunction): void {
  const apiKey = req.header(API_KEY_HEADER);

  if (!apiKey || apiKey !== VALID_API_KEY) {
    return next(new HttpError(401, "Unauthorized"));
  }

  next();
}

