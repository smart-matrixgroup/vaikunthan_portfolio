import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { initFx, scrollToId, trackPointer, resetPointer, reduced, lenis } from './fx.js'

/* =====================================================================
   CONTENT  (edit here)
   ===================================================================== */
const PHONE_LK = '+94 77 515 8810'
const PHONE_UAE = '+971 56 798 6455'
const EMAIL = 'vaikunthank@gmail.com'
const EMAIL_SAI = 'saipropertiesfzllc@gmail.com'
const FB = 'https://www.facebook.com/kvaikunthan'
const SAI_SITE = 'https://saipropertiesfzllc.com/'
const SAI_MAPS = 'https://share.google/HxZVJF4V8UWuej3Zi'
const SAI_OFFICE = 'M06, Office 66, Dynamic Business Center, Abdulla Kamber Business Center, Hor Al Anz, Dubai'
const DEIRA_OFFICE = 'Al Arif Shipping Building, 1st Floor, Office 117, Port Saeed, Deira, Dubai'
const DEIRA_MAPS = 'https://www.google.com/maps/search/?api=1&query=Al+Arif+Shipping+Building+Port+Saeed+Deira+Dubai'
const HR_SITE = 'https://www.amtopmuae.com/'
const HR_MAPS = 'https://share.google/RbMqLwuMd9UhT70Au'
const HR_REEL = 'https://www.instagram.com/reel/DeWyiqTNXSF/'
const HR_CHANNEL = 'https://whatsapp.com/channel/0029Vb8YnSG5fM5SWv4Bsh2L'
const TECHVILL_SITE = 'https://techvillcontracting.com/'

const digits = s => s.replace(/[^\d+]/g, '')
const wa = (s, text) => `https://wa.me/${s.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`
const img = f => import.meta.env.BASE_URL + f
const sai = f => img(`sai/${f}`)
const HELLO = 'Hello Mr. Vaikunthan, I would like to talk about Dubai property.'

const nav = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'], ['ventures', 'Ventures'], ['contact', 'Contact']]
const navIcon = { home: 'home', about: 'user', services: 'key', projects: 'building', ventures: 'grid', contact: 'phone' }

const pillars = [
  ['Trusted expertise', 'A decade in the UAE market.', 'shield'],
  ['Client-first', 'Shortlists built around your budget.', 'users'],
  ['Market intelligence', 'Clear data on prices and payment plans.', 'chart'],
]

const stats = [[10, '+', 'Years in UAE'], [200, '+', 'Properties sold'], [29, '', 'Projects'], [4, '', 'Developers']]

// [title, short line, detail shown on hover, photo, icon]
const services = [
  ['Residential sales', 'Villas, apartments and townhouses.', 'Shortlists matched to your budget, viewings arranged, and the best payment plan negotiated.', 'u3.webp', 'home'],
  ['Commercial property', 'Offices, retail and plots.', 'Spaces chosen for footfall, access and rental return, from JVC to Business Bay.', 'u5.webp', 'building'],
  ['Investment advice', 'Off-plan to high-yield ready homes.', 'Honest numbers on yield, handover dates and resale, so you invest with clarity.', 'hero-villas.webp', 'chart'],
  ['Property management', 'Tenants, upkeep and rent collection.', 'Tenant search, Ejari, maintenance and monthly rent, handled while you are abroad.', 'hero-residence.webp', 'key'],
  ['Buy & sell advisory', 'Valuation, negotiation and closing.', 'A fair valuation, serious buyers, and a smooth close at the right price.', 'p-royalbay.webp', 'handshake'],
  ['Legal & documents', 'Title deed transfer and RERA paperwork.', 'SPA, Oqood, NOC and title deed transfer, checked and filed for you.', 'florence-1.webp', 'doc'],
]

const awardPics = [
  ['azizi-award-sai-properties-1-1200.webp', 'K. Vaikunthan with the Azizi Channel Partnership Award', '50% 30%'],
  ['azizi-award-sai-properties-2-1200.webp', 'Receiving the award on stage', '50% 22%'],
  ['azizi-award-sai-properties-3-1200.webp', 'With the Azizi team at the awards evening', '50% 40%'],
  ['azizi-award-sai-properties-4-1200.webp', 'Guests at the awards evening', '35% 40%'],
]

const developers = ['Azizi', 'Danube', 'Object 1', 'Zoya']

const projects = [
  { name: 'Burj Azizi', dev: 'Azizi', area: 'Sheikh Zayed Road', price: 'AED 7,500,000', status: 'Off-plan, Q4 2028', pic: 'u2.webp' },
  { name: 'Azizi Royal Bay', dev: 'Azizi', area: 'Palm Jumeirah', price: 'AED 2,500,000', status: 'Ready', pic: 'p-royalbay.webp' },
  { name: 'Azizi Riviera', dev: 'Azizi', area: 'Meydan', price: 'AED 538,000', status: 'Off-plan, Q4 2027', pic: 'p-riviera.webp' },
  { name: 'Azizi Venice', dev: 'Azizi', area: 'Dubai South', price: 'AED 600,000', status: 'Off-plan, Q4 2026', pic: 'p-venice.webp' },
  { name: 'Azizi Florence', dev: 'Azizi', area: 'Um Fanain, Sharjah', price: 'AED 1,890,000', status: 'Off-plan, Q3 2029', pic: 'florence-park.webp' },
  { name: 'Shahrukhz Residences', dev: 'Danube', area: 'Dubai Maritime City', price: 'AED 1,650,000', status: 'Off-plan, Q4 2029', pic: 'shahrukhz.webp' },
  { name: 'V1TER', dev: 'Object 1', area: 'JVC', price: 'AED 560,000', status: 'Off-plan', pic: 'v1ter-pool.webp' },
  { name: 'Sky Level 1', dev: 'Object 1', area: 'JVC', price: 'AED 945,000', status: 'Off-plan', pic: 'sky-level-1.webp' },
  { name: 'LUM1NAR Tower 1', dev: 'Object 1', area: 'JVT', price: null, status: 'Price on request', pic: 'lum1nar.webp' },
  { name: 'Mirari Lagoon', dev: 'Zoya', area: 'Dubai Industrial City', price: 'AED 565,000', status: 'Off-plan, Q4 2028', pic: 'mirari.webp' },
  { name: 'Elinor', dev: 'Zoya', area: 'Dubai South', price: 'AED 647,000', status: 'Off-plan, Q3 2028', pic: 'elinor.webp' },
]

