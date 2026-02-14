import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class NouvelArticleDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  intitule: string;

  @IsString()
  @IsNotEmpty()
  texte: string;
}