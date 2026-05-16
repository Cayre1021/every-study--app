import { loadSettings } from "@/lib/data/repository";

export default async function SettingsPage() {
  const settings = await loadSettings();

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">设置</p>
          <h1>运行参数与 Provider 约定</h1>
          <p>首版先展示默认模型、API Key 说明、默认语气与模板偏好。</p>
        </div>
      </section>

      <section className="split-grid">
        <article className="panel">
          <h2>当前默认</h2>
          <dl className="settings-grid">
            <div>
              <dt>默认模型</dt>
              <dd>{settings.defaultModel}</dd>
            </div>
            <div>
              <dt>备用模型</dt>
              <dd>{settings.fallbackModel}</dd>
            </div>
            <div>
              <dt>默认语气</dt>
              <dd>{settings.defaultTone}</dd>
            </div>
            <div>
              <dt>默认模板</dt>
              <dd>{settings.defaultTemplate}</dd>
            </div>
          </dl>
        </article>

        <article className="panel">
          <h2>环境变量</h2>
          <ul className="plain-list">
            <li>`OPENAI_API_KEY` 或未来扩展的多模型 Key</li>
            <li>`DEFAULT_MODEL_PROVIDER` 用于指定默认 Provider</li>
            <li>`APP_BASE_URL` 用于生成导出链接与预览地址</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
