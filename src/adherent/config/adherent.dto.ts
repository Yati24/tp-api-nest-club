import { Adherent, TypeRole } from './adherent.entity';
import { IsEmail, IsNotEmpty, IsString, IsEnum, IsOptional, IsDateString } from 'class-validator';

export class NouveauMembreDto {
  @IsEmail({}, { message: 'Format email incorrect' })
  @IsNotEmpty()
  adresseMail: string;

  @IsString()
  @IsNotEmpty()
  motDePasse: string;

  @IsString()
  @IsNotEmpty()
  nomFamille: string;

  @IsString()
  @IsNotEmpty()
  prenomUsuel: string;

  @IsEnum(TypeRole)
  @IsOptional() 
  typeRole?: TypeRole;

  @IsDateString()
  @IsOptional()
  dateNaissance?: string;
}
