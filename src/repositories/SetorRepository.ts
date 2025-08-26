import { PrismaClient} from '@prisma/client';
import { prisma } from "../../prisma/client";
import { injectable } from 'tsyringe';
import {SetorDto} from "../dtos/SetorDto";

@injectable()
export class SetorRepository {
    private readonly prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    async create(setorDto: SetorDto) {
        return this.prisma.setor.create({
            data: {
                nome: setorDto.nome,
                sigla: setorDto.sigla,
                descricao: setorDto.descricao,
            }
        });
    }

    async findById(id: number) {
        return this.prisma.setor.findUnique({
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

        const [setores, total] = await Promise.all([
            this.prisma.setor.findMany({
                where,
                skip,
                take: limit,
                orderBy: { id: 'desc' },
            }),
            this.prisma.setor.count({ where }),
        ]);

        return { setores, total };
    }

    async update(id: number, setorDto: SetorDto) {
        return this.prisma.setor.update({
            where: { id },
            data: {
                nome: setorDto.nome,
                sigla: setorDto.sigla,
                descricao: setorDto.descricao,
            }
        });
    }

    async delete(id: number) {
        await this.prisma.setor.delete({
            where: { id },
        });
    }
}