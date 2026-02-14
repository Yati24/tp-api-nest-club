import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MembreModule } from './adherent/adherent.module'; 
import { AuthentificationModule } from './auth/auth.module';
import { ArticleModule } from './actualite/actualite.module';
import { RencontreModule } from './match/match.module';

const DATABASE_CONFIG = {
  type: 'sqlite' as const,
  database: 'club_database.sqlite',
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: true,
};

@Module({
  imports: [
    TypeOrmModule.forRoot(DATABASE_CONFIG),
    MembreModule,
    AuthentificationModule,
    ArticleModule,
    RencontreModule,
  ],
})
export class AppModule {}