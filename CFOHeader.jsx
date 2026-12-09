const DS = window.CONNECTDesignSystem_5db3c8 || {}
const RawIcon = DS.Icon
const Icon = RawIcon

/* CONNECT CFOHeader — "Main Headers / Usage=CFO Branded" (figma node 12227:87342).
   64px white bar, 1px #E2E2E2 border: 64px sidebar toggle cell, org logo + org name /
   location, then Help and the account avatar. Geometry transcribed from the .fig. */

const CSS = `
.cn-cfo{font-family:var(--font-sans);display:flex;flex-direction:row;align-items:center;box-sizing:border-box;position:relative;z-index:3;height:64px;background:#FFFFFF;border:1px solid #E2E2E2;color:#202020}
.cn-cfo__sidebar{width:64px;flex-shrink:0;align-self:stretch;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;border:1px solid #E2E2E2;appearance:none;background:none;cursor:pointer;color:#202020}
.cn-cfo__sidebar:hover{background:#F7F7F7}
@media (min-width:1024px){.cn-cfo__sidebar{display:none}}
.cn-cfo__sidebar:focus-visible{outline:2px solid var(--connect-focus);outline-offset:-2px}
.cn-cfo__sbico{width:40px;height:40px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.cn-cfo__main{flex-grow:1;align-self:stretch;display:flex;flex-direction:row;align-items:center;gap:16px;padding:12px 16px;box-sizing:border-box;min-width:0}
.cn-cfo__left{flex-grow:1;align-self:stretch;display:flex;flex-direction:row;align-items:center;gap:8px;min-width:0}
.cn-cfo__logo{width:40px;height:40px;flex-shrink:0;border-radius:4px;overflow:hidden;background:#FFBD26;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:500;line-height:20px;color:#202020}
.cn-cfo__logo img{width:100%;height:100%;object-fit:contain;display:block}
.cn-cfo__org{flex-grow:1;align-self:stretch;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;min-width:0}
.cn-cfo__name{align-self:stretch;font-size:16px;font-weight:600;line-height:24px;color:#202020;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
@media (max-width:767px){.cn-cfo__name{font-size:15px;line-height:20px}}
.cn-cfo__loc{align-self:stretch;font-size:10px;font-weight:500;line-height:16px;color:#4A4A4A;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cn-cfo__right{flex-shrink:0;align-self:stretch;display:flex;flex-direction:row;align-items:center;justify-content:flex-end;gap:12px}
.cn-cfo__help{align-self:stretch;display:flex;flex-direction:row;align-items:center;justify-content:flex-end;gap:4px;padding:8px 4px;box-sizing:border-box;appearance:none;background:none;border:none;cursor:pointer;font-family:var(--font-sans);font-size:12px;font-weight:500;line-height:16px;text-align:right;white-space:nowrap;color:#4A4A4A;text-decoration:none}
.cn-cfo__help:hover{color:#202020}
.cn-cfo__help:focus-visible{outline:2px solid var(--connect-focus);outline-offset:2px;border-radius:2px}
.cn-cfo__help span{display:inline-flex;color:#878787}
.cn-cfo__help:hover span{color:#4A4A4A}
.cn-cfo__ava{width:40px;height:40px;flex-shrink:0;border-radius:50%;overflow:hidden;background:#878787;display:flex;align-items:center;justify-content:center;color:#FFFFFF;appearance:none;border:none;padding:0;cursor:pointer}
.cn-cfo__ava img{width:100%;height:100%;object-fit:cover;display:block}
.cn-cfo__ava:focus-visible{outline:2px solid var(--connect-focus);outline-offset:2px}
.cn-cfo__pop{position:relative;display:inline-flex}
.cn-cfo__menu{position:absolute;top:calc(100% + 14px);right:0;min-width:232px;background:#FFFFFF;color:#202020;border-radius:8px;box-shadow:0 4px 20px rgba(0,0,0,.22);padding:8px 0;z-index:4;display:flex;flex-direction:column}
.cn-cfo__menu::before{content:'';position:absolute;top:-7px;right:14px;width:14px;height:14px;background:#FFFFFF;transform:rotate(45deg);border-radius:2px}
.cn-cfo__uhead{display:flex;flex-direction:column;padding:8px 20px 10px;min-width:0}
.cn-cfo__uname{font-size:14px;font-weight:600;line-height:20px;color:#202020;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cn-cfo__umail{font-size:12px;font-weight:500;line-height:16px;color:#4A4A4A;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cn-cfo__rule{height:1px;background:#E2E2E2;margin:8px 0}
.cn-cfo__item{appearance:none;background:none;border:none;text-align:left;cursor:pointer;display:flex;align-items:center;gap:12px;font-family:var(--font-sans);font-size:14px;font-weight:500;line-height:24px;color:#202020;text-decoration:none;padding:8px 20px;white-space:nowrap}
.cn-cfo__item:hover{background:#F7F7F7;color:var(--connect-primary)}
.cn-cfo__item>span:first-child{flex:0 0 auto;display:inline-flex;color:#878787}
.cn-cfo__item:hover>span:first-child{color:var(--connect-primary)}
.cn-cfo__item:focus-visible{outline:2px solid var(--connect-focus);outline-offset:-2px}
.cn-cfo__mask{flex-shrink:0;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:12px;background:#F0F0F0;color:#4A4A4A;font-size:11px;font-weight:600;line-height:16px;white-space:nowrap}
@media (max-width:767px){.cn-cfo__mask span:last-child{display:none}.cn-cfo__mask{padding:0 6px}}
.cn-cfo__sw{margin-left:auto;position:relative;flex:0 0 auto;width:34px;height:20px;border-radius:10px;background:#C7C7C7;transition:background .2s ease}
.cn-cfo__sw[data-on="1"]{background:var(--connect-primary,#006DCC)}
.cn-cfo__sw::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#FFFFFF;transition:transform .2s ease}
.cn-cfo__sw[data-on="1"]::after{transform:translateX(14px)}
.cn-cfo__note{padding:0 20px 8px;max-width:248px;font-size:11px;font-weight:400;line-height:16px;color:#878787;white-space:normal}
`
let injected = false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

