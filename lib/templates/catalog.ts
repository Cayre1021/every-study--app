import type { TemplateGroup, TemplatePreset } from "@/lib/types";

export const NEWS_TEMPLATE_PRESETS: TemplatePreset[] = [
  {
    id: "news-brief-grid",
    name: "Brief Grid",
    type: "news",
    summary: "适合每日简报，强调标题、三到四个关键信息点和结论。",
    slots: ["主标题", "一句摘要", "3-4 个要点", "来源标签", "结尾 CTA"]
  },
  {
    id: "news-timeline-card",
    name: "Timeline Card",
    type: "news",
    summary: "适合事件追踪，把事件背景、变化和影响分成清晰段落。",
    slots: ["事件标题", "背景", "最新进展", "影响判断", "来源信息"]
  }
];

export const TOOL_TEMPLATE_PRESETS: TemplatePreset[] = [
  {
    id: "tool-feature-launch",
    name: "Feature Launch",
    type: "tool",
    summary: "适合推荐型海报，突出 Logo、核心功能和一条特色卖点。",
    slots: ["品牌 Logo", "产品标题", "一句定位", "功能要点", "使用场景"]
  },
  {
    id: "tool-comparison-sheet",
    name: "Comparison Sheet",
    type: "tool",
    summary: "适合对比介绍，突出差异化和上手门槛。",
    slots: ["品牌区", "核心价值", "特色功能", "适合人群", "上手建议"]
  },
  {
    id: "tool-workflow-poster",
    name: "Workflow Poster",
    type: "tool",
    summary: "适合演示具体流程，把输入、处理和输出拆成三段。",
    slots: ["产品标题", "输入", "处理", "输出", "结果亮点"]
  }
];

export const TEMPLATE_GROUPS: TemplateGroup[] = [
  {
    id: "news",
    name: "资讯模板组",
    summary: "服务每日 AI 资讯、观点摘要和事件速读。",
    presets: NEWS_TEMPLATE_PRESETS
  },
  {
    id: "tools",
    name: "应用推荐模板组",
    summary: "服务工具推荐、功能速览和工作流演示。",
    presets: TOOL_TEMPLATE_PRESETS
  }
];
