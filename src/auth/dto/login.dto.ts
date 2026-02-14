import { IsEmail, IsString, MinLength } from 'class-validator';

export class ConnexionDto {
  @IsEmail({}, { message: 'Adresse email non valide' })
  adresseMail: string;

  @IsString()
  @MinLength(1, { message: 'Mot de passe requis' })
  motDePasse: string;
}