import { getModelProvider } from "@/lib/providers";
import type { ResearchInput } from "@/lib/types";

export async function createResearchDraft(input: ResearchInput) {
  const hydratedInput = await enrichInput(input);
  const provider = getModelProvider();
  return provider.summarize(hydratedInput);
}

async function enrichInput(input: ResearchInput): Promise<ResearchInput> {
  if (input.sourceText?.trim()) {
    return input;
  }

  if (!input.sourceUrl) {
    return input;
  }

  try {
    const response = await fetch(input.sourceUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; AIContentWorkbench/0.1)"
      },
      cache: "no-store"
    });

    const html = await response.text();
    const title = extractTitle(html) ?? input.sourceTitle;
    const text = extractText(html);

    return {
      ...input,
      sourceTitle: title,
      sourceText: text || input.sourceText
    };
  } catch {
    return input;
  }
}

function extractTitle(html: string) {
  const match = html.match(/<title[^>]*>(.*?)<\/title>/i);
  return match?.[1]?.trim();
}

function extractText(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 2400);
}
