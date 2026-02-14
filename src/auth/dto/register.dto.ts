import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class InscriptionDto {
  @IsString()
  @IsNotEmpty({ message: 'Nom de famille obligatoire' })
  nomFamille: string;

  @IsString()
  @IsNotEmpty({ message: 'Prénom obligatoire' })
  prenomUsuel: string;

  @IsEmail({}, { message: 'Adresse email non valide' })
  adresseMail: string;

  @IsString()
  motDePasse: string;

  @IsEnum(['coach', 'contributeur', 'joueur'], { message: 'Type de rôle invalide' })
  typeRole: 'coach' | 'contributeur' | 'joueur';
}