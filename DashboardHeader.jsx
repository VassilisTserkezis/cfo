const DS = window.CONNECTDesignSystem_5db3c8 || {}
const Logo = DS.Logo, Avatar = DS.Avatar, Icon = DS.Icon

/* CONNECT DashboardHeader — the dark navy product bar: menu button + logo left,
   help menu + user avatar right. Ported from connect-components
   organisms/dashboardElements/DashboardHeader (props/behavior) with the product's dark chrome. */

const CSS = `
.cn-dhead{font-family:var(--font-sans);flex:0 0 auto;position:relative;z-index:3;height:56px;padding:0 24px;background:var(--connect-dark-blue);color:var(--text-on-dark);box-sizing:border-box}
.cn-dhead__inner{max-width:1440px;width:100%;height:100%;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
.cn-dhead__left,.cn-dhead__right{display:flex;align-items:center;gap:16px}
.cn-dhead__icobtn{appearance:none;background:none;border:none;padding:0;cursor:pointer;color:var(--text-on-dark);display:inline-flex;align-items:center;justify-content:center;opacity:.92}
.cn-dhead__icobtn:hover{opacity:1}
.cn-dhead__icobtn:focus-visible{outline:2px solid var(--connect-focus);outline-offset:3px}
.cn-dhead__help{width:24px;height:24px;border:1px solid rgba(255,255,255,.7);border-radius:2px;font-family:var(--font-sans);font-size:13px;font-weight:var(--fw-semibold);line-height:1}
.cn-dhead__help:hover{border-color:var(--white);background:rgba(255,255,255,.12)}
.cn-dhead__pop{position:relative;display:inline-flex}
.cn-dhead__menu{position:absolute;top:calc(100% + 14px);right:0;min-width:196px;background:var(--white);color:var(--text-primary);border-radius:8px;box-shadow:0 4px 20px rgba(0,0,0,.22);padding:8px 0;z-index:4;display:flex;flex-direction:column}
.cn-dhead__menu::before{content:'';position:absolute;top:-7px;right:14px;width:14px;height:14px;background:var(--white);transform:rotate(45deg);border-radius:2px}
.cn-dhead__menu--help{width:296px}
.cn-dhead__item{appearance:none;background:none;border:none;text-align:left;cursor:pointer;display:flex;align-items:flex-start;gap:12px;font-family:var(--font-sans);font-size:var(--text-default-size);line-height:24px;color:var(--text-primary);text-decoration:none;padding:8px 20px;white-space:nowrap}
.cn-dhead__item:hover{background:var(--grey-xlight);color:var(--connect-primary)}
.cn-dhead__item>span:first-child{flex:0 0 auto;display:inline-flex;color:var(--grey-muted);margin-top:2px}
.cn-dhead__item:hover>span:first-child{color:var(--connect-primary)}
.cn-dhead__sub{display:block;font-size:var(--text-small-size,14px);color:var(--grey-muted);line-height:20px}
.cn-dhead__secttl{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--grey-muted);padding:10px 20px 6px;white-space:nowrap}
.cn-dhead__rule{height:1px;background:var(--grey-cloud);margin:8px 0}
.cn-dhead__avabtn{appearance:none;background:none;border:none;padding:0;cursor:pointer;border-radius:50%;display:inline-flex}
.cn-dhead__avabtn:focus-visible{outline:2px solid var(--connect-focus);outline-offset:3px}
`
let injected = false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

const Burger = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>)
const SignOut = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 17v-2H4V9h6V7l-7 5 7 5zm3-14h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6v-2h6V5h-6V3z"/></svg>)

