import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  obtenirMessageBienvenue(): string {
    return 'Bienvenue sur l\'API du club !';
  }
}
