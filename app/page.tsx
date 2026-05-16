import Link from "next/link";
import { loadDashboardData } from "@/lib/dashboard";

export default async function HomePage() {
  const dashboard = await loadDashboardData();

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">AI 内容生产台 V1</p>
          <h1>把每日 AI 资讯和应用推荐变成可编辑、可导出的生产流程。</h1>
          <p className="lede">
            当前版本优先完成链接研究、推文初稿、HTML 海报模板和 Open-design
            交接文档，让你在正式视觉设计前先跑通内容闭环。
          </p>
        </div>
        <div className="hero-actions">
          <Link href="/news" className="button primary">
            新建资讯任务
          </Link>
          <Link href="/tools" className="button secondary">
            新建应用推荐
          </Link>
        </div>
      </section>

      <section className="stats-grid">
        {dashboard.stats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
            <p>{stat.note}</p>
          </article>
        ))}
      </section>

      <section className="split-grid">
        <article className="panel">
          <div className="section-heading">
            <h2>最近任务</h2>
            <Link href="/history">查看全部</Link>
          </div>
          <div className="list-stack">
            {dashboard.recentItems.map((item) => (
              <div key={item.id} className="list-row">
                <div>
                  <strong>{item.title}</strong>
                  <p>
                    {item.kindLabel} · {item.statusLabel}
                  </p>
                </div>
                <span>{item.updatedAtLabel}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="section-heading">
            <h2>当前建议</h2>
          </div>
          <ul className="plain-list">
            {dashboard.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
