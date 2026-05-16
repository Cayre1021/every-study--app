"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/news", label: "AI 资讯" },
  { href: "/tools", label: "应用推荐" },
  { href: "/templates", label: "模板库" },
  { href: "/history", label: "历史记录" },
  { href: "/settings", label: "设置" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <strong>AI 内容生产台</strong>
          <span>Open-design Ready Workspace</span>
        </div>

        <nav className="nav-stack">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <section className="sidebar-note">
          <strong>当前阶段</strong>
          <p>
            先把信息结构、工作流、模板槽位和服务端能力跑通，再由你在
            Open-design 中完成视觉设计与高保真原型。
          </p>
        </section>
      </aside>

      <main className="main-shell">{children}</main>
    </div>
  );
}
