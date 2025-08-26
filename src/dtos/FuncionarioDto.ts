import {VisitaDto} from "./VisitaDto";

export interface FuncionarioDto {
    nome: string;
    email: string;
    cargo: string;
    setorId: number;
    visits: VisitaDto[];
}