export default function Page(){
  return (
    <main className="page">
      <section className="hero">
        <span className="badge">产品概览</span>
        <h1>把大模型能力变成可衡量的业务成果</h1>
        <p>Nova 将大模型能力以“可落地”的方式交付：数据可接入、流程可配置、结果可衡量。</p>
      </section>

      <section>
        <h2 className="section-title">核心能力</h2>
        <p className="section-desc">从检索到执行的全栈能力，确保上线即可见效。</p>
        <div className="card-grid">
          <div className="card">
            <h3>智能检索</h3>
            <p>连接企业知识库与业务系统</p>
          </div>
          <div className="card">
            <h3>工具调用</h3>
            <p>一键对接内部 API 与第三方服务</p>
          </div>
          <div className="card">
            <h3>工作流引擎</h3>
            <p>将复杂任务拆解为可控流程</p>
          </div>
          <div className="card">
            <h3>权限与审计</h3>
            <p>全链路日志与合规可追踪</p>
          </div>
        </div>
      </section>
    </main>
  )
}
