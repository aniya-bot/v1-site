export default function Page(){
  return (
    <main className="page">
      <section className="hero">
        <span className="badge">联系我们</span>
        <h1>让我们一起规划你的智能化路线</h1>
        <p>欢迎与 Nova 团队沟通你的需求，我们将提供适配的方案与落地支持。</p>
      </section>

      <section>
        <h2 className="section-title">我们可以提供</h2>
        <p className="section-desc">快速响应、深度对齐业务目标。</p>
        <div className="card-grid">
          <div className="card">
            <h3>产品咨询与试用申请</h3>
            <p>一起梳理目标与验证路径</p>
          </div>
          <div className="card">
            <h3>企业部署与集成支持</h3>
            <p>贴合现有系统的落地方案</p>
          </div>
          <div className="card">
            <h3>合作伙伴与渠道计划</h3>
            <p>共建生态与行业解决方案</p>
          </div>
        </div>
        <p className="section-desc" style={{marginTop:16}}>请通过邮件或企业微信与我们联系，我们会在 1 个工作日内回复。</p>
      </section>
    </main>
  )
}
