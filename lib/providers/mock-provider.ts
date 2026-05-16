import type { ModelProvider, PosterDraft, PostDraft, ResearchInput, ResearchResult } from "@/lib/types";

export class MockProvider implements ModelProvider {
  async summarize(input: ResearchInput) {
    const sourceText = input.sourceText?.trim();
    const sourceTitle = input.sourceTitle?.trim();
    const sourceUrl = input.sourceUrl?.trim();
    const tone = input.tone ?? "balanced";

    const fallbackText =
      sourceText ??
      sourceTitle ??
      sourceUrl ??
      (input.type === "news"
        ? "未提供具体内容，建议用户补充帖子正文或网页摘要。"
        : "未提供具体产品描述，建议用户补充官网介绍或功能文案。");

    const title =
      sourceTitle ||
      inferTitleFromText(fallbackText, input.type, input.brandName);

    const points = buildKeyPoints(fallbackText, input.type, input.brandName);

    const researchResult: ResearchResult = {
      title,
      summary: buildSummary(title, points, input.type),
      keyPoints: points,
      risks: buildRisks(sourceUrl, sourceText),
      fetchStatus: sourceText ? "manual_input" : sourceUrl ? "fallback_summary" : "manual_input"
    };

    const postDraft: PostDraft = {
      hook: buildHook(title, input.type),
      body: buildBody(points, tone),
      cta: input.type === "tool" ? "如果你想看这类工具的实际工作流，我可以继续展开模板和使用场景。" : "如果你需要更完整版本，可以继续扩成长帖或轮播卡片。",
      tone
    };

    const posterDraft: PosterDraft = {
      templateId: input.type === "news" ? "news-brief-grid" : "tool-feature-launch",
      headline: title,
      subheadline: input.type === "news" ? "一眼读懂今天最值得关注的 AI 资讯" : `快速理解 ${input.brandName || "这个工具"} 的核心能力`,
      bullets: points.slice(0, 4),
      logoUrl: input.logoUrl,
      heroImagePrompt:
        input.type === "tool"
          ? `Editorial product poster for ${input.brandName || title}, clean background, strong information hierarchy`
          : undefined
    };

    return { researchResult, postDraft, posterDraft };
  }
}

function inferTitleFromText(text: string, type: ResearchInput["type"], brandName?: string) {
  const trimmed = text.replace(/\s+/g, " ").trim();
  if (brandName) {
    return `${brandName} ${type === "tool" ? "功能速览" : "资讯摘要"}`;
  }

  return trimmed.slice(0, 36) || (type === "news" ? "AI 资讯摘要" : "AI 应用推荐");
}

function buildKeyPoints(text: string, type: ResearchInput["type"], brandName?: string) {
  const normalized = text.replace(/\s+/g, " ").trim();
  const chunks = normalized
    .split(/[\.\!\?。！？；;\n]+/)
    .map((segment) => segment.trim())
    .filter(Boolean)
    .slice(0, 4);

  if (chunks.length > 0) {
    return chunks.map((chunk) =>
      chunk.length > 54 ? `${chunk.slice(0, 54)}...` : chunk
    );
  }

  if (type === "tool") {
    return [
      `${brandName || "该工具"} 可以帮助用户更快完成高频 AI 任务。`,
      "它具备明确的核心场景，适合在内容工作流中快速上手。",
      "特色能力值得单独拆成海报卖点与推荐推文。",
      "建议补充真实截图、Logo 与使用案例提升转化。"
    ];
  }

  return [
    "这条资讯值得被快速摘要成可转发的短内容。",
    "重点是提炼事件、影响和可执行判断。",
    "生成后建议人工复核事实准确性与表述边界。",
    "适合延展成简报、卡片海报和长帖。"
  ];
}

function buildSummary(title: string, points: string[], type: ResearchInput["type"]) {
  if (type === "tool") {
    return `${title} 的首版摘要已经就绪，当前聚焦功能轮廓、特色卖点和推荐表达，适合作为推荐推文与海报文案起点。`;
  }

  return `${title} 已整理为简明摘要，适合快速阅读、继续编辑并导出成资讯卡片。`;
}

function buildHook(title: string, type: ResearchInput["type"]) {
  return type === "tool"
    ? `今天推荐一个值得试试的 AI 工具：${title}`
    : `今天值得关注的一条 AI 资讯：${title}`;
}

function buildBody(points: string[], tone: NonNullable<ResearchInput["tone"]>) {
  const joined = points.map((point, index) => `${index + 1}. ${point}`).join(" ");

  if (tone === "briefing") {
    return `快速看完重点：${joined}`;
  }

  if (tone === "promotional") {
    return `这次最值得看的不只是表面信息，更重要的是它背后的实际价值：${joined}`;
  }

  return `先把核心信息读懂：${joined}`;
}

function buildRisks(sourceUrl?: string, sourceText?: string) {
  const risks = ["生成结果仅为草稿，发布前需人工复核事实与措辞。"];

  if (sourceUrl?.includes("x.com") || sourceUrl?.includes("twitter.com")) {
    risks.push("X 链接可能受登录态、地区限制或反爬策略影响。");
  }

  if (!sourceText) {
    risks.push("当前没有完整正文，摘要质量依赖抓取成功率与页面结构。");
  }

  return risks;
}
