export default function Page(){
  return (
    <main className="page">
      <section className="hero">
        <span className="badge">行业解决方案</span>
        <h1>覆盖多场景的智能化落地模板</h1>
        <p>Nova 适配多种业务场景，帮助团队快速构建专属智能体与自动化流程。</p>
      </section>

      <section>
        <h2 className="section-title">典型场景</h2>
        <p className="section-desc">为不同业务团队提供可直接复用的工作流。</p>
        <div className="card-grid">
          <div className="card">
            <h3>客户支持</h3>
            <p>自动分流、智能答复与质量复盘</p>
          </div>
          <div className="card">
            <h3>销售增长</h3>
            <p>线索优先级、提案生成与跟进提醒</p>
          </div>
          <div className="card">
            <h3>研发提效</h3>
            <p>文档检索、代码助手与缺陷分析</p>
          </div>
          <div className="card">
            <h3>运营分析</h3>
            <p>日报周报、趋势洞察与策略建议</p>
          </div>
        </div>
      </section>
    </main>
  )
}