const DEFAULT_USER_MENU = [
  { id: 'profile', icon: 'BadgeTwoTone', label: 'My profile', href: 'Profile Dashboard.dc.html' },
  { id: 'orgs', icon: 'AccountBalance', label: 'My organizations', href: 'CFO-My Organizations.dc.html' },
  { id: 'd1', divider: true },
  { id: 'signout', icon: 'LockOpenOutlined', label: 'Sign out' },
]

function CFOHeader({
  org = { name: '{Org Name}', location: '{City, Country}', initials: 'ON' },
  showLocation = true,
  showSidebarButton = true,
  onSidebarClick,
  help = { label: 'Help', href: '#' },
  user,
  userMenu = DEFAULT_USER_MENU,
  onUserClick,
  className = '',
  ...rest
}) {
  useCSS()
  const HelpTag = help && help.href ? 'a' : 'button'
  const [open, setOpen] = React.useState(false)
  const privacy = (window.CFO && window.CFO.privacy) || null
  const [masked, setMasked] = React.useState(privacy ? privacy.on : false)
  React.useEffect(() => (privacy ? privacy.subscribe(setMasked) : undefined), [privacy])
  const popRef = React.useRef(null)
  React.useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (popRef.current && !popRef.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])
  const items = userMenu && userMenu.length ? userMenu : null
  const avatar = (
    <button className="cn-cfo__ava" aria-label="Account" aria-haspopup={items ? 'menu' : undefined}
      aria-expanded={items ? open : undefined}
      onClick={(e) => { if (onUserClick) onUserClick(e); if (items) setOpen(o => !o) }}>
      {user && user.avatar
        ? <img src={user.avatar} alt={user.name || 'Account'} />
        : <Icon name="AccountCircleSharp" size={20} customColor="currentColor" />}
    </button>
  )
  return (
    <header className={['cn-cfo', className].filter(Boolean).join(' ')} {...rest}>
      {showSidebarButton && (
        <button className="cn-cfo__sidebar" aria-label="Toggle sidebar" onClick={onSidebarClick}>
          <span className="cn-cfo__sbico"><Icon name="MenuSharp" size={20} customColor="currentColor" /></span>
        </button>
      )}
      <div className="cn-cfo__main">
        <div className="cn-cfo__left">
          <div className="cn-cfo__logo" aria-hidden={!!org.logo} style={{ background: org.logo ? 'transparent' : (org.color || undefined) }}>
            {org.logo ? <img src={org.logo} alt={org.name || ''} /> : (org.initials || '')}
          </div>
          <div className="cn-cfo__org">
            <div className="cn-cfo__name">{org.name}</div>
            {showLocation && org.location && <div className="cn-cfo__loc">{org.location}</div>}
          </div>
          {masked && (
            <span className="cn-cfo__mask" title="Names and emails are hidden in this session">
              <Icon name="VisibilityOff" size={14} customColor="currentColor" />
              <span>Personal data masked</span>
            </span>
          )}
        </div>
        <div className="cn-cfo__right">
          {help && (
            <HelpTag className="cn-cfo__help" href={help.href} onClick={help.action}>
              <span><Icon name="HelpCenterRounded" size={20} customColor="currentColor" /></span>
              {help.label !== null && (help.label || 'Help')}
            </HelpTag>
          )}
          {items ? (
            <span className="cn-cfo__pop" ref={popRef}>
              {avatar}
              {open && (
                <div className="cn-cfo__menu" role="menu">
                  {user && (user.name || user.email) && (
                    <>
                      <div className="cn-cfo__uhead">
                        {user.name && <span className="cn-cfo__uname">{privacy ? privacy.name(user.name) : user.name}</span>}
                        {user.email && <span className="cn-cfo__umail">{privacy ? privacy.email(user.email) : user.email}</span>}
                      </div>
                      <div className="cn-cfo__rule" />
                    </>
                  )}
                  {privacy && (
                    <>
                      <button type="button" className="cn-cfo__item" role="menuitemcheckbox" aria-checked={masked}
                        onClick={() => privacy.toggle()}>
                        <span><Icon name={masked ? 'VisibilityOff' : 'Visibility'} size={20} customColor="currentColor" /></span>
                        <span>Mask personal data</span>
                        <span className="cn-cfo__sw" data-on={masked ? '1' : '0'} />
                      </button>
                      <div className="cn-cfo__note">Hides names and emails while you present. Only you, in this session.</div>
                      <div className="cn-cfo__rule" />
                    </>
                  )}
                  {items.map((it, i) => it.divider
                    ? <div className="cn-cfo__rule" key={it.id || i} />
                    : React.createElement(it.href ? 'a' : 'button', {
                        key: it.id || i, className: 'cn-cfo__item', role: 'menuitem', href: it.href,
                        onClick: (e) => { if (it.action) it.action(e); setOpen(false) },
                      }, <span key="i"><Icon name={it.icon || 'ChevronRightRounded'} variant="outlined" size={20} customColor="currentColor" /></span>, <span key="l">{it.label}</span>))}
                </div>
              )}
            </span>
          ) : avatar}
        </div>
      </div>
    </header>
  )
}

window.CFOHeader = CFOHeader
