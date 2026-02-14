import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { AdherentService } from './adherent.service';
import { NouveauMembreDto } from './config/adherent.dto';

@Controller('membres')
export class AdherentController {
  constructor(private readonly serviceMembres: AdherentService) {}

  @Post()
  async creerMembre(@Body() donnees: NouveauMembreDto) {
    return this.serviceMembres.enregistrerMembre(donnees);
  }

  @Get()
  async listerMembres() {
    return this.serviceMembres.listerTousMembres();
  }

  @Get(':id')
  async obtenirMembre(@Param('id', ParseIntPipe) identifiant: number) {
    return this.serviceMembres.obtenirMembreParId(identifiant);
  }
}