import {Funcionario} from "@prisma/client";

export interface SetorDto {
    id: number;
    nome: string;
    sigla: string;
    descricao: string;
    funcionarios: Funcionario[];
}