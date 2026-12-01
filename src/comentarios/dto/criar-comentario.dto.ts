import { Transform, Type } from 'class-transformer';
import { IsInt, IsString, MaxLength, Min, MinLength } from 'class-validator';

export class CriarComentarioDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  texto: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  usuario_id: number;
}