const DEFAULT_HELP = { sections: [
  { label: '{Customer Name}', items: [
    { id: 'support', icon: 'support', label: 'Customer Support', href: '#' },
    { id: 'email', icon: 'alternate_email', label: 'Email Address', sublabel: '{publisher@domain.com}', copy: '{publisher@domain.com}' },
  ] },
  { label: 'CONNECT info', items: [
    { id: 'whatsnew', icon: 'announcement', label: "What's new", href: '#' },
    { id: 'help', icon: 'help_outline', label: 'CONNECT help', href: '#' },
    { id: 'about', icon: 'logo', label: 'About CONNECT', href: '#' },
  ] },
  { label: 'For librarians', items: [
    { id: 'orgs', icon: 'account_balance', label: 'CONNECT for Organizations', href: 'CFO-My Organizations.dc.html' },
  ] },
] }

function Popover({ trigger, label, menuClass = '', children }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])
  return (
    <span className="cn-dhead__pop" ref={ref}>
      {React.cloneElement(trigger, { onClick: () => setOpen(!open), 'aria-expanded': open, 'aria-haspopup': 'menu', 'aria-label': label })}
      {open && <div className={['cn-dhead__menu', menuClass].filter(Boolean).join(' ')} role="menu">{children}</div>}
    </span>
  )
}


function ItemIcon({ name }) {
  if (name === 'logo') return <Logo variant="icon" height={20} />
  return <Icon name={name} variant="outlined" size={20} customColor="currentColor" />
}

function HelpItem({ item }) {
  const Tag = item.href ? 'a' : 'button'
  return (
    <Tag className="cn-dhead__item" role="menuitem" href={item.href} onClick={item.action}
      style={{ whiteSpace: item.sublabel ? 'normal' : 'nowrap' }}>
      <span><ItemIcon name={item.icon} /></span>
      <span>
        {item.label}
        {item.sublabel && (
          <span className="cn-dhead__sub">{item.sublabel}{item.copy && <span style={{ marginLeft: 8, verticalAlign: 'middle', display: 'inline-flex' }}><Icon name="content_copy" variant="outlined" size={16} customColor="currentColor" title="Copy" /></span>}</span>
        )}
      </span>
    </Tag>
  )
}

function DashboardHeader({
  help = DEFAULT_HELP,
  user,
  logout = { label: 'Sign out' },
  homeHref = '/',
  showMenuButton = true,
  onMenuClick,
  className = '',
  ...rest
}) {
  useCSS()
  const sections = help && (help.sections || (help.links ? [{ items: help.links }] : []))
  return (
    <header className={['cn-dhead', className].filter(Boolean).join(' ')} {...rest}>
      <div className="cn-dhead__inner">
      <div className="cn-dhead__left">
        {showMenuButton && <button className="cn-dhead__icobtn" aria-label="Toggle menu" onClick={onMenuClick}><Burger /></button>}
        <a href={homeHref} aria-label="Go back to Homepage" id="backToHome" style={{ display: 'inline-flex' }}><img src="assets/logos/connect-invert-color.svg" alt="CONNECT" height={20} style={{ display: 'block', height: 20, width: 'auto' }} /></a>
      </div>
      <div className="cn-dhead__right">
        {help && (
          <Popover label={help.label || 'Help'} menuClass="cn-dhead__menu--help"
            trigger={<button className="cn-dhead__icobtn cn-dhead__help">?</button>}>
            {sections.map((sec, si) => (
              <React.Fragment key={sec.label || si}>
                {si > 0 && <div className="cn-dhead__rule" />}
                {sec.label && <div className="cn-dhead__secttl">{sec.label}</div>}
                {(sec.items || []).map((it, ii) => <HelpItem key={it.id || ii} item={it} />)}
              </React.Fragment>
            ))}
          </Popover>
        )}
        <Popover label="User menu" trigger={<button className="cn-dhead__avabtn"><Avatar size={28} src={user && user.avatar} name={user && user.name} /></button>}>
          <button className="cn-dhead__item" role="menuitem" onClick={logout.action}><span><SignOut /></span><span>{logout.label || 'Sign out'}</span></button>
        </Popover>
      </div>
      </div>
    </header>
  )
}

window.DashboardHeader = DashboardHeader
