import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Adherent } from './config/adherent.entity';
import { NouveauMembreDto } from './config/adherent.dto';

@Injectable()
export class AdherentService {
  constructor(
    @InjectRepository(Adherent)
    private readonly depotMembres: Repository<Adherent>,
  ) {}

  async enregistrerMembre(donneesMembre: NouveauMembreDto): Promise<Adherent> {
    const membreEntity = this.depotMembres.create(donneesMembre);
    return this.depotMembres.save(membreEntity);
  }

  async rechercherParEmail(adresseMail: string): Promise<Adherent | null> {
    return this.depotMembres.findOne({ where: { adresseMail } });
  }

  async listerTousMembres(): Promise<Adherent[]> {
    return this.depotMembres.find({ relations: ['rencontres'] });
  }

  async obtenirMembreParId(identifiant: number): Promise<Adherent | null> {
    return this.depotMembres.findOne({
      where: { id: identifiant },
      relations: ['rencontres'],
    });
  }
}