const ventures = [
  { id: 'sai', name: 'SAI Properties', sector: 'Real estate', icon: 'building', where: 'Dubai and Trincomalee',
    role: 'Managing Director', text: 'Off-plan advisory, property trading and rental management.', links: [['Website', SAI_SITE]] },
  { id: 'techvill', name: 'Techvill', sector: 'Technical contracting', icon: 'tools', where: 'Dubai',
    role: 'Director', text: 'Civil works, fit-outs, tiling and ELV installations.', links: [['Website', TECHVILL_SITE]] },
  { id: 'hr', name: 'AM TO PM HR', sector: 'Manpower', icon: 'users', where: 'Dubai',
    role: 'Operations Director', text: 'Workforce sourcing and recruitment.', links: [['Website', HR_SITE], ['Map', HR_MAPS], ['Reel', HR_REEL], ['Jobs', HR_CHANNEL]] },
  { id: 'solar', name: 'RAM Green Energy', sector: 'Solar energy', icon: 'sun', where: 'Sri Lanka',
    role: 'Commercial Director', text: 'Solar pumping, hybrid and off-grid systems.' },
  { id: 'hikayat', name: 'Hikayat Al Sahra', sector: 'Business setup & travel', icon: 'plane', where: 'Deira, Dubai',
    role: 'Director', text: 'Trade licences, visas, Emirates ID, attestation and PRO services.' },
]

const steps = [
  ['Book a call', 'WhatsApp or call. I reply within 24 hours.'],
  ['Shortlist & visit', 'Projects matched to your budget and plan.'],
  ['Book & transfer', 'Booking, title deed and RERA paperwork done.'],
]

const topics = ['Buy a home', 'Invest off-plan', 'Commercial', 'Sell or rent', 'Manpower', 'Company setup']

const bizCards = [
  { src: 'card-sai.webp', w: 1050, h: 294, name: 'SAI Properties' },
  { src: 'card-hikayat.webp', w: 1280, h: 364, name: 'Hikayat Al Sahra' },
]

function saveContact() {
  const v = `BEGIN:VCARD\nVERSION:3.0\nFN:K. Vaikunthan\nORG:SAI Properties FZ-LLC\nTITLE:Managing Director\nTEL;TYPE=WORK:${PHONE_UAE}\nTEL;TYPE=CELL:${PHONE_LK}\nEMAIL:${EMAIL}\nEMAIL:${EMAIL_SAI}\nURL:https://www.vaikunthan.com/\nEND:VCARD`
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' }))
  a.download = 'Vaikunthan.vcf'
  a.click()
}

/* =====================================================================
   ICONS
   ===================================================================== */
const P = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M12 21s-7-7.6-7-12a7 7 0 0114 0c0 4.4-7 12-7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5',
  wa: 'M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-3.9-1zM9 8.5c0 3 2.5 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z',
  fb: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6',
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  building: 'M4 21V5l8-3v19M12 8h8v13M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2M2 21h20',
  chart: 'M3 21h18M6 17V10M11 17V5M16 17v-7M21 17v-4',
  key: 'M15 7a4 4 0 11-4 4M11 11l-8 8 2 2 2-2 2 2 2-2-2-2 4-4',
  handshake: 'M2 11l4-4 4 2 3-2 4 1 5 3M2 11l6 6 2-1 2 2 2-1 2 1 6-6M9 13l3 3',
  doc: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8',
  shield: 'M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6zM9 12l2 2 4-4',
  users: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3a4 4 0 010 8M18 15c2.5.5 4 2.5 4 6',
  tools: 'M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  sun: 'M12 7a5 5 0 100 10 5 5 0 000-10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  plane: 'M10 14L3 11l1.5-1.5 7 1L16 6a2 2 0 013 3l-4.5 4.5 1 7L14 22l-3-7z',
  save: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  x: 'M6 6l12 12M18 6L6 18',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  zoom: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5M11 8v6M8 11h6',
  sound: 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 010 6M19 6a8 8 0 010 12',
  mute: 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6',
}
const Icon = ({ n, s = 20, w = 1.8 }) => (
  <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>
)
const Mark = () => <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z" fill="currentColor" /></svg>

/* =====================================================================
   SMALL PIECES
   ===================================================================== */
