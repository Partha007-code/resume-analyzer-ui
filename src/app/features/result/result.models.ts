export interface SkillMatchItem {
  name: string;
  score: number;
  accent: string;
}

export interface ResumeQualityItem {
  icon: string;
  title: string;
  status: 'Excellent' | 'Strong' | 'Good' | 'Needs Work';
}
