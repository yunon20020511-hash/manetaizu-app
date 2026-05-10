"use client";

import { useRef } from "react";
import type { DiagnosisInput, DiagnosisResult } from "@/lib/types";

interface Props {
  input: DiagnosisInput;
  result: DiagnosisResult;
}

export default function ShareCard({ input, result }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const top = result.strategies[0];

  const copyShareText = () => {
    const text = `🔥 エンジニア副業マネタイズ診断 結果

スキル: ${input.skills.slice(0, 3).join(" / ")}
経験: ${input.experience}
目標: ${input.monthlyGoal}

🏆 最適な副業 #1
「${top.name}」
月収目安: ${top.monthlyIncome}
適合度: ${top.matchScore}%

Xで発信すべきテーマ: ${result.xThemes[0]}

あなたも診断してみる → https://manetaizu.vercel.app
#エンジニア副業 #マネタイズ診断`;

    navigator.clipboard.writeText(text).then(() => {
      alert("クリップボードにコピーしました！Xに貼り付けてシェアしてください 🎉");
    });
  };

  const difficultyStars = (n: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < n ? "text-yellow-400" : "text-gray-600"}>★</span>
    ));

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Card Preview */}
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6"
      >
        {/* BG decoration */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        {/* Header */}
        <div className="relative flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-cyan-400 font-semibold tracking-wider uppercase">マネタイズ診断</p>
            <p className="text-xl font-black text-white mt-0.5">副業適性レポート</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
              {top.matchScore}%
            </div>
            <p className="text-xs text-gray-400">適合スコア</p>
          </div>
        </div>

        {/* Skills */}
        <div className="relative flex flex-wrap gap-1.5 mb-4">
          {input.skills.slice(0, 5).map((s) => (
            <span key={s} className="text-xs bg-gray-700/80 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/20">
              {s}
            </span>
          ))}
          <span className="text-xs bg-gray-700/80 text-gray-400 px-2 py-0.5 rounded-full border border-gray-600">
            経験 {input.experience}
          </span>
        </div>

        {/* Top Strategy */}
        <div className="relative bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-cyan-500/20 rounded-xl p-4 mb-4">
          <div className="flex items-start justify-between mb-1">
            <p className="text-xs text-cyan-400 font-semibold">🏆 最適な副業戦略 #1</p>
            <div className="flex text-sm">{difficultyStars(top.difficulty)}</div>
          </div>
          <p className="text-lg font-bold text-white mb-1">{top.name}</p>
          <p className="text-sm text-gray-300">{top.description}</p>
          <div className="flex items-center gap-4 mt-2">
            <span className="text-green-400 font-bold text-sm">💰 {top.monthlyIncome}</span>
            <span className="text-gray-400 text-xs">⏱ {top.timeToFirst}</span>
          </div>
        </div>

        {/* X Themes */}
        <div className="relative">
          <p className="text-xs text-gray-400 mb-1.5">📣 今すぐ発信すべきXテーマ</p>
          <div className="flex flex-wrap gap-1.5">
            {result.xThemes.map((theme) => (
              <span key={theme} className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/20">
                #{theme}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative mt-4 pt-3 border-t border-gray-700/50 flex items-center justify-between">
          <p className="text-xs text-gray-500">目標: {input.monthlyGoal} / 週 {input.weeklyHours}</p>
          <p className="text-xs text-gray-600">manetaizu.vercel.app</p>
        </div>
      </div>

      {/* Share Button */}
      <button
        onClick={copyShareText}
        className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-gray-800 to-gray-700 border border-gray-600 text-white hover:border-cyan-500 hover:text-cyan-400 transition-all duration-200 flex items-center justify-center gap-2"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zM17.083 20.001h1.833L7.084 4.126H5.117L17.083 20.001z" />
        </svg>
        診断結果をXでシェアする（テキストをコピー）
      </button>
    </div>
  );
}
