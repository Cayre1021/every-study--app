import { NextRequest, NextResponse } from "next/server";
import { saveHistoryItem } from "@/lib/data/repository";
import type { HistoryItem } from "@/lib/types";

export async function POST(request: NextRequest) {
  const item = (await request.json()) as HistoryItem;

  if (!item.id || !item.title) {
    return NextResponse.json({ error: "保存失败，缺少 id 或 title。" }, { status: 400 });
  }

  await saveHistoryItem(item);

  return NextResponse.json({ ok: true });
}
