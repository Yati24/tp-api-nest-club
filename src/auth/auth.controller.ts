import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AdherentService } from '../adherent/adherent.service';
import { NouveauMembreDto } from '../adherent/config/adherent.dto';
import { ConnexionDto } from './dto/login.dto';

@Controller('authentification')
export class AuthController {
  constructor(
    private readonly serviceAuth: AuthService,
    private readonly serviceMembres: AdherentService, 
  ) {}

  @Post('connexion')
  @HttpCode(HttpStatus.OK)
  seConnecter(@Body() donnees: ConnexionDto) {
    return this.serviceAuth.authentifier(donnees.adresseMail, donnees.motDePasse);
  }

  @Post('inscription')
  async inscrire(@Body() donneesInscription: NouveauMembreDto) {
    return this.serviceMembres.enregistrerMembre(donneesInscription);
  }
}