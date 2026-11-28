import { type ReactNode } from 'react'

const LINE_URL = 'https://line.me/ti/p/nzyn3LD2FN'
const PHONE_URL = 'tel:0286615550'
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('台北市文山區樟新街9號1樓')
const FB_URL = 'https://www.facebook.com/Jingmeitianlong'

type IconName =
  | 'arrow'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'facebook'
  | 'line'
  | 'map'
  | 'menu'
  | 'phone'
  | 'shield'
  | 'target'
  | 'user'
  | 'x'

function Icon({
  name,
  className = 'size-5',
}: {
  name: IconName
  className?: string
}) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    facebook: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 8.2h-1.2c-1 0-1.3.6-1.3 1.3V12h2.3l-.4 2.4H12V20" />
        <path d="M9.5 12H12" />
      </>
    ),
    line: (
      <>
        <path d="M20 11.4c0 4-3.6 7.2-8 7.2-.8 0-1.5-.1-2.2-.3L5 20l1.3-3.5A6.8 6.8 0 0 1 4 11.4c0-4 3.6-7.2 8-7.2s8 3.2 8 7.2Z" />
        <path d="M8.2 9.5v3.4h1.6M11 12.9V9.5m1.7 3.4V9.5l2.1 3.4V9.5m1.2 0v3.4h2" />
      </>
    ),
    map: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    phone: (
      <path d="M8.5 3.5 6 4.7c-.8.4-1.1 1.3-.8 2.1 2.1 5.4 6.5 9.8 11.9 12 .8.3 1.7 0 2.1-.8l1.2-2.5-4.1-2-1.1 1.8c-2.8-1.3-5.2-3.7-6.5-6.5l1.8-1.1-2-4.2Z" />
    ),
    shield: (
      <>
        <path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="m14 10 6-6M16 4h4v4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.8 21a7.2 7.2 0 0 1 14.4 0" />
      </>
    ),
    x: <path d="m5 5 14 14M19 5 5 19" />,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  )
}

const navItems = [
  ['六項教學比較', '#compare'],
  ['一對一教學', '#one-on-one'],
  ['國高中課程', '#courses'],
  ['常見問題', '#faq'],
  ['聯絡我們', '#contact'],
]

const comparisons = [
  {
    title: '教學比例',
    icon: 'user' as IconName,
    ours: '100% 一對一教學，老師全程專注於單一學生',
    theirs: '名為個別指導，實際上卻是 1 對 3，老師需要輪流指導不同學生',
  },
  {
    title: '有效教學時間',
    icon: 'clock' as IconName,
    ours: '完整個人教學時間，遇到問題能即時提問與解答',
    theirs: '實際教學時間僅約三分之一，其餘時間多半需要自行寫題目',
  },
  {
    title: '師資背景',
    icon: 'shield' as IconName,
    ours: '專業上台老師親授，熟悉國高中課程與命題趨勢',
    theirs: '兼職大學生授課，師資流動率較高，教學品質較難維持一致',
  },
  {
    title: '教材規劃',
    icon: 'target' as IconName,
    ours: '老師獨家自編講義，依照學生弱點安排教學內容',
    theirs: '使用市售參考書或學校講義，較缺乏個別化教材規劃',
  },
  {
    title: '合約收費',
    icon: 'check' as IconName,
    ours: '不綁約、不強迫買斷堂數，依照實際需求彈性安排',
    theirs: '通常需要預先購買較多堂數，課程與退費彈性較低',
  },
  {
    title: '學習環境',
    icon: 'shield' as IconName,
    ours: '專為國高中學生規劃的學習空間，環境單純安靜',
    theirs: '國小安親班與國高中課程共用空間，學生年齡層較多，環境較容易受到干擾',
  },
]

const suitableFor = [
  '大班上課跟不上老師進度',
  '在其他補習班上課，卻缺乏個別指導',
  '國中理化或高中數學觀念不扎實',
  '段考前需要加強弱點',
  '希望透過名師自編講義提升成績',
  '不敢在大班課堂上主動發問',
]

const faqs = [
  {
    question: '景美天龍提供哪些課程？',
    answer: '主要提供國中與高中階段的英文、數學及自然等學科課程，詳細開班資訊可透過 LINE 洽詢。',
  },
  {
    question: '一對一教學和一般團體班有什麼不同？',
    answer: '一對一教學可以依學生的程度、學習需求與目標，更有彈性地安排課程內容，將重點放在個人需要加強的部分。',
  },
  {
    question: '如果不知道自己適合哪種課程怎麼辦？',
    answer: '可以先與我們聯絡，說明目前年級、學習情況及希望改善的問題，再進一步討論合適的學習安排。',
  },
  {
    question: '如何了解一對一教學的時間與費用？',
    answer: '歡迎透過官方 LINE 或電話詢問，實際課程安排與收費依諮詢內容說明。',
  },
]

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className="brand" href="#top" aria-label="景美天龍首頁">
      <img src={`${import.meta.env.BASE_URL}images/logo.png.png`} width={1414} height={2000} alt="景美天龍標誌" />
      <span>{footer ? '天龍教育機構景美教室' : '景美天龍'}</span>
    </a>
  )
}

