import './globals.css'
import Link from 'next/link'

export const metadata={title:'Official Site',description:'Website MVP'}

export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="nav-inner">
            <Link className="logo" href='/'>Nova</Link>
            <nav className="nav-links">
              <Link className="nav-link" href='/'>首页</Link>
              <Link className="nav-link" href='/product'>产品</Link>
              <Link className="nav-link" href='/solutions'>方案</Link>
              <Link className="nav-link" href='/pricing'>价格</Link>
              <Link className="nav-link" href='/docs'>文档</Link>
              <Link className="nav-link" href='/contact'>联系</Link>
              <Link className="nav-link" href='/nav-cute'>可爱导航</Link>
            </nav>
            <Link className="btn primary" href='/contact'>预约演示</Link>
          </div>
        </header>
        {children}
        <footer className="footer">© 2026 Nova AI. All rights reserved.</footer>
      </body>
    </html>
  )
}
