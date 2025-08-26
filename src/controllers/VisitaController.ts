import {Request, Response} from 'express';
import {container} from 'tsyringe';
import {VisitaService} from '../services/VisitaService';
import {CreateVisitaDto, UpdateVisitaDto} from "../dtos/VisitaDto";

export class VisitaController {

    async create  (req: Request, res: Response) {
            const visitaData: CreateVisitaDto = req.body;
            const visitaService = container.resolve(VisitaService);
            const visita = await visitaService.createVisita(visitaData);

            return res.status(201).json(visita);
    };

    async getById(req: Request, res: Response) {
        const {id} = req.params;
        const visitaService = container.resolve(VisitaService);
        const visita = await visitaService.getVisitaById(Number(id));
        return res.json(visita);
    };

    async getAll(req: Request, res: Response) {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const filters = req.query;
        const visitaService = container.resolve(VisitaService);

        const result = await visitaService.getAllVisitas(page, limit, filters);

        return res.json(result);
    };

    async update(req: Request, res: Response) {
        const {id} = req.params;
        const visitaData: UpdateVisitaDto = req.body;
        const visitaService = container.resolve(VisitaService);

        const visita = await visitaService.updateVisita(Number(id), visitaData);

        return res.json(visita);
    };

    async delete(req: Request, res: Response) {
        const {id} = req.params;
        const visitaService = container.resolve(VisitaService);
        await visitaService.deleteVisita(Number(id));
        return res.status(204).send();
    };

    async registrarEntrada(req: Request, res: Response) {
        const {id} = req.params;
        const visitaService = container.resolve(VisitaService);
        const visita = await visitaService.registrarEntrada(Number(id));

        return res.json(visita);
    };

    async registrarSaida(req: Request, res: Response) {
        const {id} = req.params;
        const visitaService = container.resolve(VisitaService);
        const visita = await visitaService.registrarSaida(Number(id));

        return res.json(visita);
    };
}