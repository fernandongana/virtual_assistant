import { injectable } from 'tsyringe';
import { UserDto } from '../dtos/UserDto';
import { prisma } from "../../prisma/client";

@injectable()
export class UserRepository {
    async create(data: UserDto) {
        return prisma.user.create({ data });
    }

    async findByEmail(email: string) {
        return prisma.user.findUnique({ where: { email } });
    }

    async findAll() {
        return prisma.user.findMany();
    }
}