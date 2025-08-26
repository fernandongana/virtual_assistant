// src/middleware/errorHandler.ts - Middleware de tratamento de erros
import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
): Response => {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            error: error.message,
        });
    }

    console.error('Erro não tratado:', error);

    return res.status(500).json({
        error: 'Erro interno do servidor',
    });
};

export class AppError extends Error {
    public readonly statusCode: number;

    constructor(message: string, statusCode: number = 400) {
        super(message);
        this.statusCode = statusCode;
        this.name = 'AppError';

        // Garante que a stack trace seja capturada corretamente
        Error.captureStackTrace(this, this.constructor);
    }
}