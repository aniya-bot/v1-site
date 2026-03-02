import Link from 'next/link'

export default function Page(){
  return (
    <main className="page">
      <section className="hero">
        <span className="badge">AI 工作流平台</span>
        <h1>Nova，让团队更快落地智能应用</h1>
        <p>Nova 是面向企业与创新团队的智能生产力平台，集成检索、工具调用与自动化工作流，把想法快速变成可执行的业务成果。</p>
        <div className="hero-actions">
          <Link className='btn primary' href='/product'>了解产品</Link>
          <Link className='btn ghost' href='/contact'>预约演示</Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">为什么选择 Nova</h2>
        <p className="section-desc">从数据到流程的全链路能力，让智能体真正落地。</p>
        <div className="card-grid">
          <div className="card">
            <h3>统一入口</h3>
            <p>知识、数据与工具集中管理</p>
          </div>
          <div className="card">
            <h3>可控自动化</h3>
            <p>流程可视化、可审计、可回滚</p>
          </div>
          <div className="card">
            <h3>安全合规</h3>
            <p>权限、数据隔离与日志追踪</p>
          </div>
        </div>
      </section>
    </main>
  )
}
