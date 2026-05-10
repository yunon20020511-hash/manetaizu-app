"use client";

import { useState } from "react";
import type { DiagnosisInput, DiagnosisResult as Result } from "@/lib/types";
import ShareCard from "./ShareCard";

interface Props {
  input: DiagnosisInput;
  result: Result;
  onReset: () => void;
}

const STEP_LABELS = ["今日やること", "今週やること", "来月までにやること"];
const STEP_COLORS = ["text-green-400", "text-cyan-400", "text-purple-400"];
const STEP_BG = ["bg-green-500/10 border-green-500/20", "bg-cyan-500/10 border-cyan-500/20", "bg-purple-500/10 border-purple-500/20"];

const difficultyBar = (n: number) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className={`h-1.5 w-4 rounded-full ${i < n ? "bg-yellow-400" : "bg-gray-700"}`}
      />
    ))}
  </div>
);

export default function DiagnosisResult({ input, result, onReset }: Props) {
  const [expandedRank, setExpandedRank] = useState<number | null>(null);
  const top = result.strategies[0];
  const others = result.strategies.slice(1);

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ① 診断完了バナー */}
      <div className="text-center pt-2 pb-4 border-b border-gray-700/50">
        <p className="text-xs text-green-400 font-semibold tracking-widest uppercase mb-2">✓ 診断完了</p>
        <p className="text-gray-400 text-sm mb-1">あなたに最も合う副業は</p>
        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400 leading-tight">
          {top.name}
        </h2>
        <p className="text-gray-500 text-xs mt-2">
          {input.noSkills ? "スキルなしでも始められる戦略です" : `${input.skills.slice(0, 2).join(" / ")} を活かした戦略`}
        </p>
      </div>

      {/* ② 読み方ガイド */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span className="bg-gray-800 border border-gray-700 rounded-full px-2 py-0.5">① 最適戦略</span>
        <span className="text-gray-700">→</span>
        <span className="bg-gray-800 border border-gray-700 rounded-full px-2 py-0.5">② 今日やること</span>
        <span className="text-gray-700">→</span>
        <span className="bg-gray-800 border border-gray-700 rounded-full px-2 py-0.5">③ 他の戦略</span>
      </div>

      {/* ③ #1 最適戦略カード (大) */}
      <div className="bg-gradient-to-br from-yellow-500/10 to-amber-500/5 border border-yellow-500/30 rounded-2xl overflow-hidden">
        {/* カードヘッダー */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-yellow-500/10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-yellow-500 text-black px-2 py-0.5 rounded-full">🏆 最適戦略 #1</span>
            <span className="text-white font-bold text-lg">{top.name}</span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
              {top.matchScore}%
            </span>
            <p className="text-xs text-gray-500">適合度</p>
          </div>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* 概要 */}
          <p className="text-gray-300 text-sm leading-relaxed">{top.description}</p>

          {/* KPI 3列 */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-black/30 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">月収目安</p>
              <p className="text-base font-black text-green-400">{top.monthlyIncome}</p>
            </div>
            <div className="bg-black/30 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">初収益まで</p>
              <p className="text-base font-black text-cyan-400">{top.timeToFirst}</p>
            </div>
            <div className="bg-black/30 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">難易度</p>
              <div className="flex justify-center mt-1">{difficultyBar(top.difficulty)}</div>
            </div>
          </div>

          {/* アクションステップ - これが一番重要 */}
          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              ▼ アクションプラン（上から順にやる）
            </p>
            <div className="space-y-2">
              {top.firstSteps.map((step, i) => (
                <div key={i} className={`rounded-xl border p-3 ${STEP_BG[i] ?? STEP_BG[2]}`}>
                  <p className={`text-xs font-bold mb-1 ${STEP_COLORS[i] ?? STEP_COLORS[2]}`}>
                    STEP {i + 1}｜{STEP_LABELS[i] ?? `ステップ${i + 1}`}
                  </p>
                  <p className="text-sm text-gray-200 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ④ あなたの強み */}
      <div className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-4">
        <p className="text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-3">あなたが持っている強み</p>
        <div className="flex flex-wrap gap-2">
          {result.strengths.map((s) => (
            <span key={s} className="text-sm bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-3 py-1 rounded-full">
              ✓ {s}
            </span>
          ))}
        </div>
      </div>

      {/* ⑤ #2 #3 戦略（折りたたみ） */}
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-3">他の候補戦略</p>
        <div className="space-y-2">
          {others.map((strategy, i) => {
            const rank = i + 2;
            const isOpen = expandedRank === rank;
            return (
              <div key={rank} className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
                {/* 折りたたみヘッダー */}
                <button
                  onClick={() => setExpandedRank(isOpen ? null : rank)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-700/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-bold">#{rank}</span>
                    <span className="text-white font-semibold text-sm">{strategy.name}</span>
                    <span className="text-xs bg-gray-700 text-gray-400 px-2 py-0.5 rounded-full">
                      {strategy.monthlyIncome}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-bold text-gray-400">{strategy.matchScore}%</span>
                    <svg
                      className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* 展開内容 */}
                {isOpen && (
                  <div className="px-4 pb-4 space-y-3 animate-fade-in border-t border-gray-700/50">
                    <p className="text-sm text-gray-300 mt-3 leading-relaxed">{strategy.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-black/20 rounded-lg p-2 text-center">
                        <p className="text-xs text-gray-500">初収益まで</p>
                        <p className="text-sm font-bold text-cyan-400">{strategy.timeToFirst}</p>
                      </div>
                      <div className="bg-black/20 rounded-lg p-2 text-center">
                        <p className="text-xs text-gray-500">難易度</p>
                        <div className="flex justify-center mt-1">{difficultyBar(strategy.difficulty)}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {strategy.firstSteps.map((step, j) => (
                        <div key={j} className={`rounded-lg border p-2.5 ${STEP_BG[j] ?? STEP_BG[2]}`}>
                          <p className={`text-xs font-bold mb-0.5 ${STEP_COLORS[j] ?? STEP_COLORS[2]}`}>
                            STEP {j + 1}｜{STEP_LABELS[j] ?? `ステップ${j + 1}`}
                          </p>
                          <p className="text-xs text-gray-300 leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ⑥ AIアドバイス */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-4">
        <p className="text-xs text-purple-400 font-semibold uppercase tracking-wider mb-2">AI からの総合アドバイス</p>
        <p className="text-gray-200 text-sm leading-relaxed">{result.overallAdvice}</p>
      </div>

      {/* ⑦ Xテーマ */}
      <div className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-4">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-3">
          📣 今すぐXで発信すべきテーマ
        </p>
        <div className="flex flex-wrap gap-2">
          {result.xThemes.map((theme) => (
            <span key={theme} className="bg-purple-500/20 text-purple-300 border border-purple-500/20 px-3 py-1.5 rounded-full text-sm">
              #{theme}
            </span>
          ))}
        </div>
      </div>

      {/* ⑧ シェアカード */}
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-3">
          🔗 Xでシェアして仲間を見つける
        </p>
        <ShareCard input={input} result={result} />
      </div>

      {/* リセット */}
      <button
        onClick={onReset}
        className="w-full py-3 rounded-xl text-sm text-gray-400 border border-gray-700 hover:border-gray-500 hover:text-gray-200 transition-all duration-200"
      >
        もう一度診断する
      </button>
    </div>
  );
}
