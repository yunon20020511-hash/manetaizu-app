"use client";

import { useState } from "react";
import DiagnosisForm from "@/components/DiagnosisForm";
import DiagnosisResult from "@/components/DiagnosisResult";
import type { DiagnosisInput, DiagnosisResult as Result } from "@/lib/types";

type Step = "form" | "loading" | "result";

export default function Home() {
  const [step, setStep] = useState<Step>("form");
  const [input, setInput] = useState<DiagnosisInput | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (data: DiagnosisInput) => {
    setInput(data);
    setStep("loading");
    setError("");

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "診断に失敗しました");
      }

      const json: Result = await res.json();
      setResult(json);
      setStep("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
      setStep("form");
    }
  };

  const handleReset = () => {
    setStep("form");
    setInput(null);
    setResult(null);
    setError("");
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs text-cyan-400 font-semibold tracking-wider">AI 副業診断 — 無料</span>
          </div>
          <h1 className="text-4xl font-black text-white leading-tight mb-3">
            エンジニア
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
              マネタイズ診断
            </span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed">
            スキルと経験を入力するだけで、
            <br />
            AIが最も収益化できる副業戦略を診断します
          </p>
        </div>

        {/* Stats bar */}
        {step === "form" && (
          <div className="grid grid-cols-3 gap-3 mb-8 animate-fade-in">
            {[
              { label: "診断項目", value: "5つ" },
              { label: "提案戦略", value: "TOP3" },
              { label: "費用", value: "無料" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-800/50 border border-gray-700 rounded-xl p-3 text-center">
                <p className="text-lg font-black text-white">{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm">
            ⚠ {error}
          </div>
        )}

        {/* Loading state */}
        {step === "loading" && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="relative w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20" />
              <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" />
              <div className="absolute inset-3 rounded-full border-2 border-green-500/20" />
              <div className="absolute inset-3 rounded-full border-b-2 border-green-400 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1s" }} />
            </div>
            <p className="text-white font-bold text-lg mb-1">AI が分析中...</p>
            <p className="text-gray-500 text-sm">あなたのスキルに最適な戦略を計算しています</p>
          </div>
        )}

        {/* Main content card */}
        {step !== "loading" && (
          <div className="bg-gray-900/80 backdrop-blur border border-gray-700/50 rounded-2xl p-6 shadow-2xl">
            {step === "form" && (
              <DiagnosisForm onSubmit={handleSubmit} loading={false} />
            )}
            {step === "result" && input && result && (
              <DiagnosisResult input={input} result={result} onReset={handleReset} />
            )}
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-8">
          Powered by Groq AI • 無料で何度でも診断できます
        </p>
      </div>
    </main>
  );
}
