import Link from 'next/link'

const cards = [
  { href: '/', title: '首页', desc: '一眼定位关键入口', action: '去看看' },
  { href: '/product', title: '产品', desc: '常用工具集中放行', action: '了解产品' },
  { href: '/solutions', title: '解决方案', desc: '跨团队协作更顺滑', action: '查看方案' },
  { href: '/pricing', title: '价格', desc: '更新发布不再迷路', action: '看价格' },
  { href: '/docs', title: '文档', desc: '搜索直达更省心', action: '读文档' },
  { href: '/contact', title: '联系', desc: '权限清晰不打扰', action: '联系我们' },
]

export default function NavCutePage() {
  return (
    <main className="cute-wrap">
      <section className="cute-hero">
        <span className="cute-badge">Cute Navigation Hub</span>
        <h1 className="cute-title">让业务导航更顺手，也更可爱</h1>
        <p className="cute-sub">把复杂的 B2B 入口整理成清晰路线，团队打开就能懂、就能用。</p>
      </section>

      <section className="cute-grid" aria-label="可爱导航入口">
        {cards.map((item) => (
          <article key={item.href} className="cute-card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <Link className="cute-link" href={item.href}>{item.action}</Link>
          </article>
        ))}
      </section>

      <p className="cute-footer">把日常的入口，变成轻松的起点。</p>
    </main>
  )
}
