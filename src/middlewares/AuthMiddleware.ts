import {NextFunction, Request, Response} from 'express';
import jwt from 'jsonwebtoken';
import {auth} from '../config/auth';

export function ensureAuthenticated(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Token missing' });

    const [, token] = authHeader.split(' ');

    try {
        req.user = jwt.verify(token, auth.jwt.secret);
        return next();
    } catch {
        return res.status(401).json({ message: 'Invalid token' });
    }
}