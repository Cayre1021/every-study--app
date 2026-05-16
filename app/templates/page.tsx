import { TemplateGallery } from "@/components/template-gallery";
import { TEMPLATE_GROUPS } from "@/lib/templates/catalog";

export default function TemplatesPage() {
  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">模板库</p>
          <h1>HTML 模板预览</h1>
          <p>这里先定义内容槽位与结构，具体视觉风格由你在 Open-design 中继续深化。</p>
        </div>
      </section>

      <TemplateGallery groups={TEMPLATE_GROUPS} />
    </div>
  );
}
