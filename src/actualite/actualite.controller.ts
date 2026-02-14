import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { ActualiteService } from './actualite.service';
import { NouvelArticleDto } from './config/create-actualite.dto';
import { AuthGuard } from '@nestjs/passport';
import { GardeRoles } from '../auth/guards/roles.guard';
import { AutoriserRoles } from '../auth/decorators/roles.decorator';
import { TypeRole } from '../adherent/config/adherent.entity';

@Controller('articles')
export class ActualiteController {
  constructor(private readonly serviceArticles: ActualiteService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), GardeRoles)
  @AutoriserRoles(TypeRole.REDACTEUR)
  publier(@Body() donnees: NouvelArticleDto, @Request() req) {
    return this.serviceArticles.publierArticle(donnees, req.user);
  }

  @Get()
  listerArticles() {
    return this.serviceArticles.recupererTousArticles();
  }

  @Get(':id')
  obtenirArticle(@Param('id', ParseIntPipe) identifiant: number) {
    return this.serviceArticles.recupererArticleParId(identifiant);
  }
}