import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Match } from '../../match/config/match.entity';

export enum TypeRole {
  ENTRAINEUR = 'coach',
  REDACTEUR = 'contributeur',
  SPORTIF = 'joueur',
}

@Entity('membres')
export class Adherent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  adresseMail: string;

  @Column()
  motDePasse: string;

  @Column()
  nomFamille: string;

  @Column()
  prenomUsuel: string;

  @Column({ type: 'text', default: TypeRole.SPORTIF })
  typeRole: TypeRole; 

  @Column({ type: 'date', nullable: true })
  dateNaissance: Date;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  dateAdhesion: Date;

  @ManyToMany(() => Match, (rencontre) => rencontre.joueurs)
  rencontres: Match[];
}