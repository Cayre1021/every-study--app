"use client";

import { useDeferredValue, useState, useTransition } from "react";
import type {
  PosterDraft,
  ResearchDraftResponse,
  ResearchType,
  TemplatePreset
} from "@/lib/types";

type ComposerProps = {
  kind: ResearchType;
  presets: TemplatePreset[];
};

const DEFAULT_FORM = {
  sourceUrl: "",
  sourceTitle: "",
  sourceText: "",
  brandName: "",
  logoUrl: "",
  tone: "balanced"
};

export function ResearchComposer({ kind, presets }: ComposerProps) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [result, setResult] = useState<ResearchDraftResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const deferredResult = useDeferredValue(result);

  function updateField(name: keyof typeof DEFAULT_FORM, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit() {
    setError(null);

    startTransition(async () => {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: kind,
          sourceUrl: form.sourceUrl || undefined,
          sourceTitle: form.sourceTitle || undefined,
          sourceText: form.sourceText || undefined,
          brandName: form.brandName || undefined,
          logoUrl: form.logoUrl || undefined,
          tone: form.tone
        })
      });

      const payload = (await response.json()) as
        | ResearchDraftResponse
        | { error: string };

      if (!response.ok || "error" in payload) {
        setResult(null);
        setError("error" in payload ? payload.error : "生成研究草稿失败。");
        return;
      }

      setResult(payload);
    });
  }

  const preview = deferredResult?.posterDraft ?? null;

  return (
    <div className="composer-grid">
      <section className="composer-card">
        <div className="composer-intro">
          <div>
            <h2>{kind === "news" ? "输入资讯来源" : "输入产品来源"}</h2>
            <p>
              支持输入公开链接；如果抓取失败，可以补充标题和正文，走人工补录降级流。
            </p>
          </div>
        </div>

        <div className="composer-form">
          <div className="field">
            <label htmlFor={`${kind}-url`}>链接</label>
            <input
              id={`${kind}-url`}
              value={form.sourceUrl}
              onChange={(event) => updateField("sourceUrl", event.target.value)}
              placeholder="https://x.com/... 或其他网页链接"
            />
          </div>

          <div className="field">
            <label htmlFor={`${kind}-title`}>手动标题补充</label>
            <input
              id={`${kind}-title`}
              value={form.sourceTitle}
              onChange={(event) => updateField("sourceTitle", event.target.value)}
              placeholder="抓取失败时可手动补充标题"
            />
          </div>

          <div className="field">
            <label htmlFor={`${kind}-text`}>正文补充</label>
            <textarea
              id={`${kind}-text`}
              value={form.sourceText}
              onChange={(event) => updateField("sourceText", event.target.value)}
              placeholder="可以直接粘贴帖子正文、网页摘要或产品说明"
            />
            <span className="hint">如果链接无法读取，这里会成为主输入源。</span>
          </div>

          {kind === "tool" ? (
            <>
              <div className="field">
                <label htmlFor="brandName">应用或品牌名</label>
                <input
                  id="brandName"
                  value={form.brandName}
                  onChange={(event) => updateField("brandName", event.target.value)}
                  placeholder="例如 Perplexity / Cursor / Midjourney"
                />
              </div>
              <div className="field">
                <label htmlFor="logoUrl">Logo URL</label>
                <input
                  id="logoUrl"
                  value={form.logoUrl}
                  onChange={(event) => updateField("logoUrl", event.target.value)}
                  placeholder="后续可替换为上传文件能力"
                />
              </div>
            </>
          ) : null}

          <div className="field">
            <label htmlFor={`${kind}-tone`}>语气</label>
            <select
              id={`${kind}-tone`}
              value={form.tone}
              onChange={(event) => updateField("tone", event.target.value)}
            >
              <option value="balanced">平衡型</option>
              <option value="briefing">简报型</option>
              <option value="promotional">推荐型</option>
            </select>
          </div>

          <div className="inline-actions">
            <button type="button" className="button primary" onClick={handleSubmit}>
              {isPending ? "生成中..." : "生成研究草稿"}
            </button>
          </div>

          {error ? <div className="muted-box">{error}</div> : null}
        </div>
      </section>

      <section className="composer-card">
        <h2>草稿预览</h2>
        {deferredResult ? (
          <div className="result-block">
            <div>
              <h3>{deferredResult.researchResult.title}</h3>
              <p>{deferredResult.researchResult.summary}</p>
            </div>

            <div className="result-meta">
              <span className="pill">{deferredResult.researchResult.fetchStatus}</span>
              <span className="pill">{deferredResult.postDraft.tone}</span>
            </div>

            <div className="preview-card">
              <h3>要点</h3>
              <ul>
                {deferredResult.researchResult.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="preview-card">
              <h3>推文初稿</h3>
              <p>{deferredResult.postDraft.hook}</p>
              <p>{deferredResult.postDraft.body}</p>
              {deferredResult.postDraft.cta ? <p>{deferredResult.postDraft.cta}</p> : null}
            </div>

            {preview ? <PosterPreview preview={preview} /> : null}

            <div className="preview-card">
              <h3>推荐模板</h3>
              <ul>
                {presets.map((preset) => (
                  <li key={preset.id}>
                    <strong>{preset.name}</strong> · {preset.summary}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="muted-box">
            这里会显示研究结果、推文草稿和 HTML 海报内容槽位预览。
          </div>
        )}
      </section>
    </div>
  );
}

function PosterPreview({ preview }: { preview: PosterDraft }) {
  return (
    <div className="preview-card">
      <h3>HTML 海报槽位</h3>
      <p>
        <strong>{preview.headline}</strong>
      </p>
      {preview.subheadline ? <p>{preview.subheadline}</p> : null}
      <ul>
        {preview.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <div className="result-meta">
        <span className="pill">template: {preview.templateId}</span>
        {preview.logoUrl ? <span className="pill">logo ready</span> : null}
        {preview.heroImagePrompt ? <span className="pill">image prompt reserved</span> : null}
      </div>
    </div>
  );
}
