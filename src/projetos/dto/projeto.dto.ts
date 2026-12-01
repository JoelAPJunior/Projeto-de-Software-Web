import { Transform, Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export enum StatusProjeto {
  Planejamento = 'Planejamento',
  EmAndamento = 'Em andamento',
  Concluido = 'Concluido',
}

export class ProjetoDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  nome: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  descricao?: string;

  @Transform(({ value }) => value === '' ? undefined : value)
  @IsOptional()
  @IsDateString()
  data_inicio?: string;

  @Transform(({ value }) => value === '' ? undefined : value)
  @IsOptional()
  @IsDateString()
  data_fim?: string;

  @IsEnum(StatusProjeto)
  status: StatusProjeto;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  usuario_id: number;
}
