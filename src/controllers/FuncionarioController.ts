import {Request, Response} from "express";
import {container} from "tsyringe";
import {FuncionarioService} from "../services/FuncionarioService";
import {FuncionarioDto} from "../dtos/FuncionarioDto";

export class FuncionarioController {

    async create(req: Request, res: Response) {
        const funcionarioDto: FuncionarioDto = req.body;
        const funcionarioService = container.resolve(FuncionarioService);
        const funcionario = await funcionarioService.registerFuncionario(funcionarioDto);

        return res.status(201).json(funcionario);
    };

    async getById(req: Request, res: Response) {
        const {id} = req.params;
        const service = container.resolve(FuncionarioService);
        const funcionario = await service.getFuncionarioById(Number(id));
        return res.json(funcionario);
    };

    async getAll(req: Request, res: Response) {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const filters = req.query;
        const service = container.resolve(FuncionarioService);

        const result = await service.getAllFuncionarios(page, limit, filters);

        return res.json(result);
    };

    async update(req: Request, res: Response) {
        const {id} = req.params;
        const funcionarioDto: FuncionarioDto = req.body;
        const service = container.resolve(FuncionarioService);
        const funcionario = await service.updateFuncionario(Number(id), funcionarioDto);

        return res.json(funcionario);
    };

    async delete(req: Request, res: Response) {
        const {id} = req.params;
        const service = container.resolve(FuncionarioService);
        await service.deleteFuncionario(Number(id));
        return res.status(204).send();
    };
}