import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/http-error";

// Global error-handling middleware
export function errorHandler(
    err: unknown,
    _req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: NextFunction,
): void {
    if (err instanceof HttpError) {
        res.status(err.statusCode).json({
            message: err.message,
            details: err.details,
        });
        return;
    }

    console.error("Unexpected error:", err);

    res.status(500).json({
        message: "Internal server error",
    });
}

