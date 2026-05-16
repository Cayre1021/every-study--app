import { loadHistoryItems } from "@/lib/data/repository";

export async function loadDashboardData() {
  const items = await loadHistoryItems();

  return {
    stats: [
      {
        label: "累计任务",
        value: String(items.length),
        note: "保存本地历史，后续可升级为 SQLite。"
      },
      {
        label: "资讯流程",
        value: String(items.filter((item) => item.kind === "news").length),
        note: "覆盖抓取、摘要、推文和卡片输出。"
      },
      {
        label: "推荐流程",
        value: String(items.filter((item) => item.kind === "tool").length),
        note: "覆盖功能研究、卖点提炼与海报槽位。"
      },
      {
        label: "模板数量",
        value: "5",
        note: "首版控制在 3-5 套精品模板。"
      }
    ],
    recentItems: items.slice(0, 4).map((item) => ({
      id: item.id,
      title: item.title,
      kindLabel: item.kind === "news" ? "AI 资讯" : "应用推荐",
      statusLabel: item.status,
      updatedAtLabel: item.updatedAt
    })),
    highlights: [
      "首版用本地存储快速跑通流程，后续再切换到 SQLite 或云数据库。",
      "X 链接抓取必须有失败降级策略，不能假设所有链接都可读。",
      "模板系统先聚焦内容槽位，不把视觉设计强耦合在工程里。"
    ]
  };
}
