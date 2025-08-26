import {Request, Response} from "express";
import {container} from "tsyringe";
import {SetorDto} from "../dtos/SetorDto";
import {SetorService} from "../services/SetorService";

export class SetorController {

    async create(req: Request, res: Response) {
        const setorDto: SetorDto = req.body;
        const service = container.resolve(SetorService);
        const setor = await service.registerSetor(setorDto);

        return res.status(201).json(setor);
    };

    async getById(req: Request, res: Response) {
        const {id} = req.params;
        const service = container.resolve(SetorService);
        const setor = await service.getSetorById(Number(id));
        return res.json(setor);
    };

    async getAll(req: Request, res: Response) {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const filters = req.query;
        const service = container.resolve(SetorService);

        const result = await service.getAllSetores(page, limit, filters);

        return res.json(result);
    };

    async update(req: Request, res: Response) {
        const {id} = req.params;
        const setorDto: SetorDto = req.body;
        const service = container.resolve(SetorService);
        const setor = await service.updateSetor(Number(id), setorDto);

        return res.json(setor);
    };

    async delete(req: Request, res: Response) {
        const {id} = req.params;
        const service = container.resolve(SetorService);
        await service.deleteSetor(Number(id));
        return res.status(204).send();
    };
}