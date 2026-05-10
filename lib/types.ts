export type SkillTag =
  | "フロントエンド"
  | "バックエンド"
  | "インフラ/クラウド"
  | "AI/機械学習"
  | "モバイル"
  | "データ分析"
  | "セキュリティ"
  | "DevOps"
  | "UI/UXデザイン"
  | "ゲーム開発"
  | "組み込み/IoT"
  | "ブロックチェーン";

export type ExperienceYear =
  | "1年未満"
  | "1〜3年"
  | "3〜5年"
  | "5〜10年"
  | "10年以上";

export type WeeklyHours =
  | "5時間未満"
  | "5〜10時間"
  | "10〜20時間"
  | "20時間以上";

export type MonthlyGoal =
  | "1〜5万円"
  | "5〜10万円"
  | "10〜30万円"
  | "30万円以上";

export type EmploymentType =
  | "会社員（正社員）"
  | "フリーランス"
  | "学生"
  | "その他";

export interface DiagnosisInput {
  skills: SkillTag[];
  noSkills: boolean;
  experience: ExperienceYear;
  weeklyHours: WeeklyHours;
  monthlyGoal: MonthlyGoal;
  employment: EmploymentType;
}

export interface Strategy {
  rank: number;
  name: string;
  description: string;
  monthlyIncome: string;
  difficulty: number;
  timeToFirst: string;
  firstSteps: string[];
  matchScore: number;
}

export interface DiagnosisResult {
  strategies: Strategy[];
  xThemes: string[];
  overallAdvice: string;
  strengths: string[];
}
