import { loadHistoryItems } from "@/lib/data/repository";

export default async function HistoryPage() {
  const items = await loadHistoryItems();

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">历史记录</p>
          <h1>内容任务时间线</h1>
          <p>保存本地任务记录，便于复盘模板、文案和抓取稳定性。</p>
        </div>
      </section>

      <section className="panel">
        <div className="timeline">
          {items.map((item) => (
            <article key={item.id} className="timeline-item">
              <div>
                <h2>{item.title}</h2>
                <p>
                  {item.kind === "news" ? "AI 资讯" : "应用推荐"} · {item.status}
                </p>
              </div>
              <p>{item.updatedAt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