function Split({ text, as: Tag = 'span', className = '', reveal = false, step = 26 }) {
  let i = 0
  return (
    <Tag className={`split ${className}`} aria-label={text} data-reveal={reveal ? '' : undefined}>
      {text.split(' ').map((w, wi) => (
        <span className="sw" key={wi} aria-hidden="true">
          {[...w].map((c, ci) => <span className="sc" key={ci} style={{ '--d': `${i++ * step}ms` }}><span>{c}</span></span>)}
        </span>
      ))}
    </Tag>
  )
}
const Eyebrow = ({ children }) => <p className="eyebrow" data-reveal><Mark />{children}</p>

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(() => (reduced() ? to : 0))
  useEffect(() => {
    if (reduced()) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), dur = 1800
      const f = t => { const p = Math.min((t - t0) / dur, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(f) }
      raf = requestAnimationFrame(f)
    }, { threshold: 0.5 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <b ref={ref} className="cu">{n}{suffix}</b>
}

function ArrowBtn({ children, onClick, href, dark, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag className={`pill-btn ${dark ? 'dark' : ''}`} onClick={onClick} href={href} {...rest}>
      {children}<span className="pb-ic"><Icon n="arrow" s={15} w={2.2} /></span>
    </Tag>
  )
}

function Socials({ className = '' }) {
  return (
    <div className={`soc ${className}`}>
      <a href={FB} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon n="fb" s={16} /></a>
      <a href={wa(PHONE_UAE)} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon n="wa" s={16} /></a>
      <a href={`mailto:${EMAIL}`} aria-label="Email"><Icon n="mail" s={16} /></a>
      <a href={SAI_MAPS} target="_blank" rel="noreferrer" aria-label="Office on Google Maps"><Icon n="pin" s={16} /></a>
    </div>
  )
}

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t) }, [])
  return now
}
const timeIn = (zone, now) => new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(now)

/* =====================================================================
   PRELOADER  (once per visit)
   ===================================================================== */
function Preloader() {
  const [state, setState] = useState(() => {
    try { return reduced() || sessionStorage.getItem('kv-seen') ? 'gone' : 'on' } catch { return 'gone' }
  })
  useEffect(() => {
    if (state !== 'on') return
    try { sessionStorage.setItem('kv-seen', '1') } catch { /* private mode */ }
    const t1 = setTimeout(() => setState('out'), 1400)
    const t2 = setTimeout(() => setState('gone'), 2300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [state])
  if (state === 'gone') return null
  return (
    <div className={`loader ${state}`} aria-hidden="true">
      <div className="ld-in"><span className="ld-mark">KV</span><span className="ld-name">K. Vaikunthan</span><span className="ld-bar"><i /></span></div>
    </div>
  )
}

/* =====================================================================
   HEADER
   ===================================================================== */
function Header({ active }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const go = id => scrollToId(id)
  return (
    <>
      <header className={`hdr ${solid ? 'solid' : ''}`}>
        <div className="wrap hdr-in">
          <a className="brand" href="#home" onClick={e => { e.preventDefault(); go('home') }}>
            <span className="brand-mk">KV</span>
            <span className="brand-tx"><b>K. Vaikunthan</b><small>Real estate advisor</small></span>
          </a>
          <nav className="pnav" aria-label="Sections">
            {nav.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={e => { e.preventDefault(); go(id) }}>{l}</a>)}
          </nav>
          <a className="hdr-cta" href={wa(PHONE_UAE, HELLO)} target="_blank" rel="noreferrer"><i />Let&rsquo;s talk</a>
        </div>
      </header>
      {/* phones and tablets: app-style bar at the bottom instead of a top menu */}
      <nav className="tabbar" aria-label="Sections" style={{ '--ix': Math.max(0, nav.findIndex(([id]) => id === active)) }}>
        <i className="tb-pill" aria-hidden="true" />
        {nav.map(([id, l]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'location' : undefined} onClick={e => { e.preventDefault(); go(id) }}>
            <i><Icon n={navIcon[id]} s={21} w={1.7} /></i><span>{l}</span>
          </a>
        ))}
      </nav>
    </>
  )
}

/* =====================================================================
   HERO  (cream stage, bronze rings behind the portrait, dark name panel)
   ===================================================================== */
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)
function Rings() {
  // Three stacked layers so the two rotating rings turn on the GPU
  // instead of repainting the portrait under them every frame.
  return (
    <div className="hx-rings" aria-hidden="true">
      <svg className="r-l" viewBox="0 0 600 600">
        <circle className="r-out" cx="300" cy="300" r="292" />
        <g className="r-ticks">{TICKS.map(a => <line key={a} x1="300" y1={a % 30 ? 92 : 84} x2="300" y2="100" transform={`rotate(${a} 300 300)`} />)}</g>
        <circle className="r-in" cx="300" cy="300" r="190" />
      </svg>
      <div className="r-l r-spin"><svg className="r-l" viewBox="0 0 600 600">
        <circle className="r-dash" cx="300" cy="300" r="262" />
        <path className="r-arc" d="M300 38A262 262 0 0 1 538 190" />
        <path className="r-arc" d="M300 562A262 262 0 0 1 62 410" />
      </svg></div>
      <div className="r-l r-rev"><svg className="r-l" viewBox="0 0 600 600">
        <defs><path id="ringText" d="M300 300m-232 0a232 232 0 1 1 464 0a232 232 0 1 1-464 0" /></defs>
        <text className="r-txt"><textPath href="#ringText">SAI PROPERTIES FZ-LLC · DUBAI · SRI LANKA · INVEST SMART · LIVE BETTER ·</textPath></text>
      </svg></div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
      <div className="hx-rail" aria-hidden="true"><i /><span>25.2048° N, 55.2708° E</span><i /></div>
      {/* phones: app-style top bar (avatar, name, WhatsApp); desktop uses the header */}
      <div className="hx-appbar">
        <a className="hx-ab-id" href="#about" onClick={e => { e.preventDefault(); scrollToId('about') }}>
          <span className="hx-ab-av"><img src={img('person.webp')} alt="" width="949" height="760" /></span>
          <span><b>K. Vaikunthan</b><small>SAI Properties FZ-LLC &middot; Dubai</small></span>
        </a>
        <a className="hx-ab-wa" href={wa(PHONE_UAE, HELLO)} target="_blank" rel="noreferrer" aria-label="WhatsApp K. Vaikunthan"><Icon n="wa" s={20} /></a>
      </div>
      <div className="wrap hx-in">
        <div className="hx-txt">
          <p className="hx-kick"><i />Dubai real estate advisor</p>
          <h1 className="hx-h1">
            <span className="ln gold hx-nm"><span>K. Vaikunthan</span></span>{' '}
            <span className="ln"><span>Your key to Dubai&rsquo;s</span></span>{' '}
            <span className="ln"><span>finest addresses.</span></span>
          </h1>
          <i className="hx-rule" aria-hidden="true" />
          <p className="hx-sub">Off-plan and ready homes from Azizi, Danube, Object 1 and Zoya, chosen for your budget.</p>
          <div className="hx-cta">
            <a className="hx-proj" href="#projects" onClick={e => { e.preventDefault(); scrollToId('projects') }}>
              <span className="hx-proj-ic" aria-hidden="true"><i className="hx-proj-ring" /><Icon n="arrow" s={20} w={1.8} /></span>
              <span className="hx-proj-tx"><b>View projects</b><small>29 launches across Dubai</small></span>
            </a>
          </div>
        </div>
      </div>
      <div className="hx-stage" aria-hidden="true">
        <div className="hx-pt">
          <Rings />
          <div className="hx-pt-in">
            <i className="hx-disc" />
            <img className="hx-person" src={img('person.webp')} alt="" width="949" height="760" fetchpriority="high" />
          </div>
        </div>
      </div>
      <aside className="hx-panel">
        <svg className="hx-circuit" viewBox="0 0 320 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path pathLength="1" d="M0 140H120L150 170H320" /><circle cx="150" cy="170" r="3" />
          <path pathLength="1" d="M320 250H220L190 280V420" /><circle cx="190" cy="420" r="3" />
          <path pathLength="1" d="M0 640H80L110 610H250L280 640H320" /><circle cx="110" cy="610" r="3" />
          <path pathLength="1" d="M260 900V760L230 730H160" /><circle cx="160" cy="730" r="3" />
        </svg>
        <span className="hx-dots" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} style={{ '--i': i }} />)}</span>
        <div className="hx-id">
          <p className="hx-name">K. Vaikunthan</p>
          <p className="hx-role">Managing Director<br />&amp; business connector</p>
          <p className="hx-co">SAI Properties FZ-LLC</p>
          <p className="hx-sig" aria-hidden="true">Vaikunthan</p>
        </div>
        <div className="hx-panel-low">
          <a href={`tel:${digits(PHONE_UAE)}`}><Icon n="phone" s={15} />{PHONE_UAE}</a>
          <Socials />
        </div>
      </aside>
    </section>
  )
}

