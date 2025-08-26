import {inject, injectable} from "tsyringe";
import {FuncionarioRepository} from "../repositories/FuncionarioRepository";
import {FuncionarioDto} from "../dtos/FuncionarioDto";
import {AppError} from "../middlewares/ErrorHandler";

@injectable()
export class FuncionarioService {

    constructor(
        @inject(FuncionarioRepository) private funcionarioRepository: FuncionarioRepository
    ) {
    }

    async registerFuncionario(funcionarioDto: FuncionarioDto) {
        const exists = await this.funcionarioRepository.findByEmail(funcionarioDto.email);
        if (exists) throw new Error('Funcionario ja existe');

        return this.funcionarioRepository.create(funcionarioDto);
    }

    async getAllFuncionarios(
        page: number = 1,
        limit: number = 10,
        filters?: any
    ) {
        const {funcionarios, total} = await this.funcionarioRepository.findAll(page, limit, filters);
        const totalPages = Math.ceil(total / limit);

        return {funcionarios, total, page, totalPages};
    }

    async updateFuncionario(id: number, funcionarioDto: FuncionarioDto) {
        const funcionario = await this.funcionarioRepository.findById(id);

        if (!funcionario) {
            throw new AppError('Funcionario não encontrada', 404);
        }

        return this.funcionarioRepository.update(id, funcionarioDto);
    }

    async deleteFuncionario(id: number): Promise<void> {
        const funcionario = await this.funcionarioRepository.findById(id);

        if (!funcionario) {
            throw new AppError('Funcionario não encontrado', 404);
        }

        await this.funcionarioRepository.delete(id);
    }

    async getFuncionarioById(id: number) {
        const funcionario = await this.funcionarioRepository.findById(id);

        if (!funcionario) {
            throw new AppError('Funcionario não encontrado', 404);
        }

        return funcionario;
    }
}