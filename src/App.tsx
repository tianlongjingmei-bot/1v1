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
    question: '台北市文山區、景美、新店有推薦的國高中一對一教學補習班嗎？',
    answer: `景美天龍位於台北市文山區樟新街9號1樓，鄰近景美女中，提供國中、高中學生一對一客製化教學服務。無論是尋找文山區補習班、景美一對一家教、木柵個別指導教學，或是新店地區的國高中課業輔導，都歡迎了解景美天龍的課程。我們依照學生的學習程度、學校進度及升學目標，規劃適合個人的學習內容。`,
  },
  {
    question: '景美天龍一對一教學提供哪些年級與科目的課程？',
    answer: `景美天龍一對一教學服務涵蓋國一、國二、國三、高一、高二及高三，提供國文、英文、數學、自然及社會等學科的課程諮詢與安排。

國中課程包含國文閱讀、英文文法與單字、數學解題、理化、生物、地球科學、歷史、地理及公民；高中課程則涵蓋國文、英文、數學A、數學B、物理、化學、生物、地球科學及社會科等學習需求。無論是單科加強、多科複習、學校段考或升學考試，皆可依照學生需求討論課程規劃。`,
  },
  {
    question: '哪些學生適合一對一教學？只有成績不好的學生才需要嗎？',
    answer: `一對一教學並不是成績落後學生的專屬課程，而是適合不同學習程度與升學目標的個人化學習方式。

基礎較弱的學生可以從觀念建立、先備知識與基礎題型開始；成績中等的學生可以加強解題能力、改善學習盲點及提升段考表現；成績優秀、校排前段的學生，則可以透過進階題型、超前學習及高難度題目訓練，進一步挑戰自己的升學目標。

無論是希望跟上學校進度、提升班排名、爭取繁星推薦，還是以明星高中、理想大學為目標，都可以透過一對一教學規劃專屬的學習方向。`,
  },
  {
    question: '一對一教學、個別指導、私人家教與一般團體補習班有什麼不同？',
    answer: `一般團體班通常依照統一的教學進度授課，而一對一教學更著重學生個人的學習需求、理解速度及知識盲點。

景美天龍一對一教學可以依照學生的學校版本、段考範圍、學習程度與升學方向安排課程，讓學生有更多提問、練習及即時修正錯誤的機會。

如果正在比較私人家教、個別指導補習班、小班制教學及傳統團體補習班，可以從課程彈性、學習需求及適合自己的教學方式進行評估。`,
  },
  {
    question: '數學不好、英文跟不上、自然理化聽不懂，可以透過一對一教學改善嗎？',
    answer: `如果學生在國中數學、高中數學、英文文法、英文閱讀、國中理化、高中物理或化學等科目遇到學習困難，一對一教學可以針對不熟悉的章節與觀念進行個別加強。

透過基礎觀念重建、題型分析、錯題訂正及解題練習，逐步找出學習問題，而不是一味增加寫題數量。課程可以依照學生的理解程度調整，協助學生建立更穩定的學科能力與學習信心。`,
  },
  {
    question: '成績優秀、想要超前學習或挑戰校排前段，也適合一對一教學嗎？',
    answer: `適合。景美天龍一對一教學除了提供基礎加強，也可以依照程度較佳的學生規劃進階學習。

例如國中生希望挑戰會考5A、加強數學與自然科的進階題型；高中生希望提升校排名、爭取繁星推薦資格，或挑戰學測頂標、15級分，都可以依照個人目標安排學習內容。

對於已經熟悉學校課程的學生，一對一教學也能將學習重點放在進階觀念、解題效率、跨章節整合與超前學習，而不必重複練習已經熟悉的內容。`,
  },
  {
    question: '景美女中、萬芳高中、景文高中、新店高中及木柵高工的學生適合到景美天龍補習嗎？',
    answer: `景美天龍位於台北市文山區，鄰近景美女中，也歡迎萬芳高中、景文高中、新店高中、木柵高工等學校的學生諮詢一對一課程。

由於不同高中、高職的教材版本、課程進度、考試範圍及學習需求可能有所不同，一對一教學可以依照學生就讀學校的課程內容進行規劃。

無論是高中英文、數學、國文、物理、化學等學科加強，或是高中職學生的個別課業輔導，都可以進一步討論合適的教學安排。`,
  },
  {
    question: '實踐國中、景美國中、木柵國中附近有國中一對一教學補習班嗎？',
    answer: `景美天龍提供文山區國中學生一對一教學服務，歡迎實踐國中、景美國中、木柵國中及周邊國中學生諮詢。

課程可依照國一、國二、國三不同階段的學習需求，安排國文、英文、數學、自然及社會科的個別指導，包括學校進度複習、段考準備、國中教育會考複習與弱科加強。

對於希望建立國中學科基礎、提升校內成績，或是準備升高中、挑戰理想志願的學生，一對一教學提供更具彈性的學習選擇。`,
  },
  {
    question: '一對一教學可以準備國中會考、高中學測及分科測驗嗎？',
    answer: `景美天龍一對一教學可依照不同升學階段與考試目標，討論適合的複習計畫，包括國中教育會考、國高中段考、大學學科能力測驗（學測）及分科測驗。

國中生可以針對會考國文、英文、數學、自然及社會科進行複習；高中生則可依照目標校系及考試採計科目，安排學測或分科測驗的學習內容。

透過個別化的課程安排，協助學生掌握複習方向、加強不熟悉的考試範圍，並培養獨立解題與應考能力。`,
  },
  {
    question: '景美天龍一對一教學在哪裡？從景美捷運站、七張捷運站或新店寶橋過去方便嗎？',
    answer: `景美天龍位於台北市文山區樟新街9號1樓，距離景美女中步行約3分鐘。

若居住於文山區、景美、木柵、新店寶橋一帶，或平時經由景美女中周邊、消防局附近通勤，皆可將景美天龍列入課後學習的選擇。

搭乘台北捷運綠線（松山新店線）的學生，也可以從景美捷運站或七張捷運站規劃轉乘公車或其他交通方式，實際交通時間依出發地及路線而定。

地址：台北市文山區樟新街9號1樓

諮詢電話：(02) 8661-5550`,
  },
  {
    question: '如果不知道孩子適合團體班、小班制還是一對一教學，該怎麼選擇？',
    answer: `每位學生的學習習慣、學科程度及升學目標都不相同，因此適合的補習方式也有所差異。

如果學生需要跟上固定的學校進度，可以考慮團體班或小班制課程；如果學生有明顯的學習盲點、特定科目加強需求、時間安排問題，或希望進行超前學習，則可以考慮一對一客製化教學。

歡迎家長提供孩子目前就讀的學校、年級、學習狀況及希望改善的方向，與景美天龍共同討論適合的課程安排。`,
  },
  {
    question: '景美天龍一對一教學的費用、上課時間及報名方式為何？',
    answer: `景美天龍一對一教學的課程費用與上課時間，會依照學生年級、學習科目、課程需求及上課時數等條件進行安排。

如果正在比較台北市文山區一對一家教費用、國中個別指導收費、高中一對一補習費用或升學輔導課程，歡迎透過景美天龍官方LINE或電話進行諮詢，進一步了解課程內容、收費方式及可安排的上課時段。

景美天龍｜國高中一對一客製化教學

地址：台北市文山區樟新街9號1樓

電話：(02) 8661-5550`,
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
    <div>
      <h2>你的疑問，<br />我們放在心上。</h2>
      <p style={{ marginTop: '20px', lineHeight: '1.8' }}>
        景美天龍一對一教學｜國高中課程、個人化學習、升學輔導常見問題 FAQ
      </p>
    </div>

    <div className="accordion">
      {faqs.map((faq, index) => (
        <article
          key={faq.question}
          style={{
            borderTop: '1px solid #e8ded6',
            padding: '28px 0',
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '14px',
          }}>
            <span style={{
              color: '#a54825',
              fontSize: '14px',
              fontWeight: 500,
              flexShrink: 0,
              paddingTop: '3px',
            }}>
              Q{index + 1}
            </span>

            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{
                fontSize: '17px',
                fontWeight: 600,
                lineHeight: '1.8',
                margin: '0 0 18px',
              }}>
                {faq.question}
              </h3>

              <p style={{
                whiteSpace: 'pre-line',
                fontSize: '15px',
                lineHeight: '1.95',
                margin: 0,
              }}>
                {faq.answer}
              </p>
            </div>
          </div>
        </article>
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

