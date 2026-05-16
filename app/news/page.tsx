import { ResearchComposer } from "@/components/research-composer";
import { NEWS_TEMPLATE_PRESETS } from "@/lib/templates/catalog";

export default function NewsPage() {
  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">工作流一</p>
          <h1>每日 AI 资讯</h1>
          <p>
            输入 X 或其他网页链接，生成摘要、要点、推文初稿和 HTML 资讯卡片。
          </p>
        </div>
      </section>

      <ResearchComposer kind="news" presets={NEWS_TEMPLATE_PRESETS} />
    </div>
  );
}
