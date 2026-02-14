import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Match } from './config/match.entity';
import { Adherent, TypeRole } from '../adherent/config/adherent.entity';

@Injectable()
export class MatchService {
  constructor(
    @InjectRepository(Match) 
    private readonly depotRencontres: Repository<Match>,
    @InjectRepository(Adherent) 
    private readonly depotMembres: Repository<Adherent>,
  ) {}

  async planifierRencontre(donneesRencontre: Partial<Match>) {
    const rencontreExistante = await this.depotRencontres.findOne({ 
      where: { dateRencontre: donneesRencontre.dateRencontre } 
    });
    
    if (rencontreExistante) {
      throw new BadRequestException('Une rencontre est déjà planifiée à cette date.');
    }
    
    const nouvelleRencontre = this.depotRencontres.create(donneesRencontre);
    return this.depotRencontres.save(nouvelleRencontre);
  }

  async listerRencontres() {
    return this.depotRencontres.find({ relations: ['joueurs'] });
  }

  async inscrireJoueur(idRencontre: number, idMembre: number) {
    const rencontre = await this.depotRencontres.findOne({ 
      where: { id: idRencontre }, 
      relations: ['joueurs'] 
    });
    const membre = await this.depotMembres.findOne({ where: { id: idMembre } });

    if (!rencontre || !membre) {
      throw new NotFoundException('Rencontre ou membre non trouvé');
    }

    if (membre.typeRole !== TypeRole.SPORTIF) {
      throw new BadRequestException('Seuls les sportifs peuvent participer aux rencontres.');
    }

    rencontre.joueurs.push(membre);
    return this.depotRencontres.save(rencontre);
  }

  async modifierRencontre(identifiant: number, modifications: Partial<Match>) {
    const rencontre = await this.depotRencontres.findOne({ where: { id: identifiant } });
    
    if (!rencontre) {
      throw new NotFoundException('Rencontre non trouvée');
    }

    Object.assign(rencontre, modifications);
    return this.depotRencontres.save(rencontre);
  }

  async desinscrireJoueur(idRencontre: number, idMembre: number) {
    const rencontre = await this.depotRencontres.findOne({
      where: { id: idRencontre },
      relations: ['joueurs'],
    });

    if (!rencontre) {
      throw new NotFoundException('Rencontre non trouvée');
    }

    rencontre.joueurs = rencontre.joueurs.filter((j) => j.id !== idMembre);
    return this.depotRencontres.save(rencontre);
  }
}