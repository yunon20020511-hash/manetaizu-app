import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import type { DiagnosisInput } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const input: DiagnosisInput = await req.json();

    const { skills, noSkills, experience, weeklyHours, monthlyGoal, employment } = input;

    if ((!skills?.length && !noSkills) || !experience || !weeklyHours || !monthlyGoal || !employment) {
      return NextResponse.json({ error: "入力が不完全です" }, { status: 400 });
    }

    const skillsLabel = noSkills
      ? "スキルなし（IT未経験・これから学ぶ段階）"
      : skills.join(", ");

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `あなたは日本のエンジニア向け副業・マネタイズの専門コンサルタントです。
与えられたプロフィールに基づき、最も現実的・具体的な副業戦略を3つ提案します。

【絶対ルール】
- 必ず下記JSON形式のみで返答する（マークダウン・説明文禁止）
- firstStepsは「今日・今週・来月」の3段階で、プラットフォーム名・ツール名・具体的な数値・所要時間を必ず含める
- スキルなしの場合は「学習と収益を同時に進める」戦略を提案する
- 月収は現実的な数値にする（過大評価禁止）

【firstStepsの書き方ルール】
NG例（抽象的すぎる）: "ポートフォリオを作る" "技術記事を書く"
OK例（具体的）: "Zennにアカウント登録し、自分が詰まった技術的な問題とその解決策を1記事（1000字以上）書いて投稿する。タイトルに「エラー解決」「〇〇分かった」等の具体ワードを入れると検索流入が増える（所要時間: 2〜3時間）"
OK例（具体的）: "Lancers（lancers.co.jp）またはクラウドワークス（crowdworks.jp）に登録し、予算1〜3万円のLP制作案件に5件応募する。プロフィールには使用技術・GitHubリンク・過去の制作物を必ず記載（所要時間: 1時間）"

{
  "strategies": [
    {
      "rank": 1,
      "name": "戦略名（15字以内）",
      "description": "この戦略の核心を1文で（100字以内）。なぜこのプロフィールに合うかを含める",
      "monthlyIncome": "x〜y万円（現実的な数値）",
      "difficulty": 難易度1〜5の整数,
      "timeToFirst": "最初の収益が発生するまでの期間（例: 2〜4週間）",
      "firstSteps": [
        "【今日やること】具体的なプラットフォーム名・ツール名・数値・所要時間を含む行動（30〜60分で完了できる内容）",
        "【今週やること】この週中に完了すべき具体的なアクション（数値目標あり）",
        "【来月までにやること】最初の収益に直結する具体的なマイルストーン"
      ],
      "matchScore": 適合度1〜100の整数
    }
  ],
  "xThemes": ["具体的な発信テーマ1（ハッシュタグに使える形）", "テーマ2", "テーマ3"],
  "overallAdvice": "このプロフィールの人が陥りやすい罠と、成功するための最重要ポイント（150字以内）",
  "strengths": ["この人の具体的な強み1", "強み2", "強み3"]
}`,
        },
        {
          role: "user",
          content: `以下のプロフィールを分析して副業マネタイズ戦略を提案してください。

スキル: ${skillsLabel}
エンジニア経験: ${experience}
週に使える時間: ${weeklyHours}
月収目標: ${monthlyGoal}
現在の状況: ${employment}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.65,
      max_tokens: 2000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: "AI応答が空です" }, { status: 500 });
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error) {
    console.error("diagnose API error:", error);
    return NextResponse.json({ error: "診断中にエラーが発生しました" }, { status: 500 });
  }
}
