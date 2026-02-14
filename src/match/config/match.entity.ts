import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Adherent } from '../../adherent/config/adherent.entity';

@Entity('rencontres')
export class Match {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  dateRencontre: string;

  @Column()
  equipeAdverse: string;

  @Column({ nullable: true })
  resultat: string;

  @ManyToMany(() => Adherent, (membre) => membre.rencontres)
  @JoinTable()
  joueurs: Adherent[];
}