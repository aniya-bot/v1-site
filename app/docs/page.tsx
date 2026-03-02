export default function Page(){
  return (
    <main className="page">
      <section className="hero">
        <span className="badge">文档中心</span>
        <h1>从接入到上线的一站式指南</h1>
        <p>从接入到上线，Nova 提供清晰的使用指南与最佳实践。</p>
      </section>

      <section>
        <h2 className="section-title">快速起步</h2>
        <p className="section-desc">按步骤完成配置，即可开始试用。</p>
        <div className="card-grid">
          <div className="card">
            <h3>快速开始</h3>
            <p>连接数据源，创建你的第一个工作流</p>
          </div>
          <div className="card">
            <h3>API 与 SDK</h3>
            <p>按需扩展，支持自定义工具调用</p>
          </div>
          <div className="card">
            <h3>安全与合规</h3>
            <p>权限、审计、数据隔离说明</p>
          </div>
        </div>
      </section>
    </main>
  )
}
