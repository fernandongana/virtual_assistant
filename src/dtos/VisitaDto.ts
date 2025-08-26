
export interface VisitaDto {
    id: number;
    dataEntrada: Date | null;
    dataSaida: Date | null;
    status: 'AGENDADA' | 'EM_ANDAMENTO' | 'FINALIZADA' | 'CANCELADA';
    motivo: string;
    visitanteId: number;
    funcionarioId: number;
    setorId: number;
    createdAt: Date;
}

export interface CreateVisitaDto {
    dataAgendada: Date;
    motivo: string;
    visitanteId: number;
    funcionarioId: number;
    setorId: number;
}

export interface UpdateVisitaDto {
    dataAgendada?: Date;
    motivo?: string;
    status?: 'AGENDADA' | 'EM_ANDAMENTO' | 'FINALIZADA' | 'CANCELADA';
}