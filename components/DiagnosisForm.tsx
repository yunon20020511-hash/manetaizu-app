"use client";

import { useState } from "react";
import type { DiagnosisInput, SkillTag, ExperienceYear, WeeklyHours, MonthlyGoal, EmploymentType } from "@/lib/types";

const SKILLS: SkillTag[] = [
  "フロントエンド", "バックエンド", "インフラ/クラウド", "AI/機械学習",
  "モバイル", "データ分析", "セキュリティ", "DevOps",
  "UI/UXデザイン", "ゲーム開発", "組み込み/IoT", "ブロックチェーン",
];

const EXPERIENCES: ExperienceYear[] = ["1年未満", "1〜3年", "3〜5年", "5〜10年", "10年以上"];
const HOURS: WeeklyHours[] = ["5時間未満", "5〜10時間", "10〜20時間", "20時間以上"];
const GOALS: MonthlyGoal[] = ["1〜5万円", "5〜10万円", "10〜30万円", "30万円以上"];
const EMPLOYMENTS: EmploymentType[] = ["会社員（正社員）", "フリーランス", "学生", "その他"];

interface Props {
  onSubmit: (input: DiagnosisInput) => void;
  loading: boolean;
}

export default function DiagnosisForm({ onSubmit, loading }: Props) {
  const [noSkills, setNoSkills] = useState(false);
  const [skills, setSkills] = useState<SkillTag[]>([]);
  const [experience, setExperience] = useState<ExperienceYear | "">("");
  const [weeklyHours, setWeeklyHours] = useState<WeeklyHours | "">("");
  const [monthlyGoal, setMonthlyGoal] = useState<MonthlyGoal | "">("");
  const [employment, setEmployment] = useState<EmploymentType | "">("");

  const toggleSkill = (skill: SkillTag) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleNoSkills = () => {
    setNoSkills((v) => {
      if (!v) setSkills([]);
      return !v;
    });
  };

  const skillsOk = noSkills || skills.length > 0;
  const isValid = skillsOk && experience && weeklyHours && monthlyGoal && employment;

  const handleSubmit = () => {
    if (!isValid) return;
    onSubmit({
      skills,
      noSkills,
      experience: experience as ExperienceYear,
      weeklyHours: weeklyHours as WeeklyHours,
      monthlyGoal: monthlyGoal as MonthlyGoal,
      employment: employment as EmploymentType,
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Skills */}
      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-3 uppercase tracking-wider">
          スキルセット <span className="text-gray-500 normal-case text-xs">(複数選択可)</span>
        </label>

        {/* No-skills toggle */}
        <button
          onClick={handleNoSkills}
          className={`mb-3 w-full py-2.5 rounded-lg text-sm font-semibold border transition-all duration-200 ${
            noSkills
              ? "bg-orange-500/20 border-orange-400 text-orange-300"
              : "bg-transparent border-dashed border-gray-600 text-gray-400 hover:border-orange-400 hover:text-orange-300"
          }`}
        >
          {noSkills ? "✓ スキルなし・これから学ぶ（選択済み）" : "スキルなし・これから学ぶ →"}
        </button>

        {/* Skill tags */}
        <div className={`flex flex-wrap gap-2 transition-opacity duration-200 ${noSkills ? "opacity-30 pointer-events-none" : ""}`}>
          {SKILLS.map((skill) => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              disabled={noSkills}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                skills.includes(skill)
                  ? "bg-cyan-500 border-cyan-500 text-black"
                  : "bg-transparent border-gray-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
        {skills.length > 0 && !noSkills && (
          <p className="mt-2 text-xs text-cyan-400">{skills.length}個選択中</p>
        )}
      </div>

      {/* Experience */}
      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-3 uppercase tracking-wider">
          IT・エンジニア経験年数
        </label>
        <div className="flex flex-wrap gap-2">
          {EXPERIENCES.map((exp) => (
            <button
              key={exp}
              onClick={() => setExperience(exp)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                experience === exp
                  ? "bg-green-500 border-green-500 text-black"
                  : "bg-transparent border-gray-600 text-gray-300 hover:border-green-500 hover:text-green-400"
              }`}
            >
              {exp}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Hours */}
      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-3 uppercase tracking-wider">
          副業に使える時間（週）
        </label>
        <div className="flex flex-wrap gap-2">
          {HOURS.map((hour) => (
            <button
              key={hour}
              onClick={() => setWeeklyHours(hour)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                weeklyHours === hour
                  ? "bg-purple-500 border-purple-500 text-white"
                  : "bg-transparent border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400"
              }`}
            >
              {hour}
            </button>
          ))}
        </div>
      </div>

      {/* Monthly Goal */}
      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-3 uppercase tracking-wider">
          月収目標
        </label>
        <div className="flex flex-wrap gap-2">
          {GOALS.map((goal) => (
            <button
              key={goal}
              onClick={() => setMonthlyGoal(goal)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                monthlyGoal === goal
                  ? "bg-yellow-500 border-yellow-500 text-black"
                  : "bg-transparent border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-400"
              }`}
            >
              {goal}
            </button>
          ))}
        </div>
      </div>

      {/* Employment */}
      <div>
        <label className="block text-sm font-semibold text-cyan-400 mb-3 uppercase tracking-wider">
          現在の状況
        </label>
        <div className="flex flex-wrap gap-2">
          {EMPLOYMENTS.map((emp) => (
            <button
              key={emp}
              onClick={() => setEmployment(emp)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                employment === emp
                  ? "bg-pink-500 border-pink-500 text-white"
                  : "bg-transparent border-gray-600 text-gray-300 hover:border-pink-500 hover:text-pink-400"
              }`}
            >
              {emp}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={!isValid || loading}
        className={`w-full py-4 rounded-xl text-lg font-bold transition-all duration-300 ${
          isValid && !loading
            ? "bg-gradient-to-r from-cyan-500 to-green-500 text-black hover:from-cyan-400 hover:to-green-400 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-cyan-500/25"
            : "bg-gray-700 text-gray-500 cursor-not-allowed"
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            AI が診断中...
          </span>
        ) : (
          "副業マネタイズを診断する →"
        )}
      </button>

      {!isValid && !loading && (
        <p className="text-center text-xs text-gray-500">すべての項目を選択してください</p>
      )}
    </div>
  );
}
