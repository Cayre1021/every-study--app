import { NextRequest, NextResponse } from "next/server";
import { createResearchDraft } from "@/lib/research";
import type { ResearchInput } from "@/lib/types";

export async function POST(request: NextRequest) {
  const input = (await request.json()) as Partial<ResearchInput>;

  if (!input.type || (!input.sourceUrl && !input.sourceText)) {
    return NextResponse.json(
      { error: "缺少必要字段：type 与 sourceUrl/sourceText。" },
      { status: 400 }
    );
  }

  try {
    const draft = await createResearchDraft(input as ResearchInput);
    return NextResponse.json(draft);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "生成研究草稿时发生未知错误。";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