/* =====================================================================
   ABOUT  (award ceremony photos in a circle grid + lightbox)
   ===================================================================== */
function Lightbox({ pics, at, onClose, onMove }) {
  useEffect(() => {
    lenis?.stop()
    const k = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onMove(1); if (e.key === 'ArrowLeft') onMove(-1) }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); lenis?.start() }
  }, [onClose, onMove])
  const [src, alt] = pics[at]
  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={alt}>
      <div className="lb-bg" onClick={onClose} />
      <figure className="lb-fig" key={at}><img src={sai(src)} alt={alt} /><figcaption>{alt}<span>{at + 1} / {pics.length}</span></figcaption></figure>
      <button className="lb-btn prev" onClick={() => onMove(-1)} aria-label="Previous photo"><Icon n="left" s={20} w={2.2} /></button>
      <button className="lb-btn next" onClick={() => onMove(1)} aria-label="Next photo"><Icon n="right" s={20} w={2.2} /></button>
      <button className="lb-close" onClick={onClose} aria-label="Close" autoFocus><Icon n="x" s={20} w={2.2} /></button>
    </div>,
    document.body
  )
}

function AwardGrid() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const move = useCallback(d => setOpen(o => (o + d + awardPics.length) % awardPics.length), [])
  return (
    <figure className="awg" data-reveal>
      <span className="awg-yr" aria-hidden="true">'25</span>
      <div className="awg-circle">
        {awardPics.map(([src, alt, pos], i) => (
          <button key={src} className={`awg-t t${i}`} onClick={() => setOpen(i)} aria-label={`View photo: ${alt}`} style={{ '--i': i }}>
            <img src={sai(src)} alt="" loading="lazy" style={{ objectPosition: pos }} />
            <span className="awg-zoom" aria-hidden="true"><Icon n="arrow" s={17} w={2.2} /></span>
          </button>
        ))}
      </div>
      <figcaption className="awg-cap">
        <b>Azizi Channel<br />Partnership<br />Award</b>
        <span>Accepted by K. Vaikunthan for SAI Properties, Dubai.</span>
      </figcaption>
      {open !== null && <Lightbox pics={awardPics} at={open} onClose={close} onMove={move} />}
    </figure>
  )
}