function LineLink({ children }: { children: ReactNode }) {
  return <a className="button button-primary" href={LINE_URL} target="_blank" rel="noreferrer"><Icon name="line" />{children}</a>
}

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">跳到主要內容</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="主要導覽">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <LineLink>LINE 諮詢</LineLink>
          <details className="mobile-menu">
            <summary><Icon name="menu" />選單</summary>
            <nav aria-label="手機導覽">
              {navItems.map(([label, href]) => (
                <a key={href} href={href} onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>{label}</a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-brand">景美天龍</p>
              <h1 id="hero-title">別花一對一的錢<br />只買到 <strong>1/3</strong> 的時間</h1>
              <p className="hero-lead">不派大學生、不綁約、不混國小生，專業上台老師親授，搭配獨家自編講義，專為國高中學生規劃個別指導課程。</p>
              <div className="hero-actions">
                <LineLink>LINE 預約免費弱點診斷</LineLink>
                <a className="text-link" href="#compare">看教學比較</a>
              </div>
            </div>
            <figure className="hero-photo">
              <img
                alt="兩人一起查看筆電上的內容，畫面中有人伸手指向螢幕"
                fetchPriority="high"
                height={800}
                src={`${import.meta.env.BASE_URL}images/one-on-one.jpg`}
                width={1200}
              />
            </figure>
          </div>
        </section>

        <section id="compare" className="section compare-section">
          <div className="container">
            <div className="section-intro">
              <h2>一對一教學，<br />差別在哪裡？</h2>
            </div>
            <table className="comparison">
              <thead><tr><th scope="col">比較項目</th><th scope="col">景美天龍</th><th scope="col">坊間常見安排</th></tr></thead>
              <tbody>
                {comparisons.map((item) => (
                  <tr key={item.title}>
                    <th scope="row"><Icon name={item.icon} />{item.title}</th>
                    <td><span className="cell-label" aria-hidden="true">景美天龍</span>{item.ours}</td>
                    <td><span className="cell-label" aria-hidden="true">坊間常見安排</span>{item.theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="one-on-one" className="section one-section">
          <div className="container one-grid">
            <figure className="classroom">
              <img loading="lazy" decoding="async" width={1200} height={800} alt="兩人一起查看筆電上的內容" src={`${import.meta.env.BASE_URL}images/one-on-one.jpg`} />
              <figcaption>一對一個別指導</figcaption>
            </figure>
            <div className="one-copy">
              <h2>用自編講義，<br />從你的弱點教起。</h2>
              <ul className="lesson-tags" aria-label="課程安排">
                <li className="lesson-tag-primary">不綁約</li>
                <li>彈性安排</li>
                <li>可依需求調整</li>
              </ul>
              <p>短期衝刺或長期輔導，都可以依學生的學習需求安排。</p>
              <ul className="checklist">
                {suitableFor.map((item) => <li key={item}><Icon name="check" />{item}</li>)}
              </ul>
              <LineLink>LINE 諮詢一對一</LineLink>
            </div>
          </div>
        </section>

        <section id="courses" className="section courses-section">
          <div className="container">
            <div className="section-intro">
              <h2>國高中課程</h2>
            </div>
            <div className="course-grid">
              <article className="course-card junior">
                <h3>國中部</h3><p>數學／英文／自然</p>
                <ul><li>理解觀念，不只反覆記憶答案</li><li>結合題型練習與錯誤檢討</li><li>依年級與程度討論合適安排</li></ul>
              </article>
              <article className="course-card senior">
                <h3>高中部</h3><p>數學／英文／自然</p>
                <ul><li>觀念統整，銜接進階題型</li><li>針對段考與升學目標規劃準備方向</li><li>景美女中數學專班資訊歡迎洽詢</li></ul>
              </article>
            </div>
          </div>
        </section>

        <section id="faq" className="section faq-section">
          <div className="container faq-grid">
            <h2>常見問題</h2>
            <div className="accordion">
              {faqs.map((faq, index) => (
                <details key={faq.question} name="enrollment-faq" open={index === 0}>
                  <summary>{faq.question}<Icon name="chevron" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <h2>哪一科讓你卡住？<br />和景美教室聊聊。</h2>
              <p>歡迎透過 LINE 或電話聯絡景美教室，聊聊年級、學習狀況及希望加強的部分。</p>
              <LineLink>LINE 諮詢</LineLink>
            </div>
            <address>
              <h3>景美天龍教室</h3>
              <p>台北市文山區樟新街9號1樓</p>
              <a className="contact-phone" href={PHONE_URL}>02-8661-5550</a>
              <div className="contact-links">
                <a href={MAP_URL} target="_blank" rel="noreferrer">Google 地圖導航</a>
                <a href={FB_URL} target="_blank" rel="noreferrer">Facebook 粉專</a>
              </div>
            </address>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner"><Brand footer /><a href="#top">回到頂部 ↑</a></div>
      </footer>
      <div className="mobile-sticky" aria-label="快速聯絡">
        <a className="button" href={PHONE_URL}><Icon name="phone" />電話聯絡</a>
        <LineLink>LINE 諮詢</LineLink>
      </div>
    </div>
  )
}

export default App

