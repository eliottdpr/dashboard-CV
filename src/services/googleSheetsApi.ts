interface GoogleSheetsConfig {
  apiKey: string;
  spreadsheetId: string;
  range: string;
}

export class GoogleSheetsService {
  private config: GoogleSheetsConfig;
  private isConfigured: boolean;

  constructor() {
    this.config = {
      apiKey: import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || '',
      spreadsheetId: '16wVPpZV2F_kZEQueMQSV03oqHrcL-aEK72IBSqvfZeI',
      range: 'Sheet1!A:J'
    };
    this.isConfigured = !!this.config.apiKey;
    
    if (!this.isConfigured) {
      console.warn('⚠️ Clé API Google Sheets non configurée. Utilisation des données de démonstration.');
      console.warn('📝 Pour configurer l\'API, créez un fichier .env avec VITE_GOOGLE_SHEETS_API_KEY=votre_cle');
    }
  }

  async fetchCandidates() {
    // Utilisation de l'API Google Visualization (public, pas besoin de clé API)
    const SHEET_URL = "https://docs.google.com/spreadsheets/d/16wVPpZV2F_kZEQueMQSV03oqHrcL-aEK72IBSqvfZeI/gviz/tq?tqx=out:json";
    try {
      const response = await fetch(SHEET_URL);
      const text = await response.text();
      const json = JSON.parse(text.substr(47).slice(0, -2));
      const rows = json.table.rows;
      // On ne saute plus la première ligne : on lit toutes les lignes de données
      const candidates = rows.map((row: any, index: number) => {
        const c = row.c;
        return {
          id: index + 1,
          nom: c[1]?.v || '',
          prenom: c[2]?.v || '',
          email: c[3]?.v || '',
          poste: c[4]?.v || '',
          statut: c[5]?.v || 'En cours',
          scoreGlobal: parseFloat(c[6]?.v) || 0,
          scoreExperience: parseFloat(c[7]?.v) || 0,
          scoreRealisation: parseFloat(c[8]?.v) || 0,
          scoreCompetence: parseFloat(c[9]?.v) || 0,
          scoreFormation: parseFloat(c[10]?.v) || 0,
          resumeIA: c[12]?.v || ''
        };
      });
      return candidates;
    } catch (error) {
      console.error('Erreur lors de la récupération des données Google Sheets:', error);
      return [];
    }
  }

  /**
   * Met à jour le statut d'un candidat via le webhook n8n
   * @param candidateEmail L'email du candidat (clé unique)
   * @param newStatus Le nouveau statut ('OK', 'NOK', 'En cours')
   * @returns true si succès, false sinon
   */
  async updateCandidateStatus(candidateEmail: string, newStatus: string) {
    try {
      const response = await fetch('https://eliottdeper.app.n8n.cloud/webhook/change-statut', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: candidateEmail,
          statut: newStatus
        })
      });
      if (!response.ok) {
        console.error('Erreur lors de l\'appel au webhook n8n:', response.statusText);
        return false;
      }
      return true;
    } catch (error) {
      console.error('Erreur lors de l\'appel au webhook n8n:', error);
      return false;
    }
  }
}