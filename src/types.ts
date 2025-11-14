export interface Analysis {
  id: number;
  url: string;
  timestamp: string;
  scores: {
    performance: number;
    seo: number;
    accessibility: number;
    overall: number;
  };
  title: string;
  fullUrl: string;
}

export interface Metric {
  title: string;
  icon: string;
  value: string;
  unit: string;
  target: string;
}

export interface Issue {
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  recommendation: string;
}

export interface IssuesByCategory {
  performance: Issue[];
  seo: Issue[];
  accessibility: Issue[];
  bestPractices: Issue[];
}