function About() {
  return (
    <section id="about" className="about">
      <div className="wrap about-in">
        <div className="about-txt">
          <Eyebrow>About</Eyebrow>
          <Split as="h2" text="Experts in Dubai property" reveal />
          <p data-reveal>SAI Properties FZ-LLC helps buyers find new launches and ready homes across the UAE, from first viewing to title deed.</p>
          <blockquote className="quote" data-reveal>
            <span className="q-mark" aria-hidden="true">“</span>
            <div><p>Invest smart. Live better.</p><span className="sig">K. Vaikunthan</span></div>
          </blockquote>
          <div className="pillars">
            {pillars.map(([t, d, ic], i) => (
              <div key={t} className="pillar" data-reveal style={{ '--i': i }}>
                <span className="pl-ic"><Icon n={ic} s={20} /></span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
        <AwardGrid />
      </div>
    </section>
  )
}

/* =====================================================================
   STATS  (award-night film plays on its own)
   ===================================================================== */
function AutoVideo({ vref, bg, ...rest }) {
  const own = useRef(null)
  const ref = vref || own
  useEffect(() => {
    const v = ref.current
    if (reduced()) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [ref])
  return <video ref={ref} muted loop playsInline preload="metadata" aria-hidden={bg || undefined} controls={!bg && reduced()} {...rest} />
}

function Stats() {
  const film = useRef(null)
  const [sound, setSound] = useState(false)
  const toggle = () => {
    const v = film.current
    v.muted = !v.muted
    if (!v.muted) v.play().catch(() => {})
    setSound(!v.muted)
  }
  return (
    <section className="stats-sec" aria-label="At a glance">
      <div className="wrap">
        <div className="stats-box" data-reveal>
          <AutoVideo bg className="sb-bg" src={sai('sai-azizi-award-evening.mp4')} poster={sai('azizi-award-evening-poster-478.webp')} />
          <div className="sb-main">
            <div className="sb-grid">
              {stats.map(([n, s, l], i) => <div key={l} className="stat" data-reveal style={{ '--i': i }}><CountUp to={n} suffix={s} /><span>{l}</span></div>)}
            </div>
            <div className="sb-low" data-reveal>
              <p>Authorised channel partner for Azizi, Danube, Object 1 and Zoya.</p>
              <ArrowBtn onClick={() => scrollToId('projects')}>Browse projects</ArrowBtn>
            </div>
          </div>
          <figure className="sb-film" data-reveal>
            <AutoVideo vref={film} src={sai('sai-azizi-award-highlights.mp4')} poster={sai('azizi-award-highlights-poster-576.webp')} aria-label="Azizi award night highlights" />
            <figcaption><span className="live"><i />Award night</span>
              <button onClick={toggle} aria-pressed={sound}><Icon n={sound ? 'sound' : 'mute'} s={16} w={2} />{sound ? 'Sound on' : 'Sound off'}</button>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

/* =====================================================================
   SERVICES (carousel, detail panel rises on hover)
   ===================================================================== */
function Services() {
  const track = useRef(null)
  const [edge, setEdge] = useState([true, false])
  const update = () => { const t = track.current; if (t) setEdge([t.scrollLeft < 10, t.scrollLeft + t.clientWidth > t.scrollWidth - 10]) }
  const move = d => { const t = track.current; const c = t.querySelector('.svc'); t.scrollBy({ left: d * (c.offsetWidth + 20), behavior: reduced() ? 'auto' : 'smooth' }) }
  useEffect(() => {
    const t = track.current
    let down = false, x0 = 0, s0 = 0, moved = false
    const dn = e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = t.scrollLeft; t.classList.add('drag') }
    const mv = e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; t.scrollLeft = s0 - dx }
    const up = () => { down = false; t.classList.remove('drag') }
    const clk = e => { if (moved) { e.preventDefault(); e.stopPropagation() } }
    t.addEventListener('pointerdown', dn); window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); t.addEventListener('click', clk, true)
    return () => { t.removeEventListener('pointerdown', dn); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); t.removeEventListener('click', clk, true) }
  }, [])
  return (
    <section id="services" className="services">
      <div className="wrap">
        <div className="sec-top">
          <div><Eyebrow>What I offer</Eyebrow><Split as="h2" text="Real estate services" reveal /></div>
          <div className="arrows">
            <button onClick={() => move(-1)} disabled={edge[0]} aria-label="Previous services"><Icon n="left" s={16} w={2.2} /></button>
            <button onClick={() => move(1)} disabled={edge[1]} aria-label="Next services"><Icon n="right" s={16} w={2.2} /></button>
          </div>
        </div>
        <div className="svc-track" ref={track} onScroll={update}>
          {services.map(([t, d, more, pic, ic], i) => (
            <a key={t} className="svc" data-reveal style={{ '--i': i }} href={wa(PHONE_UAE, `Hello Mr. Vaikunthan, I'm interested in: ${t}.`)} target="_blank" rel="noreferrer">
              <img src={sai(pic)} alt="" loading="lazy" draggable="false" />
              <span className="svc-ic"><Icon n={ic} s={22} /></span>
              <span className="svc-tx">
                <b>{t}</b><small>{d}</small>
                <span className="svc-more"><span>
                  <em>About this service</em>
                  <span className="svc-detail">{more}</span>
                  <span className="svc-cta">Enquire on WhatsApp<Icon n="arrow" s={14} w={2.2} /></span>
                </span></span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* =====================================================================
   PARTNERS
   ===================================================================== */
function Partners() {
  const row = [...developers, ...developers, ...developers].map((d, i) => <span key={i} className={`dv dv${developers.indexOf(d)}`}>{d}</span>)
  return (
    <section className="partners" aria-label="Authorised channel partner for Azizi, Danube, Object 1 and Zoya">
      <div className="wrap partners-in">
        <p className="pt-lead">Authorised partner for</p>
        <div className="pt-mq" aria-hidden="true"><div className="pt-track">{row}{row}</div></div>
      </div>
    </section>
  )
}

/* =====================================================================
   PROJECTS  (coverflow: one project in focus, neighbours at the sides)
   ===================================================================== */
const SLOT = { 0: 'c0', '-1': 'l1', 1: 'r1', '-2': 'l2', 2: 'r2' }
function Projects() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? projects : projects.filter(p => p.dev === tab)
  const n = list.length
  const [cur, setCur] = useState(0)
  const [hold, setHold] = useState(false)
  const [seen, setSeen] = useState(false)
  const stage = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 })
    io.observe(stage.current.parentNode)
    return () => io.disconnect()
  }, [])
  useEffect(() => { setCur(0) }, [tab])
  useEffect(() => {
    if (reduced() || hold || !seen || n < 2) return
    const t = setInterval(() => { if (!document.hidden) setCur(c => (c + 1) % n) }, 4800)
    return () => clearInterval(t)
  }, [hold, seen, n, cur])
  const go = d => setCur(c => (c + d + n) % n)
  const c = cur % n
  const slot = i => { let o = i - c; if (o > n / 2) o -= n; if (o < -n / 2) o += n; return SLOT[o] || (o < 0 ? 'lh' : 'rh') }
  useEffect(() => {
    const s = stage.current
    let x0 = null
    const dn = e => { x0 = e.clientX }
    const up = e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1) }
    s.addEventListener('pointerdown', dn); s.addEventListener('pointerup', up)
    return () => { s.removeEventListener('pointerdown', dn); s.removeEventListener('pointerup', up) }
  })
  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <div className="sec-top">
          <div><Eyebrow>Featured projects</Eyebrow><Split as="h2" text="New launches & ready homes" reveal /></div>
          <div className="tabs" role="tablist" aria-label="Filter by developer">
            {['All', ...developers].map(d => <button key={d} role="tab" aria-selected={tab === d} className={tab === d ? 'on' : ''} onClick={() => setTab(d)}>{d}</button>)}
          </div>
        </div>
        <div className="cf-panel" data-reveal onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="cf-stage" ref={stage} role="region" aria-roledescription="carousel" aria-label="Featured projects" key={tab}
            onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
            {list.map((p, i) => {
              const s = slot(i), on = s === 'c0'
              return (
                <article key={p.name} className={`cf ${s}`} aria-hidden={!on} onClick={on ? undefined : () => setCur(i)} aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${p.name}`}>
                  <div className="cf-img"><img src={sai(p.pic)} alt={on ? `${p.name}, ${p.area}` : ''} loading="lazy" draggable="false" /></div>
                  <div className="cf-tx">
                    <span className="cf-dev">{p.dev}</span>
                    <h3>{p.name}</h3>
                    <p className="cf-area"><Icon n="pin" s={14} />{p.area}</p>
                    <span className={`pj-st ${p.status === 'Ready' ? 'ready' : ''}`}>{p.status}</span>
                    <p className="cf-price">{p.price ? <><small>From</small>{p.price}</> : <small>Price on request</small>}</p>
                    <a className="btn-dark" tabIndex={on ? 0 : -1} href={wa(PHONE_UAE, `Hello Mr. Vaikunthan, please send me details for ${p.name} (${p.area}).`)} target="_blank" rel="noreferrer"><Icon n="wa" s={17} />Get details</a>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="cf-bar">
            <button className="cf-arrow" onClick={() => go(-1)} disabled={n < 2} aria-label="Previous project"><Icon n="left" s={16} w={2.2} /></button>
            <div className="cf-dots">{list.map((p, i) => <button key={p.name} className={i === c ? 'on' : ''} onClick={() => setCur(i)} aria-label={`Show ${p.name}`} aria-current={i === c} />)}</div>
            <button className="cf-arrow" onClick={() => go(1)} disabled={n < 2} aria-label="Next project"><Icon n="right" s={16} w={2.2} /></button>
          </div>
        </div>
        <div className="pj-more" data-reveal><ArrowBtn dark href={SAI_SITE} target="_blank" rel="noreferrer">See all 29 projects</ArrowBtn></div>
      </div>
    </section>
  )
}

/* =====================================================================
   VENTURES (bento cards)
   ===================================================================== */
function Ventures() {
  return (
    <section id="ventures" className="ventures">
      <div className="wrap">
        <div className="sec-top">
          <div><Eyebrow>Beyond property</Eyebrow><Split as="h2" text="Five companies, one connector" reveal /></div>
          <p className="sec-note" data-reveal>Dubai and Sri Lanka</p>
        </div>
        <div className="ven-grid">
          {ventures.map((v, i) => (
            <article key={v.id} className={`ven ${i === 0 ? 'big' : ''}`} data-reveal style={{ '--i': i }} onPointerMove={trackPointer}>
              {i === 0 && <img className="ven-bg" src={sai('hero-villas.webp')} alt="" loading="lazy" />}
              <div className="ven-top">
                <span className="ven-ic"><Icon n={v.icon} s={22} /></span>
                <span className="ven-where"><Icon n="pin" s={13} />{v.where}</span>
              </div>
              <div className="ven-body">
                <small>{v.sector}</small>
                <h3>{v.name}</h3>
                <p className="ven-role">{v.role}</p>
                <p className="ven-text">{v.text}</p>
                {v.links && <div className="ven-links">{v.links.map(([t, h]) => <a key={h} href={h} target="_blank" rel="noreferrer">{t}</a>)}</div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* =====================================================================
   PROCESS
   ===================================================================== */
function Process() {
  return (
    <section className="process" aria-label="How it works">
      <div className="wrap">
        <div className="pr-head"><Eyebrow>How it works</Eyebrow><Split as="h2" text="Three steps to your new address" reveal /></div>
        <ol className="steps" data-reveal>
          {steps.map(([t, d], i) => (
            <li key={t} style={{ '--i': i }}><span className="st-n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </div>
      <div className="floor" aria-hidden="true"><div className="floor-grid" /></div>
    </section>
  )
}

/* =====================================================================
   CONTACT
   ===================================================================== */
function WaveName() {
  return (
    <svg className="wave-name" viewBox="0 0 1200 230" role="img" aria-label="Vaikunthan">
      <defs>
        <clipPath id="nameClip">
          <text x="600" y="186" textAnchor="middle" textLength="1140" lengthAdjust="spacingAndGlyphs" className="wn-text">Vaikunthan</text>
        </clipPath>
        <linearGradient id="seaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2B482" /><stop offset=".5" stopColor="#B9855A" /><stop offset="1" stopColor="#6E4A2C" />
        </linearGradient>
      </defs>
      <g clipPath="url(#nameClip)">
        <rect width="1200" height="230" fill="#EDE3D5" />
        <g className="wn-level">
          <path className="wn-w2" d="M0 104Q150 78 300 104T600 104T900 104T1200 104T1500 104T1800 104T2100 104T2400 104V260H0Z" fill="#EBCB9F" />
          <path className="wn-w1" d="M0 116Q150 92 300 116T600 116T900 116T1200 116T1500 116T1800 116T2100 116T2400 116V260H0Z" fill="url(#seaFill)" />
        </g>
      </g>
    </svg>
  )
}

function Enquiry() {
  const [topic, setTopic] = useState('')
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState(false)
  const send = e => {
    e.preventDefault()
    if (!topic) { setErr(true); return }
    const text = ['Hello Mr. Vaikunthan,', name.trim() ? `My name is ${name.trim()}.` : '', `I'd like to talk about: ${topic}.`, msg.trim()].filter(Boolean).join('\n')
    window.open(wa(PHONE_UAE, text), '_blank', 'noopener')
  }
  return (
    <form className="enq" onSubmit={send} noValidate data-reveal>
      <h3>Send an enquiry</h3>
      <p className="enq-note">Opens in WhatsApp, ready to send.</p>
      <fieldset>
        <legend>Topic</legend>
        <div className="chips">
          {topics.map(t => (
            <label key={t} className={topic === t ? 'on' : ''}>
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => { setTopic(t); setErr(false) }} />{t}
            </label>
          ))}
        </div>
        {err && <p className="enq-err" role="alert">Choose a topic first.</p>}
      </fieldset>
      <div className="fld-row">
        <label className="fld"><span>Name (optional)</span><input value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>
        <label className="fld"><span>Message (optional)</span><input value={msg} onChange={e => setMsg(e.target.value)} placeholder="e.g. 2-bed in JVC" /></label>
      </div>
      <button className="send" type="submit"><Icon n="wa" s={18} />Open in WhatsApp</button>
    </form>
  )
}

function FlipCard({ src, w, h, name, delay = 0 }) {
  const [back, setBack] = useState(false)
  const ref = useRef(null)
  const faceW = Math.round(w * 0.4667)
  useEffect(() => {
    if (reduced()) return
    let t1, t2
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      t1 = setTimeout(() => setBack(true), 700 + delay)
      t2 = setTimeout(() => setBack(false), 2600 + delay)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(t1); clearTimeout(t2) }
  }, [delay])
  const tilt = e => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    ref.current.style.setProperty('--rx', `${(y - 0.5) * -12}deg`)
    ref.current.style.setProperty('--ry', `${(x - 0.5) * 16}deg`)
    ref.current.style.setProperty('--gx', `${x * 100}%`)
    ref.current.style.setProperty('--gy', `${y * 100}%`)
    ref.current.classList.add('lit')
  }
  const reset = () => { ref.current.style.setProperty('--rx', '0deg'); ref.current.style.setProperty('--ry', '0deg'); ref.current.classList.remove('lit') }
  return (
    <figure className="bcard">
      <button ref={ref} className={`flip ${back ? 'back' : ''}`} style={{ aspectRatio: `${faceW} / ${h}` }}
        onClick={() => setBack(b => !b)} onPointerMove={tilt} onPointerLeave={reset}
        aria-label={`${name} business card, showing the ${back ? 'back' : 'front'}. Press to turn it over.`}>
        <span className="flip-in"><span className="flip-turn">
          <span className="face front"><img src={img(src)} alt="" loading="lazy" /><i className="glare" /></span>
          <span className="face rear"><img src={img(src)} alt="" loading="lazy" /><i className="glare" /></span>
        </span></span>
      </button>
      <figcaption>{name}<span>Tap to turn</span></figcaption>
    </figure>
  )
}

