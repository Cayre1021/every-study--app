import type { TemplateGroup } from "@/lib/types";

export function TemplateGallery({ groups }: { groups: TemplateGroup[] }) {
  return (
    <div className="page-stack">
      {groups.map((group) => (
        <section key={group.id} className="page-stack">
          <div className="section-heading">
            <div>
              <h2>{group.name}</h2>
              <p>{group.summary}</p>
            </div>
          </div>

          <div className="gallery-grid">
            {group.presets.map((preset) => (
              <article key={preset.id} className="template-card">
                <p className="eyebrow">{preset.type === "news" ? "资讯模板" : "推荐模板"}</p>
                <h3>{preset.name}</h3>
                <p>{preset.summary}</p>
                <ul className="plain-list">
                  {preset.slots.map((slot) => (
                    <li key={slot}>{slot}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
