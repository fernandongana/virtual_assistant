import { injectable, inject } from 'tsyringe';
import {VisitaRepository} from "../repositories/VisitaRepository";
import {AppError} from "../middlewares/ErrorHandler";
import {CreateVisitaDto, UpdateVisitaDto} from "../dtos/VisitaDto";

@injectable()
export class VisitaService {

    constructor(
        @inject(VisitaRepository) private visitaRepository: VisitaRepository
    ) {}

    async createVisita(visitaData: CreateVisitaDto) {
        // Validar se a data de agendamento é futura
        if (new Date(visitaData.dataAgendada) < new Date()) {
            throw new AppError('A data de agendamento deve ser futura', 400);
        }

        const visitasExistentes = await this.visitaRepository.findAll(1, 1, {
            dataInicio: visitaData.dataAgendada,
            dataFim: new Date(new Date(visitaData.dataAgendada).getTime() + 30 * 60000), // 30 minutos depois
        });

        if (visitasExistentes.total > 0) {
            throw new AppError('Já existe uma visita agendada para este horário', 409);
        }

        return this.visitaRepository.create(visitaData);
    }

    async getVisitaById(id: number) {
        const visita = await this.visitaRepository.findById(id);

        if (!visita) {
            throw new AppError('VisitaDto não encontrada', 404);
        }

        return visita;
    }

    async getAllVisitas(
        page: number = 1,
        limit: number = 10,
        filters?: any
    ) {
        const { visitas, total } = await this.visitaRepository.findAll(page, limit, filters);
        const totalPages = Math.ceil(total / limit);

        return { visitas, total, page, totalPages };
    }

    async updateVisita(id: number, visitaData: UpdateVisitaDto) {
        const visita = await this.visitaRepository.findById(id);

        if (!visita) {
            throw new AppError('Visita não encontrada', 404);
        }

        if (visita.status === 'FINALIZADA' || visita.status === 'CANCELADA') {
            throw new AppError('Não é possível alterar uma visita finalizada ou cancelada', 400);
        }

        return this.visitaRepository.update(id, visitaData);
    }

    async deleteVisita(id: number): Promise<void> {
        const visita = await this.visitaRepository.findById(id);

        if (!visita) {
            throw new AppError('Visita não encontrada', 404);
        }

        await this.visitaRepository.delete(id);
    }

    async registrarEntrada(id: number) {
        const visita = await this.visitaRepository.findById(id);

        if (!visita) {
            throw new AppError('Visita não encontrada', 404);
        }

        if (visita.status !== 'AGENDADA') {
            throw new AppError('Só é possível registrar entrada para visitas agendadas', 400);
        }

        return this.visitaRepository.registrarEntrada(id);
    }

    async registrarSaida(id: number) {
        const visita = await this.visitaRepository.findById(id);

        if (!visita) {
            throw new AppError('VisitaDto não encontrada', 404);
        }

        if (visita.status !== 'EM_ANDAMENTO') {
            throw new AppError('Só é possível registrar saída para visitas em andamento', 400);
        }

        if (!visita.dataEntrada) {
            throw new AppError('Não foi registrada entrada para esta visita', 400);
        }

        return this.visitaRepository.registrarSaida(id);
    }
}