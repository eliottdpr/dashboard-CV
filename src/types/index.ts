export interface Candidate {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  poste: string;
  statut: 'OK' | 'NOK' | 'En cours';
  scoreGlobal: number;
  scoreExperience: number;
  scoreCompetence: number;
  scoreRealisation: number;
  scoreFormation: number;
  resumeIA: string;
}

export interface FilterState {
  poste: string;
  statut: string;
  scoreMin: number;
}