import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

const CLE_SECRETE = 'CLE_SECRETE_A_CHANGER';

@Injectable()
export class StrategieJwt extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: CLE_SECRETE,
    });
  }

  async validate(contenu: any) {
    return { 
      id: contenu.sub, 
      email: contenu.email, 
      role: contenu.role,
    };
  }
}