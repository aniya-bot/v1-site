export default function Page(){
  return (
    <main className="page">
      <section className="hero">
        <span className="badge">价格方案</span>
        <h1>从验证到规模化部署的灵活选择</h1>
        <p>从验证到规模化部署，Nova 提供灵活的套餐与计费方式。</p>
      </section>

      <section>
        <h2 className="section-title">套餐推荐</h2>
        <p className="section-desc">不同阶段的团队都能找到合适的起点。</p>
        <div className="card-grid">
          <div className="card">
            <h3>探索版</h3>
            <p>适合小团队快速验证，按量计费</p>
          </div>
          <div className="card">
            <h3>专业版</h3>
            <p>稳定 SLA 与高级权限管理</p>
          </div>
          <div className="card">
            <h3>企业版</h3>
            <p>私有化部署与定制化支持</p>
          </div>
        </div>
        <p className="section-desc" style={{marginTop:16}}>需要详细报价或试用？请前往联系页与我们沟通。</p>
      </section>
    </main>
  )
}
