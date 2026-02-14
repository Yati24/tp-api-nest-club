import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TypeRole } from '../../adherent/config/adherent.entity';
import { CLE_ROLES } from '../decorators/roles.decorator';

@Injectable()
export class GardeRoles implements CanActivate {
  constructor(private readonly reflecteur: Reflector) {}

  canActivate(contexte: ExecutionContext): boolean {
    const rolesRequis = this.reflecteur.getAllAndOverride<TypeRole[]>(CLE_ROLES, [
      contexte.getHandler(),
      contexte.getClass(),
    ]);

    if (!rolesRequis || rolesRequis.length === 0) {
      return true;
    }

    const requete = contexte.switchToHttp().getRequest();
    const utilisateur = requete.user;
    
    return rolesRequis.some((role) => utilisateur.role === role);
  }
}