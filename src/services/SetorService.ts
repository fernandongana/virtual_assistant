import {inject, injectable} from "tsyringe";
import {SetorDto} from "../dtos/SetorDto";
import {AppError} from "../middlewares/ErrorHandler";
import {SetorRepository} from "../repositories/SetorRepository";

@injectable()
export class SetorService {

    constructor(
        @inject(SetorRepository) private setorRepository: SetorRepository
    ) {
    }

    async registerSetor(setorDto: SetorDto) {
        return this.setorRepository.create(setorDto);
    }

    async getAllSetores(
        page: number = 1,
        limit: number = 10,
        filters?: any
    ) {
        const {setores, total} = await this.setorRepository.findAll(page, limit, filters);
        const totalPages = Math.ceil(total / limit);

        return {setores, total, page, totalPages};
    }

    async updateSetor(id: number, funcionarioDto: SetorDto) {
        const funcionario = await this.setorRepository.findById(id);

        if (!funcionario) {
            throw new AppError('Setor não encontrada', 404);
        }

        return this.setorRepository.update(id, funcionarioDto);
    }

    async deleteSetor(id: number): Promise<void> {
        const funcionario = await this.setorRepository.findById(id);
        if (!funcionario) {
            throw new AppError('Setor não encontrado', 404);
        }

        await this.setorRepository.delete(id);
    }

    async getSetorById(id: number) {
        const setorClient = await this.setorRepository.findById(id);

        if (!setorClient) {
            throw new AppError('Setor não encontrado', 404);
        }

        return setorClient;
    }
}