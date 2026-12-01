import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('comentarios')
export class Comentario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  texto: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  data_criacao: Date;

  @Column()
  tarefa_id: number;

  @Column()
  usuario_id: number;
}