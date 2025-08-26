import { PrismaClient} from '@prisma/client';
import { prisma } from "../../prisma/client";
import { injectable } from 'tsyringe';
import {FuncionarioDto} from "../dtos/FuncionarioDto";

@injectable()
export class FuncionarioRepository {
    private readonly prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    async create(funcionarioDto: FuncionarioDto) {
        return this.prisma.funcionario.create({
            data: {
                nome: funcionarioDto.nome,
                email: funcionarioDto.email,
                cargo: funcionarioDto.cargo,
                setorId: funcionarioDto.setorId
            }
        });
    }

    async findByEmail(email: string) {
        return prisma.funcionario.findUnique({ where: { email } });
    }

    async findById(id: number) {
        return this.prisma.funcionario.findUnique({
            where: { id },
        });
    }

    async findAll(
        page: number = 1,
        limit: number = 10,
        filters?: any
    ) {
        const skip = (page - 1) * limit;

        const where: any = {};

        if (filters) {
            if (filters.nome) where.nome = filters.nome;
            if (filters.email) where.email = filters.email;
        }

        const [funcionarios, total] = await Promise.all([
            this.prisma.funcionario.findMany({
                where,
                skip,
                take: limit,
                include: {
                    setor: true,
                },
                orderBy: { id: 'desc' },
            }),
            this.prisma.funcionario.count({ where }),
        ]);

        return { funcionarios, total };
    }

    async update(id: number, funcionarioDto: FuncionarioDto) {
        return this.prisma.funcionario.update({
            where: { id },
            data: {
                nome: funcionarioDto.nome,
                email: funcionarioDto.email,
                cargo: funcionarioDto.cargo,
                setorId: funcionarioDto.setorId
            }
        });
    }

    async delete(id: number) {
        await this.prisma.funcionario.delete({
            where: { id },
        });
    }
}