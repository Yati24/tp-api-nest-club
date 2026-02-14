import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MembreModule } from '../adherent/adherent.module'; 
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport'; 
import { StrategieJwt } from './strategies/jwt.strategy'; 

const JWT_SECRET = 'CLE_SECRETE_A_CHANGER';
const DUREE_EXPIRATION = '24h';

@Module({
  imports: [
    MembreModule, 
    PassportModule, 
    JwtModule.register({
      global: true,
      secret: JWT_SECRET, 
      signOptions: { expiresIn: DUREE_EXPIRATION },
    }),
  ],
  providers: [AuthService, StrategieJwt],
  controllers: [AuthController],
})
export class AuthentificationModule {}