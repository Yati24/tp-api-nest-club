import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AdherentService } from '../adherent/adherent.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly serviceMembres: AdherentService,
    private readonly serviceJwt: JwtService,
  ) {}

  async authentifier(adresseMail: string, motDePasse: string) {
    const utilisateur = await this.serviceMembres.rechercherParEmail(adresseMail);
    
    if (!utilisateur || utilisateur.motDePasse !== motDePasse) {
      throw new UnauthorizedException('Combinaison email/mot de passe incorrecte');
    }

    const donneesToken = { 
      sub: utilisateur.id, 
      email: utilisateur.adresseMail, 
      role: utilisateur.typeRole,
    };

    return {
      token: this.serviceJwt.sign(donneesToken),
    };
  }
}