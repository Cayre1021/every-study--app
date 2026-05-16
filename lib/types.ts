export type ResearchType = "news" | "tool";

export type FetchStatus = "fetched" | "manual_input" | "fallback_summary";

export type Tone = "balanced" | "briefing" | "promotional";

export type ResearchInput = {
  type: ResearchType;
  sourceUrl?: string;
  sourceTitle?: string;
  sourceText?: string;
  brandName?: string;
  logoUrl?: string;
  tone?: Tone;
};

export type ResearchResult = {
  title: string;
  summary: string;
  keyPoints: string[];
  risks: string[];
  fetchStatus: FetchStatus;
};

export type PostDraft = {
  hook: string;
  body: string;
  cta?: string;
  tone: Tone;
};

export type PosterDraft = {
  templateId: string;
  headline: string;
  subheadline?: string;
  bullets: string[];
  logoUrl?: string;
  heroImagePrompt?: string;
};

export type ResearchDraftResponse = {
  researchResult: ResearchResult;
  postDraft: PostDraft;
  posterDraft: PosterDraft;
};

export type ModelProvider = {
  summarize(input: ResearchInput): Promise<ResearchDraftResponse>;
};

export type TemplatePreset = {
  id: string;
  name: string;
  type: ResearchType;
  summary: string;
  slots: string[];
};

export type TemplateGroup = {
  id: string;
  name: string;
  summary: string;
  presets: TemplatePreset[];
};

export type HistoryItem = {
  id: string;
  kind: ResearchType;
  title: string;
  status: string;
  updatedAt: string;
};

export type SettingsRecord = {
  defaultModel: string;
  fallbackModel: string;
  defaultTone: Tone;
  defaultTemplate: string;
};
