export type Service = {
  id: string;
  titre: string;
  categorie: string;
  horaires: string;
  lieu: string;
  description: string;
};

export const services: Service[] = [
  {
    id: 's1',
    titre: 'Bibliothèque Universitaire',
    categorie: 'Documentation',
    horaires: '08h30 - 19h00',
    lieu: 'Bâtiment A',
    description: 'Consultation sur place, prêt de livres et salles de travail.',
  },
  {
    id: 's2',
    titre: 'Bureau des Étudiants',
    categorie: 'Vie étudiante',
    horaires: '09h00 - 17h00',
    lieu: 'Bâtiment B',
    description: 'Attestations, clubs et accompagnement administratif.',
  },
  {
    id: 's3',
    titre: 'Restauration Campus',
    categorie: 'Restauration',
    horaires: '11h30 - 15h00',
    lieu: 'Espace Sud',
    description: 'Repas complets et cafétéria à tarif étudiant.',
  },
];
