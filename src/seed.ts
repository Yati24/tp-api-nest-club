import { DataSource } from 'typeorm';
import { Adherent, TypeRole } from './adherent/config/adherent.entity';
import { Match } from './match/config/match.entity';
import { Actualite } from './actualite/config/actualite.entity';

const dataSource = new DataSource({
  type: 'sqlite',
  database: 'club_database.sqlite',
  entities: [Adherent, Match, Actualite],
  synchronize: false,
});

async function seed() {
  await dataSource.initialize();
  console.log('Connexion à la base de données établie');

  // Suppression des données existantes
  await dataSource.query('DELETE FROM articles');
  await dataSource.query('DELETE FROM rencontres_joueurs_membres');
  await dataSource.query('DELETE FROM rencontres');
  await dataSource.query('DELETE FROM membres');
  console.log('Données existantes supprimées');

  const membreRepo = dataSource.getRepository(Adherent);
  const rencontreRepo = dataSource.getRepository(Match);
  const articleRepo = dataSource.getRepository(Actualite);

  // Création des membres
  const entraineur = membreRepo.create({
    adresseMail: 'marc.dupont@club.fr',
    motDePasse: 'coach2026',
    nomFamille: 'Dupont',
    prenomUsuel: 'Marc',
    typeRole: TypeRole.ENTRAINEUR,
    dateNaissance: new Date('1975-03-15'),
  });

  const redacteur = membreRepo.create({
    adresseMail: 'julie.martin@club.fr',
    motDePasse: 'redac2026',
    nomFamille: 'Martin',
    prenomUsuel: 'Julie',
    typeRole: TypeRole.REDACTEUR,
    dateNaissance: new Date('1988-07-22'),
  });

  const joueur1 = membreRepo.create({
    adresseMail: 'lucas.bernard@club.fr',
    motDePasse: 'joueur2026',
    nomFamille: 'Bernard',
    prenomUsuel: 'Lucas',
    typeRole: TypeRole.SPORTIF,
    dateNaissance: new Date('2000-01-10'),
  });

  const joueur2 = membreRepo.create({
    adresseMail: 'emma.petit@club.fr',
    motDePasse: 'joueur2026',
    nomFamille: 'Petit',
    prenomUsuel: 'Emma',
    typeRole: TypeRole.SPORTIF,
    dateNaissance: new Date('1999-05-18'),
  });

  const joueur3 = membreRepo.create({
    adresseMail: 'thomas.moreau@club.fr',
    motDePasse: 'joueur2026',
    nomFamille: 'Moreau',
    prenomUsuel: 'Thomas',
    typeRole: TypeRole.SPORTIF,
    dateNaissance: new Date('2001-11-30'),
  });

  const joueur4 = membreRepo.create({
    adresseMail: 'lea.dubois@club.fr',
    motDePasse: 'joueur2026',
    nomFamille: 'Dubois',
    prenomUsuel: 'Léa',
    typeRole: TypeRole.SPORTIF,
    dateNaissance: new Date('1998-09-05'),
  });

  await membreRepo.save([entraineur, redacteur, joueur1, joueur2, joueur3, joueur4]);
  console.log('6 membres créés');

  // Création des rencontres
  const rencontre1 = rencontreRepo.create({
    dateRencontre: '2026-02-20',
    equipeAdverse: 'FC Riverside',
    joueurs: [joueur1, joueur2, joueur3],
  });

  const rencontre2 = rencontreRepo.create({
    dateRencontre: '2026-02-27',
    equipeAdverse: 'AS Montagne',
    joueurs: [joueur1, joueur4],
  });

  const rencontre3 = rencontreRepo.create({
    dateRencontre: '2026-01-15',
    equipeAdverse: 'SC Vallée',
    resultat: '3-1',
    joueurs: [joueur2, joueur3, joueur4],
  });

  await rencontreRepo.save([rencontre1, rencontre2, rencontre3]);
  console.log('3 rencontres créées');

  // Création des articles
  const article1 = articleRepo.create({
    intitule: 'Victoire éclatante contre SC Vallée',
    texte: 'Notre équipe a remporté une victoire mémorable 3-1 face à SC Vallée. Les joueurs ont démontré une excellente cohésion et un esprit combatif remarquable.',
    redacteur: redacteur,
  });

  const article2 = articleRepo.create({
    intitule: 'Préparation intensive pour la saison',
    texte: 'L\'entraîneur Marc Dupont a mis en place un programme de préparation physique renforcé. Les séances s\'intensifient en vue des prochaines échéances.',
    redacteur: redacteur,
  });

  const article3 = articleRepo.create({
    intitule: 'Bienvenue aux nouveaux membres',
    texte: 'Le club accueille cette saison plusieurs nouveaux talents prometteurs. Nous leur souhaitons la bienvenue et une excellente intégration dans l\'équipe.',
    redacteur: redacteur,
  });

  await articleRepo.save([article1, article2, article3]);
  console.log('3 articles créés');

  await dataSource.destroy();
  console.log('Seed terminé avec succès !');
}

seed().catch((error) => {
  console.error('Erreur lors du seed:', error);
  process.exit(1);
});
