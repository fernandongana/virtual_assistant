import { PrismaClient} from '@prisma/client';
import { prisma } from "../../prisma/client";
import { injectable } from 'tsyringe';
import {CreateVisitaDto, UpdateVisitaDto} from "../dtos/VisitaDto";

@injectable()
export class VisitaRepository {
    private readonly prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    async create(visitaData: CreateVisitaDto) {
        return this.prisma.visita.create({
            data: {
                ...visitaData,
                status: 'AGENDADA',
            },
        });
    }

    async findById(id: number) {
        return this.prisma.visita.findUnique({
            where: { id },
            include: {
                visitante: true,
                funcionario: true,
                setor: true,
            },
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
            if (filters.status) where.status = filters.status;
            if (filters.dataInicio) where.dataAgendada = { gte: new Date(filters.dataInicio) };
            if (filters.dataFim) {
                where.dataAgendada = {
                    ...where.dataAgendada,
                    lte: new Date(filters.dataFim)
                };
            }
        }

        const [visitas, total] = await Promise.all([
            this.prisma.visita.findMany({
                where,
                skip,
                take: limit,
                include: {
                    visitante: true,
                    funcionario: true,
                    setor: true,
                },
                orderBy: { dataAgendada: 'desc' },
            }),
            this.prisma.visita.count({ where }),
        ]);

        return { visitas, total };
    }

    async update(id: number, visitaData: UpdateVisitaDto) {
        return this.prisma.visita.update({
            where: { id },
            data: visitaData,
        });
    }

    async delete(id: number) {
        await this.prisma.visita.delete({
            where: { id },
        });
    }

    async registrarEntrada(id: number) {
        return this.prisma.visita.update({
            where: { id },
            data: {
                dataEntrada: new Date(),
                status: 'EM_ANDAMENTO',
            },
        });
    }

    async registrarSaida(id: number) {
        return this.prisma.visita.update({
            where: { id },
            data: {
                status: 'FINALIZADA',
            },
        });
    }
}