
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tarefas')
export class Tarefa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string;

  @Column({
    type: 'enum',
    enum: ['Baixa', 'Media', 'Alta'],
    default: 'Media',
  })
  prioridade: string;

  @Column({
    type: 'enum',
    enum: ['Pendente', 'Em andamento', 'Concluida'],
    default: 'Pendente',
  })
  status: string;

  @Column({ type: 'date', nullable: true })
  data_inicio: string;

  @Column({ type: 'date', nullable: true })
  data_entrega: string;

  @Column()
  projeto_id: number;

  @Column()
  usuario_id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  data_criacao: Date;
}
