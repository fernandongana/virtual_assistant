import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { UserService } from '../services/UserService';
import { z } from 'zod';

export class UserController {
    async register(req: Request, res: Response) {
        const schema = z.object({
            name: z.string(),
            email: z.string().email(),
            password: z.string().min(6),
        });

        const data = schema.parse(req.body);
        const service = container.resolve(UserService);

        const user = await service.register(data);
        res.status(201).json(user);
    }

    async login(req: Request, res: Response) {
        const schema = z.object({
            email: z.string().email(),
            password: z.string(),
        });

        const { email, password } = schema.parse(req.body);
        const service = container.resolve(UserService);

        const result = await service.login(email, password);
        res.json(result);
    }

    async list(req: Request, res: Response) {
        const service = container.resolve(UserService);
        const users = await service.listUsers();
        res.json(users);
    }
}