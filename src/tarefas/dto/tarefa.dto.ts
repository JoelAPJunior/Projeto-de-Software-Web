import { Transform, Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export enum PrioridadeTarefa {
  Baixa = 'Baixa',
  Media = 'Media',
  Alta = 'Alta',
}

export enum StatusTarefa {
  Pendente = 'Pendente',
  EmAndamento = 'Em andamento',
  Concluida = 'Concluida',
}

export class TarefaDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  titulo: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  descricao?: string;

  @IsEnum(PrioridadeTarefa)
  prioridade: PrioridadeTarefa;

  @IsEnum(StatusTarefa)
  status: StatusTarefa;

  @Transform(({ value }) => value === '' ? undefined : value)
  @IsOptional()
  @IsDateString()
  data_inicio?: string;

  @Transform(({ value }) => value === '' ? undefined : value)
  @IsOptional()
  @IsDateString()
  data_entrega?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  projeto_id: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  usuario_id: number;

  @Transform(({ value }) => {
    if (value === undefined || value === '') return [];
    const valores = Array.isArray(value) ? value : [value];
    return valores.map((id) => Number(id));
  })
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  categorias: number[];
}
