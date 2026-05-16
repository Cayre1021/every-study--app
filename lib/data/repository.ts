import { promises as fs } from "node:fs";
import path from "node:path";
import type { HistoryItem, SettingsRecord } from "@/lib/types";

type StorageShape = {
  history: HistoryItem[];
  settings: SettingsRecord;
};

const STORAGE_PATH = path.join(process.cwd(), "lib", "data", "storage.json");

const DEFAULT_STORAGE: StorageShape = {
  history: [
    {
      id: "seed-news-001",
      kind: "news",
      title: "示例：某条 AI 动态已转成资讯卡片草稿",
      status: "drafted",
      updatedAt: "2026-05-16 10:00"
    },
    {
      id: "seed-tool-001",
      kind: "tool",
      title: "示例：某个 AI 工具已生成推荐海报文案",
      status: "reviewing",
      updatedAt: "2026-05-15 18:30"
    }
  ],
  settings: {
    defaultModel: "mock",
    fallbackModel: "reserved-openai",
    defaultTone: "balanced",
    defaultTemplate: "news-brief-grid"
  }
};

export async function loadHistoryItems() {
  const storage = await ensureStorage();
  return storage.history;
}

export async function saveHistoryItem(item: HistoryItem) {
  const storage = await ensureStorage();
  const nextHistory = [item, ...storage.history.filter((entry) => entry.id !== item.id)].slice(
    0,
    50
  );

  await writeStorage({
    ...storage,
    history: nextHistory
  });
}

export async function loadSettings() {
  const storage = await ensureStorage();
  return storage.settings;
}

async function ensureStorage() {
  try {
    const raw = await fs.readFile(STORAGE_PATH, "utf8");
    return JSON.parse(raw) as StorageShape;
  } catch {
    await fs.mkdir(path.dirname(STORAGE_PATH), { recursive: true });
    await writeStorage(DEFAULT_STORAGE);
    return DEFAULT_STORAGE;
  }
}

async function writeStorage(storage: StorageShape) {
  await fs.writeFile(STORAGE_PATH, JSON.stringify(storage, null, 2), "utf8");
}