/* His own visiting card: flips by itself when it comes into view */
const VC = f => img('visiting-card/vaikunthan-card-modern-' + f + '.png')
function MyCard() {
  const [back, setBack] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (reduced()) return
    let t
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t)
      if (e.isIntersecting) t = setInterval(() => setBack(b => !b), 3600)
    }, { threshold: 0.5 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(t) }
  }, [])
  return (
    <div className="mycard" data-reveal>
      <div className="mc-txt">
        <Eyebrow>My visiting card</Eyebrow>
        <h3>Keep my card</h3>
        <p>Scan the QR code on the front to save my number in one tap.</p>
        <div className="mc-cta">
          <button className="btn-dark" onClick={saveContact}><Icon n="save" s={17} />Save contact</button>
          <a className="btn-light" href="/visiting-card/">Print files</a>
        </div>
      </div>
      <button ref={ref} className={`mc-flip ${back ? 'back' : ''}`} onClick={() => setBack(b => !b)} aria-label={`K. Vaikunthan visiting card, showing the ${back ? 'back' : 'front'}. Press to turn it over.`}>
        <span className="mc-turn">
          <span className="mc-face"><img src={VC('front')} alt="" loading="lazy" /></span>
          <span className="mc-face rear"><img src={VC('back')} alt="" loading="lazy" /></span>
        </span>
      </button>
    </div>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="ct-head">
          <Eyebrow>Get in touch</Eyebrow>
          <WaveName />
        </div>
        <div className="ct-main">
          <Enquiry />
          <div className="ct-side">
            <a className="ct-line" href={`tel:${digits(PHONE_UAE)}`} data-reveal><span className="cl-ic"><Icon n="phone" s={18} /></span><span><small>Dubai office</small>{PHONE_UAE}</span></a>
            <a className="ct-line" href={wa(PHONE_LK)} target="_blank" rel="noreferrer" data-reveal style={{ '--i': 1 }}><span className="cl-ic"><Icon n="wa" s={18} /></span><span><small>WhatsApp, Sri Lanka</small>{PHONE_LK}</span></a>
            <a className="ct-line" href={`mailto:${EMAIL}`} data-reveal style={{ '--i': 2 }}><span className="cl-ic"><Icon n="mail" s={18} /></span><span><small>Email</small>{EMAIL}</span></a>
            <div className="offices" data-reveal style={{ '--i': 3 }}>
              <a href={SAI_MAPS} target="_blank" rel="noreferrer"><b>SAI Properties office</b>{SAI_OFFICE}</a>
              <a href={DEIRA_MAPS} target="_blank" rel="noreferrer"><b>Deira office</b>{DEIRA_OFFICE}</a>
            </div>
          </div>
        </div>
        <MyCard />
        <div className="ct-bcards">
          {bizCards.map((c, i) => <div key={c.src} data-reveal style={{ '--i': i }}><FlipCard {...c} delay={i * 450} /></div>)}
        </div>
      </div>
    </section>
  )
}

