import { Controller, Get, Post, Body, Param, UseGuards, Request, Patch, ParseIntPipe, Delete } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GardeRoles } from '../auth/guards/roles.guard';
import { AutoriserRoles } from '../auth/decorators/roles.decorator';
import { TypeRole } from '../adherent/config/adherent.entity';
import { MatchService } from './match.service';

@Controller('rencontres')
export class MatchController {
  constructor(private readonly serviceRencontres: MatchService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), GardeRoles)
  @AutoriserRoles(TypeRole.ENTRAINEUR)
  creerRencontre(@Body() donneesRencontre: any) {
    return this.serviceRencontres.planifierRencontre(donneesRencontre);
  }

  @Get()
  listerRencontres() {
    return this.serviceRencontres.listerRencontres();
  }

  @Post(':id/participation')
  @UseGuards(AuthGuard('jwt'), GardeRoles)
  @AutoriserRoles(TypeRole.SPORTIF)
  participer(@Param('id') identifiant: number, @Request() req) {
    return this.serviceRencontres.inscrireJoueur(identifiant, req.user.id);
  }

  @Delete(':id/participation')
  @UseGuards(AuthGuard('jwt'))
  annulerParticipation(@Param('id', ParseIntPipe) identifiant: number, @Request() req) {
    return this.serviceRencontres.desinscrireJoueur(identifiant, req.user.id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), GardeRoles)
  @AutoriserRoles(TypeRole.ENTRAINEUR)
  modifier(@Param('id', ParseIntPipe) identifiant: number, @Body() modifications: any) {
    return this.serviceRencontres.modifierRencontre(identifiant, modifications);
  }
}