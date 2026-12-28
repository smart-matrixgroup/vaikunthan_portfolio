import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'

/* ===== Card details (edit here) ===== */
const CARD = {
  name: 'K. Vaikunthan',
  role: 'Managing Director',
  company: 'SAI Properties FZ-LLC',
  phones: [['Dubai', '+971 56 798 6455'], ['Sri Lanka', '+94 77 515 8810']],
  email: 'vaikunthank@gmail.com',
  web: 'www.vaikunthan.com',
  office: ['M06, Office 66, Dynamic Business Center,', 'Hor Al Anz, Dubai, UAE'],
  qr: 'https://www.vaikunthan.com/card/',
  partners: 'Azizi · Danube · Object 1 · Zoya',
}
// Card is 85 × 55 mm, drawn with 3 mm bleed on every side (91 × 61 mm).

const P = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  web: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
  pin: 'M12 21s-7-7.6-7-12a7 7 0 0114 0c0 4.4-7 12-7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5',
}
const Ic = ({ n }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>

const TICKS = Array.from({ length: 60 }, (_, i) => i * 6)
function Rings() {
  return (
    <svg className="f-rings" viewBox="0 0 600 600" aria-hidden="true">
      <circle cx="300" cy="300" r="292" className="o" />
      <circle cx="300" cy="300" r="258" className="d" />
      <path d="M300 42A258 258 0 0 1 540 210" className="a" />
      <path d="M300 558A258 258 0 0 1 60 390" className="a" />
      {TICKS.map(t => <line key={t} x1="300" y1={t % 30 ? 96 : 86} x2="300" y2="104" transform={`rotate(${t} 300 300)`} />)}
      <circle cx="300" cy="300" r="190" className="o" />
    </svg>
  )
}

export function Front() {
  return (
    <div className="face front">
      <Rings />
      <svg className="f-lines" viewBox="0 0 91 61" aria-hidden="true">
        <path d="M0 47H22L25 44H48" /><circle cx="48" cy="44" r=".5" />
        <path d="M91 14H80L77 17V27" /><circle cx="77" cy="27" r=".5" />
      </svg>
      <div className="f-mark">KV</div>
      <div className="f-id">
        <p className="f-name">{CARD.name}</p>
        <i className="f-rule" />
        <p className="f-role">{CARD.role}</p>
        <p className="f-co">{CARD.company}</p>
      </div>
      <p className="f-sig">Vaikunthan</p>
      <p className="f-loc">Dubai <span /> Sri Lanka</p>
    </div>
  )
}

export function Back({ qr }) {
  return (
    <div className="face back">
      <div className="b-grid" aria-hidden="true" />
      <div className="b-head">
        <p className="b-name">{CARD.name}</p>
        <p className="b-role">{CARD.role}, {CARD.company}</p>
      </div>
      <ul className="b-list">
        {CARD.phones.map(([where, num]) => <li key={num}><span className="b-ic"><Ic n="phone" /></span><span><small>{where}</small>{num}</span></li>)}
        <li><span className="b-ic"><Ic n="mail" /></span><span>{CARD.email}</span></li>
        <li><span className="b-ic"><Ic n="web" /></span><span>{CARD.web}</span></li>
        <li><span className="b-ic"><Ic n="pin" /></span><span className="b-addr">{CARD.office[0]}<br />{CARD.office[1]}</span></li>
      </ul>
      <div className="b-qr">
        <div className="b-qr-box" dangerouslySetInnerHTML={{ __html: qr }} />
        <p>Scan to save<br />my contact</p>
      </div>
      <div className="b-band"><span>Authorised partner</span>{CARD.partners}</div>
    </div>
  )
}

/* ===== Design 2: "Modern" (dark front with cream QR tab, cream back with contact pills) ===== */
const P2 = {
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
}
function Emblem({ className = '' }) {
  return (
    <svg className={`emblem ${className}`} viewBox="0 0 40 34" aria-hidden="true">
      <path d="M4 16L20 4l16 12" />
      <text x="20" y="31" textAnchor="middle">KV</text>
    </svg>
  )
}

export function Front2({ qr }) {
  return (
    <div className="face m-front">
      <span className="m-tab" />
      <div className="m-qr-panel">
        <div className="m-qr" dangerouslySetInnerHTML={{ __html: qr }} />
        <i className="m-qr-line" />
      </div>
      <div className="m-brand">
        <Emblem />
        <p className="m-name">{CARD.name}</p>
        <p className="m-sub">Real estate advisor</p>
      </div>
      <p className="m-tags">Sales <span>|</span> Investment <span>|</span> Leasing</p>
      <p className="m-co">{CARD.company}</p>
    </div>
  )
}

export function Back2() {
  return (
    <div className="face m-back">
      <span className="m-tab dark" />
      <div className="m-brand light">
        <Emblem />
        <p className="m-name">SAI Properties</p>
        <p className="m-sub">FZ-LLC · Dubai</p>
      </div>
      <ul className="m-pills">
        <li><span className="m-ic"><Ic n="phone" /></span><span>{CARD.phones[0][1]}<br />{CARD.phones[1][1]}</span></li>
        <li className="dark"><span className="m-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d={P2.user} /></svg></span><span><b>{CARD.name}</b><em>{CARD.role}</em></span></li>
        <li><span className="m-ic"><Ic n="web" /></span><span>{CARD.email}<br />{CARD.web}</span></li>
        <li><span className="m-ic"><Ic n="pin" /></span><span>Dynamic Business Center, M06-66<br />Hor Al Anz, Dubai, UAE</span></li>
      </ul>
    </div>
  )
}

function useQR() {
  const [svg, setSvg] = useState('')
  useEffect(() => {
    QRCode.toString(CARD.qr, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1B1714', light: '#0000' } }).then(setSvg)
  }, [])
  return svg
}

// Scales a 91 × 61 mm face to the width of its box (trimmed to 85 × 55 mm on screen).
function Fit({ children, className = '' }) {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    const MM85 = 85 * 96 / 25.4 // 85 mm in CSS px
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--k', e.contentRect.width / MM85))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return <div ref={box} className={`fit ${className}`}>{children}</div>
}

const DESIGNS = [
  { id: 'modern', label: 'Modern', Front: Front2, Back: Back2,
    files: { pdf: '/visiting-card/vaikunthan-card-modern-print.pdf', front: '/visiting-card/vaikunthan-card-modern-front.png', back: '/visiting-card/vaikunthan-card-modern-back.png' } },
  { id: 'classic', label: 'Classic', Front, Back,
    files: { pdf: '/visiting-card/vaikunthan-visiting-card-print.pdf', front: '/visiting-card/vaikunthan-card-front.png', back: '/visiting-card/vaikunthan-card-back.png' } },
]

export default function VCard() {
  const qr = useQR()
  const q = new URLSearchParams(location.search)
  const print = q.has('print')
  const [id, setId] = useState(() => (DESIGNS.some(d => d.id === q.get('design')) ? q.get('design') : 'modern'))
  const d = DESIGNS.find(x => x.id === (print ? q.get('print') || 'classic' : id)) || DESIGNS[1]
  const [back, setBack] = useState(false)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (print || hold || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setBack(b => !b), 3800)
    return () => clearInterval(t)
  }, [print, hold])

  useEffect(() => { document.documentElement.classList.toggle('print', print) }, [print])
  if (print) return <div className="print-sheet"><d.Front qr={qr} /><d.Back qr={qr} /></div>

  return (
    <main className="vc">
      <header className="vc-top">
        <a className="vc-brand" href="/"><span>KV</span>K. Vaikunthan</a>
        <a className="vc-back" href="/"><span aria-hidden="true">&larr; </span><em>Back to </em>portfolio</a>
      </header>

      <section className="vc-hero">
        <div className="vc-copy">
          <p className="vc-kick"><i />Ready to print</p>
          <h1>Visiting card</h1>
          <p className="vc-lead">Two designs, both in espresso and bronze. The QR code opens the digital card so people can save the contact in one tap.</p>
          <div className="vc-tabs" role="tablist" aria-label="Card design">
            {DESIGNS.map(x => <button key={x.id} role="tab" aria-selected={x.id === d.id} className={x.id === d.id ? 'on' : ''} onClick={() => { setId(x.id); setBack(false) }}>{x.label}</button>)}
          </div>
          <ul className="vc-spec">
            <li><b>85 × 55 mm</b>card size</li>
            <li><b>3 mm</b>bleed</li>
            <li><b>300 dpi</b>print files</li>
          </ul>
          <div className="vc-dl">
            <a className="vc-btn" href={d.files.pdf} download>Download print PDF</a>
            <a className="vc-link" href={d.files.front} download>Front PNG</a>
            <a className="vc-link" href={d.files.back} download>Back PNG</a>
          </div>
        </div>
        <button className={`vc-flip ${back ? 'is-back' : ''} ${d.id}`} onClick={() => setBack(b => !b)} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
          aria-label={`${d.label} visiting card, showing the ${back ? 'back' : 'front'}. Press to turn it over.`}>
          <span className="vc-turn" key={d.id}>
            <Fit className="side s-front"><d.Front qr={qr} /></Fit>
            <Fit className="side s-back"><d.Back qr={qr} /></Fit>
          </span>
          <span className="vc-hint">Tap to turn</span>
        </button>
      </section>

      <section className={`vc-flat ${d.id}`} aria-label="Both sides">
        <figure><Fit><d.Front qr={qr} /></Fit><figcaption>Front</figcaption></figure>
        <figure><Fit><d.Back qr={qr} /></Fit><figcaption>Back</figcaption></figure>
      </section>
    </main>
  )
}