/* =====================================================================
   FOOTER  (beach: moving sea, foam washing onto sand)
   ===================================================================== */
/* Footer banner card: photo revealed through a rough brush edge that keeps moving */
function brushEdge(seed, vertical) {
  let s = seed
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
  const pts = []
  const N = 30
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const spike = rnd() < 0.22 ? (rnd() - 0.5) * 0.16 : 0
    const edge = 0.1 + Math.sin(t * Math.PI * 3 + seed) * 0.025 + (rnd() - 0.5) * 0.06 + spike
    pts.push(vertical ? [t, 1 - edge] : [edge, 1 - t])
  }
  const f = n => n.toFixed(3)
  return vertical
    ? `M0 0H1V${f(pts[N][1])}${pts.slice().reverse().map(([x, y]) => `L${f(x)} ${f(y)}`).join('')}Z`
    : `M${f(pts[N][0])} 0H1V1H${f(pts[0][0])}${pts.map(([x, y]) => `L${f(x)} ${f(y)}`).join('')}Z`
}
const EDGE_H = [brushEdge(7, false), brushEdge(19, false), brushEdge(31, false)]
const EDGE_V = [brushEdge(7, true), brushEdge(19, true), brushEdge(31, true)]

function FooterCard() {
  const still = reduced()
  const clip = (id, d) => (
    <clipPath id={id} clipPathUnits="objectBoundingBox">
      <path d={d[0]}>{!still && <animate attributeName="d" dur="9s" repeatCount="indefinite" values={`${d[0]};${d[1]};${d[2]};${d[0]}`} calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1" />}</path>
    </clipPath>
  )
  return (
    <div className="wrap fcard-wrap">
      <div className="fcard" data-reveal>
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}><defs>{clip('brushH', EDGE_H)}{clip('brushV', EDGE_V)}</defs></svg>
        <div className="fc-txt">
          <p className="fc-brand"><span>KV</span>SAI Properties FZ-LLC</p>
          <h2 className="fc-h"><span>Your Dubai home</span><b>starts here</b></h2>
          <a className="hx-btn" href={wa(PHONE_UAE, HELLO)} target="_blank" rel="noreferrer"><Icon n="wa" s={16} />Book a call</a>
          <div className="fc-low"><Socials /><a className="fc-web" href={SAI_SITE} target="_blank" rel="noreferrer">saipropertiesfzllc.com</a></div>
        </div>
        <div className="fc-art" aria-hidden="true">
          <div className="fc-img"><img src={sai('hero-sky.webp')} alt="" loading="lazy" /></div>
          <span className="fc-splat">{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <i key={i} style={{ '--i': i }} />)}</span>
          <span className="fc-tag"><b>29</b>projects in Dubai</span>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  const now = useNow()
  return (
    <footer className="foot">
      <FooterCard />
      <div className="foot-body">
        <div className="foot-sky" aria-hidden="true">
          <i className="fs-cloud c1" /><i className="fs-cloud c2" />
          <img className="fs-img" src={img('sai/footer-skyline.webp')} alt="" width="1200" height="320" loading="lazy" decoding="async" />
          <i className="fs-top" /><i className="fs-haze" />
        </div>
        <div className="wrap foot-in">
          <div className="f-brand">
            <a className="brand" href="#home" onClick={e => { e.preventDefault(); scrollToId('home') }}><span className="brand-mk">KV</span><span className="brand-tx"><b>Vaikunthan</b><small>SAI Properties FZ-LLC</small></span></a>
            <p>Connecting Dubai and Sri Lanka.</p>
            <Socials />
          </div>
          <div className="f-col">
            <h4>Pages</h4>
            {nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollToId(id) }}>{l}</a>)}
          </div>
          <div className="f-col">
            <h4>Companies</h4>
            <a href={SAI_SITE} target="_blank" rel="noreferrer">SAI Properties</a>
            <a href={TECHVILL_SITE} target="_blank" rel="noreferrer">Techvill</a>
            <a href={HR_SITE} target="_blank" rel="noreferrer">AM TO PM HR</a>
            <a href="/visiting-card/">Visiting card</a>
          </div>
          <div className="f-col f-time">
            <h4>Local time</h4>
            <p><span>Dubai</span><b>{timeIn('Asia/Dubai', now)}</b></p>
            <p><span>Sri Lanka</span><b>{timeIn('Asia/Colombo', now)}</b></p>
          </div>
        </div>
        <div className="wrap foot-low"><span>© 2026 K. Vaikunthan</span><span>Project photos courtesy of the developers</span></div>
      </div>
    </footer>
  )
}

/* =====================================================================
   APP
   ===================================================================== */
export default function App() {
  const [active, setActive] = useState('home')
  useEffect(() => initFx(), [])
  useEffect(() => {
    const f = () => {
      let cur = 'home'
      nav.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id })
      setActive(cur)
    }
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <div className="site">
      <Preloader />
      <div className="progress" aria-hidden="true" />
      <Header active={active} />
      <main>
        <Hero />
        <About />
        <Stats />
        <Services />
        <Partners />
        <Projects />
        <Ventures />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
