import { useState } from 'react'
import { PROFILE, PHONE_LK, PHONE_UAE, EMAIL, LINKS } from './config.js'

// Icons on a 24px grid. Line icons follow the Lucide set (one stroke weight,
// round caps); WhatsApp and Facebook use their real logo shapes, filled.
const LINE = {
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
  pin: <><path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  save: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></>,
  share: <><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="m16 6-4-4-4 4" /><path d="M12 2v13" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" /></>,
  home: <><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>,
  insta: <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" /></>,
  in: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  right: <path d="m9 18 6-6-6-6" />,
  check: <path d="M20 6 9 17l-5-5" />,
}
const BRAND = {
  wa: 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.41Z',
  fb: 'M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.4 0 .96.04 1.47.1.38.04.76.1 1.14.2v3.32a8.6 8.6 0 0 0-.65-.03 26.8 26.8 0 0 0-.73-.01c-.71 0-1.26.1-1.68.31a1.7 1.7 0 0 0-.68.62c-.26.42-.37 1-.37 1.75v1.3h3.92l-.39 2.1-.29 1.57h-3.24v8.24C19.4 23.24 24 18.18 24 12.04c0-6.63-5.37-12-12-12S0 5.42 0 12.04c0 5.63 3.87 10.35 9.1 11.65Z',
}
const Icon = ({ n, s = 20, w = 1.75 }) => BRAND[n]
  ? <svg viewBox="0 0 24 24" width={Math.round(s * .9)} height={Math.round(s * .9)} fill="currentColor" aria-hidden="true"><path d={BRAND[n]} /></svg>
  : <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{LINE[n]}</svg>

const digits = p => p.replace(/\D/g, '')
const SAI_OFFICE = 'M06, Office 66, Dynamic Business Center, Hor Al Anz, Dubai'
const SAI_SITE = 'https://saipropertiesfzllc.com/'
const SAI_MAPS = 'https://share.google/HxZVJF4V8UWuej3Zi'
// a profile link still pointing at the network's home page is a placeholder: hide it
const real = u => u && !/^https:\/\/www\.(instagram|linkedin)\.com\/?$/.test(u)

function vcard() {
  return [
    'BEGIN:VCARD', 'VERSION:3.0',
    'N:Vaikunthan;K.;;;', `FN:${PROFILE.name}`,
    'ORG:SAI Properties FZ-LLC', `TITLE:${PROFILE.title}`,
    `TEL;TYPE=CELL:${PHONE_LK}`, `TEL;TYPE=WORK:${PHONE_UAE}`,
    `EMAIL:${EMAIL}`, `URL:${LINKS.portfolio}`,
    'ADR;TYPE=WORK:;;M06\\, Office 66\\, Dynamic Business Center\\, Hor Al Anz;Dubai;;;UAE',
    'ADR;TYPE=WORK:;;Al Arif Shipping Building\\, Office 117\\, Port Saeed;Deira;Dubai;;UAE',
    'END:VCARD',
  ].join('\r\n')
}
function saveContact(done) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([vcard()], { type: 'text/vcard' }))
  a.download = 'K-Vaikunthan.vcf'
  document.body.appendChild(a); a.click(); a.remove()
  done()
}
async function share(done) {
  const data = { title: PROFILE.name, text: `${PROFILE.name}, ${PROFILE.title}, SAI Properties FZ-LLC`, url: location.href }
  try {
    if (navigator.share) await navigator.share(data)
    else { await navigator.clipboard.writeText(data.url); done() }
  } catch { /* the visitor closed the share sheet */ }
}

const quick = [
  { n: 'phone', label: 'Call', href: `tel:+${digits(PHONE_UAE)}` },
  { n: 'wa', label: 'WhatsApp', href: LINKS.whatsapp, ext: true },
  { n: 'mail', label: 'Email', href: `mailto:${EMAIL}` },
  { n: 'pin', label: 'Office', href: SAI_MAPS, ext: true },
]
const details = [
  { n: 'phone', k: 'UAE', v: PHONE_UAE, href: `tel:+${digits(PHONE_UAE)}` },
  { n: 'phone', k: 'Sri Lanka', v: PHONE_LK, href: `tel:+${digits(PHONE_LK)}` },
  { n: 'mail', k: 'Email', v: EMAIL, href: `mailto:${EMAIL}` },
  { n: 'pin', k: 'SAI Properties office', v: SAI_OFFICE, href: SAI_MAPS },
]
const links = [
  { n: 'home', label: 'Portfolio', sub: 'vaikunthan.com', href: LINKS.portfolio },
  { n: 'globe', label: 'SAI Properties', sub: 'saipropertiesfzllc.com', href: SAI_SITE },
  { n: 'fb', label: 'Facebook', sub: 'kvaikunthan', href: LINKS.facebook },
  real(LINKS.instagram) && { n: 'insta', label: 'Instagram', sub: 'Follow', href: LINKS.instagram },
  real(LINKS.linkedin) && { n: 'in', label: 'LinkedIn', sub: 'Connect', href: LINKS.linkedin },
].filter(Boolean)


export default function Card() {
  const [toast, setToast] = useState('')
  const flash = t => { setToast(t); clearTimeout(flash.t); flash.t = setTimeout(() => setToast(''), 2400) }
  let i = 0
  const d = () => ({ '--i': i++ })
  return (
    <main className="kc">
      <section className="kc-top">
        <div className="kc-pt" style={d()}>
          <div className="kc-rings" aria-hidden="true"><i className="r1" /><i className="r2" /></div>
          <div className="kc-disc"><img src="/person.webp" alt={PROFILE.name} width="949" height="760" /></div>
        </div>
        <p className="kc-kick" style={d()}>Dubai real estate advisor</p>
        <h1 className="kc-name" style={d()}>{PROFILE.name}</h1>
        <p className="kc-role" style={d()}>{PROFILE.title}, SAI Properties FZ-LLC</p>
        <p className="kc-tag" style={d()}>Business connector between Dubai and Sri Lanka</p>
      </section>

      <nav className="kc-quick" aria-label="Contact" style={d()}>
        {quick.map(q => (
          <a key={q.label} href={q.href} {...(q.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span><Icon n={q.n} s={23} /></span>{q.label}
          </a>
        ))}
      </nav>

      <div className="kc-main" style={d()}>
        <button type="button" className="kc-save" onClick={() => saveContact(() => flash('Contact file downloaded'))}><Icon n="save" s={20} w={1.9} />Save contact</button>
        <button type="button" className="kc-share" aria-label="Share this card" onClick={() => share(() => flash('Link copied'))}><Icon n="share" s={20} w={1.9} /></button>
      </div>

      <section className="kc-box" style={d()} aria-label="Details">
        {details.map(x => (
          <a key={x.k} href={x.href} {...(x.n === 'pin' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span className="kc-ic"><Icon n={x.n} s={19} /></span>
            <span className="kc-tx"><small>{x.k}</small>{x.v}</span>
          </a>
        ))}
      </section>

      <section className="kc-box kc-links" style={d()} aria-label="Links">
        {links.map(x => (
          <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">
            <span className="kc-ic"><Icon n={x.n} s={19} /></span>
            <span className="kc-tx">{x.label}<small>{x.sub}</small></span>
            <span className="kc-go"><Icon n="right" s={17} w={2} /></span>
          </a>
        ))}
      </section>

      <p className="kc-foot" style={d()}><span className="kc-mk">KV</span>Invest smart. Live better.</p>
      <div className={`kc-toast ${toast ? 'on' : ''}`} role="status" aria-live="polite"><Icon n="check" s={16} />{toast}</div>
    </main>
  )
}
