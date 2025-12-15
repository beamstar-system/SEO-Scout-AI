export interface Lead {
  id: string;
  name: string;
  url: string;
  location: string;
  seoScore: number;
  painPoints: string[];
  opportunitySummary: string;
  contactPossible: boolean;
}

export interface OutreachDraft {
  subject: string;
  body: string;
}

export enum AppState {
  IDLE = 'IDLE',
  SEARCHING = 'SEARCHING',
  RESULTS = 'RESULTS',
  ANALYZING = 'ANALYZING',
  ERROR = 'ERROR'
}

export interface SearchParams {
  niche: string;
  location: string;
}