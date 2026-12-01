import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('projetos')
export class Projeto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ type: 'text', nullable: true })
  descricao: string;

  @Column({ type: 'date', nullable: true })
  data_inicio: string;

  @Column({ type: 'date', nullable: true })
  data_fim: string;

  @Column({
    type: 'enum',
    enum: ['Planejamento', 'Em andamento', 'Concluido'],
    default: 'Planejamento',
  })
  status: string;

  @Column()
  usuario_id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  data_criacao: Date;
}