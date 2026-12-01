import { IsEnum } from 'class-validator';
import { PapelParticipacao } from './adicionar-participante.dto';

export class AlterarPapelDto {
  @IsEnum(PapelParticipacao)
  papel: PapelParticipacao;
}
