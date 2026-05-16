import { ResearchComposer } from "@/components/research-composer";
import { TOOL_TEMPLATE_PRESETS } from "@/lib/templates/catalog";

export default function ToolsPage() {
  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">工作流二</p>
          <h1>应用推荐</h1>
          <p>
            输入产品网址，生成功能提要、特色卖点、推荐推文和 HTML 海报文案结构。
          </p>
        </div>
      </section>

      <ResearchComposer kind="tool" presets={TOOL_TEMPLATE_PRESETS} />
    </div>
  );
}
