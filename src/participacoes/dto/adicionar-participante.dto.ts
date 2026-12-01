import { Type } from 'class-transformer';
import { IsEnum, IsInt, Min } from 'class-validator';

export enum PapelParticipacao {
  Administrador = 'Administrador',
  Colaborador = 'Colaborador',
}

export class AdicionarParticipanteDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  usuario_id: number;

  @IsEnum(PapelParticipacao)
  papel: PapelParticipacao;
}
