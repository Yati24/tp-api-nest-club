import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Adherent } from '../../adherent/config/adherent.entity';

@Entity('articles')
export class Actualite {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  intitule: string;

  @Column({ type: 'text' })
  texte: string;

  @CreateDateColumn()
  dateCreation: Date;

  @ManyToOne(() => Adherent, { eager: true })
  redacteur: Adherent;
}