import { useState, type ReactNode } from 'react'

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
  ['6大優勢對比', '#compare'],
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

function Brand() {
  return (
    <a aria-label="景美天龍首頁" className="brand" href="#top">
      <span className="brand-mark">天龍</span>
      <span className="brand-copy">
        <strong>景美天龍</strong>
      </span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#faf8f3] text-[#1f2937]">
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="主要導覽" className="desktop-nav">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href={LINE_URL} rel="noreferrer" target="_blank">
            <Icon name="line" />
            LINE 諮詢
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? '關閉選單' : '開啟選單'}
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            <Icon name={menuOpen ? 'x' : 'menu'} className="size-7" />
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="手機導覽" className="mobile-nav">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
                <Icon name="arrow" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                別花一對一的錢
              </h1>
              <h1>
                只買到 <em>1/3</em> 的時間
              </h1>
              <p className="hero-lead">
                不派大學生、不綁約、不混國小生，專業上台老師親授，搭配獨家自編講義，專為國高中學生規劃個別指導課程
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={LINE_URL} rel="noreferrer" target="_blank">
                  <Icon name="line" />
                  LINE 預約免費弱點診斷
                  <Icon name="arrow" />
                </a>
                <a className="button button-outline" href="#compare">
                  了解教學特色
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img
                  alt="國高中學生一起專注討論課業"
                  className="hero-image"
                  src={`${import.meta.env.BASE_URL}images/students.jpg`}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="compare" className="section compare-section">
          <div className="container">
            <div className="section-heading centered">
              <h2>一對一教學，差別在哪裡</h2>
            </div>

            <div className="compare-table">
              <div className="compare-header">
                <div aria-hidden="true" className="compare-label" />
                <div className="ours-head">
                  <span className="head-icon">
                    <Icon name="check" />
                  </span>
                  <span>景美天龍</span>
                </div>
                <div className="theirs-head">
                  <span>坊間常見</span>
                </div>
              </div>
              {comparisons.map((item, index) => (
                <div className="compare-row" key={item.title}>
                  <div className="row-title">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <i>
                      <Icon name={item.icon} />
                    </i>
                    <strong>{item.title}</strong>
                  </div>
                  <div className="ours-cell">
                    <span className="mobile-cell-label">景美天龍</span>
                    <i>
                      <Icon name="check" className="size-4" />
                    </i>
                    <strong>{item.ours}</strong>
                  </div>
                  <div className="theirs-cell">
                    <span className="mobile-cell-label">坊間常見</span>
                    <b>×</b>
                    <span>{item.theirs}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="one-on-one" className="section one-section">
          <div className="container one-grid">
            <div className="one-visual">
              <div className="one-image-frame">
                <img
                  alt="老師與學生面對面進行個別教學"
                  src={`${import.meta.env.BASE_URL}images/one-on-one.jpg`}
                />
              </div>
              <div className="image-number">1:1</div>
            </div>

            <div className="one-copy">
              <h2>把時間與學費花在真正能提升成績的地方</h2>
              <div className="tags">
                {suitableFor.map((item) => (
                  <span key={item}>
                    <Icon name="check" className="size-4" />
                    {item}
                  </span>
                ))}
              </div>
              <div className="promise">
                <span className="promise-icon">
                  <Icon name="shield" />
                </span>
                <div>
                  <p>
                    為什麼敢完全不綁約？因為我們對專業上台老師的教學品質有信心，無論是短期衝刺或長期輔導，都能依照學生需求彈性安排。
                  </p>
                </div>
              </div>
              <a className="button button-primary" href={LINE_URL} rel="noreferrer" target="_blank">
                <Icon name="line" />
                LINE 諮詢一對一
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        <section id="courses" className="section courses-section">
          <div className="container">
            <div className="section-heading centered">
              <h2>國高中課程</h2>
            </div>
            <div className="course-grid">
              <article className="course-card junior">
                <div className="course-top">
                  <b>國中部</b>
                </div>
                <div className="course-body">
                  <div className="subjects">
                    {['數學', '英文', '自然'].map((subject) => (
                      <span key={subject}>{subject}</span>
                    ))}
                  </div>
                  <ul>
                    {[
                      '理解觀念，不只反覆記憶答案',
                      '結合題型練習與錯誤檢討',
                      '依年級與程度討論合適安排',
                    ].map((item) => (
                      <li key={item}>
                        <Icon name="check" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
              <article className="course-card senior">
                <div className="course-top">
                  <b>高中部</b>
                </div>
                <div className="course-body">
                  <div className="subjects">
                    {['數學', '英文', '自然'].map((subject) => (
                      <span key={subject}>{subject}</span>
                    ))}
                  </div>
                  <ul>
                    {[
                      '觀念統整，銜接進階題型',
                      '針對段考與升學目標規劃準備方向',
                      '景美女中數學專班資訊歡迎洽詢',
                    ].map((item) => (
                      <li key={item}>
                        <Icon name="check" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="faq" className="section faq-section">
          <div className="container faq-grid">
            <div className="faq-copy">
              <h2>常見問題</h2>
            </div>
            <div className="accordion">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div className={`faq-item ${isOpen ? 'open' : ''}`} key={faq.question}>
                    <button
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      type="button"
                    >
                      <span>Q{index + 1}</span>
                      <strong>{faq.question}</strong>
                      <i>
                        <Icon name="chevron" />
                      </i>
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <span>A</span>
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-pattern" />
          <div className="container contact-inner">
            <div className="contact-copy">
              <h2>聯絡我們</h2>
              <h4>別等到發成績單，才開始找方法</h4>
              <div className="contact-actions">
                <a className="button button-light" href={LINE_URL} rel="noreferrer" target="_blank">
                  <Icon name="line" />
                  LINE 諮詢
                </a>
                <a className="button button-ghost" href={PHONE_URL}>
                  <Icon name="phone" />
                  電話聯絡
                </a>
                <a className="button button-ghost" href={MAP_URL} rel="noreferrer" target="_blank">
                  <Icon name="map" />
                  Google 地圖導航
                </a>
                <a className="button button-ghost" href={FB_URL} rel="noreferrer" target="_blank">
                  <Icon name="facebook" />
                  FB 粉專
                </a>
              </div>
            </div>
            <div className="contact-card">
              <Brand />
              <div className="contact-divider" />
              <div className="contact-detail">
                <span><Icon name="map" /></span>
                <div>
                  <small>教室地址</small>
                  <strong>台北市文山區樟新街9號1樓</strong>
                </div>
              </div>
              <a className="contact-detail" href={PHONE_URL}>
                <span><Icon name="phone" /></span>
                <div>
                  <small>聯絡電話</small>
                  <strong>02-8661-5550</strong>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p><strong>景美天龍</strong>／天龍教育機構景美教室</p>
        </div>
      </footer>

      <div className="mobile-sticky" aria-label="快速聯絡">
        <a href={PHONE_URL}>
          <Icon name="phone" />
          <span>電話聯絡</span>
        </a>
        <a href={LINE_URL} rel="noreferrer" target="_blank">
          <Icon name="line" />
          <span>LINE 諮詢</span>
        </a>
      </div>
    </div>
  )
}

export default App
