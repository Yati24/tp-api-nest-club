import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Actualite } from './config/actualite.entity';
import { NouvelArticleDto } from './config/create-actualite.dto';
import { Adherent } from '../adherent/config/adherent.entity';

@Injectable()
export class ActualiteService {
  constructor(
    @InjectRepository(Actualite)
    private readonly depotArticles: Repository<Actualite>,
  ) {}

  async publierArticle(donnees: NouvelArticleDto, redacteur: Adherent) {
    const article = this.depotArticles.create({
      ...donnees,
      redacteur,
    });
    return this.depotArticles.save(article);
  }

  async recupererTousArticles() {
    return this.depotArticles.find();
  }

  async recupererArticleParId(identifiant: number) {
    return this.depotArticles.findOne({ where: { id: identifiant } });
  }
}