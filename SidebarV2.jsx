const DS = window.CONNECTDesignSystem_5db3c8 || {}
const Icon = DS.Icon, Logo = DS.Logo

/* CONNECT Sidebar V2 — restructured CFO rail (Workspace / Services / Administration).
   Same geometry as Sidebar.jsx; only the nav model differs (fed via `sections`).
   288px fixed rail: white menu column (8px side padding), uppercase section titles
   (48px), 56px menu rows with 8px radius, and the CFO logo footer (120px, #FBFBFB).
   Geometry transcribed verbatim from the .fig. */

const CSS = `
.cn-sb2{font-family:var(--font-sans);box-sizing:border-box;display:flex;flex-direction:row;align-items:flex-start;width:288px;min-width:288px;max-width:288px;height:100%;background:#FFFFFF;border:1px solid #E2E2E2;border-top:none;color:#202020;position:relative;z-index:30}
.cn-sb2__col{flex-grow:1;align-self:stretch;min-width:0;display:flex;flex-direction:column;align-items:flex-start}
.cn-sb2__menus{flex-grow:1;align-self:stretch;box-sizing:border-box;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;padding:0 8px;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:#C6C6C6 transparent}
.cn-sb2__menus::-webkit-scrollbar{width:8px}
.cn-sb2__menus::-webkit-scrollbar-thumb{background:#C6C6C6;border-radius:4px}
.cn-sb2__menus::-webkit-scrollbar-track{background:transparent}
.cn-sb2__title{align-self:stretch;flex-shrink:0;box-sizing:border-box;height:48px;display:flex;flex-direction:row;align-items:center;gap:8px;padding:24px 16px 8px}
.cn-sb2__title span{flex-grow:1;font-size:14px;font-weight:400;line-height:16px;color:#4A4A4A;text-transform:uppercase}
.cn-sb2__item{align-self:stretch;flex-shrink:0;box-sizing:border-box;height:56px;border-radius:8px;display:flex;flex-direction:row;align-items:center;gap:24px;padding:16px 24px;appearance:none;background:none;border:none;cursor:pointer;text-align:left;text-decoration:none;font-family:var(--font-sans);color:#202020;transition:background .2s ease,color .2s ease}
.cn-sb2__item:hover{color:#006DCC}
.cn-sb2__item:hover .cn-sb2__tick{opacity:.4}
.cn-sb2__item:focus-visible{outline:2px solid var(--connect-focus);outline-offset:-2px}
.cn-sb2__item--active{background:#F2FBFC;color:#006DCC}
.cn-sb2__item--active .cn-sb2__tick{opacity:1}
.cn-sb2__ico{flex-shrink:0;display:inline-flex;color:currentColor}
.cn-sb2__mid{flex-grow:1;align-self:stretch;min-width:0;display:flex;flex-direction:row;align-items:center;gap:4px}
.cn-sb2__label{flex-shrink:0;align-self:stretch;font-size:14px;font-weight:500;line-height:24px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:currentColor}
.cn-sb2__badge{flex-shrink:0;box-sizing:border-box;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#006DCC;color:#FFFFFF;font-size:10px;font-weight:600;line-height:16px;text-align:center}
.cn-sb2__tick{flex-shrink:0;display:inline-flex;color:#006DCC;opacity:0;transition:opacity .2s ease}
.cn-sb2__foot{align-self:stretch;flex-shrink:0;box-sizing:border-box;position:relative;height:120px;background:#FBFBFB;border:1px solid #F0F0F0;display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 0}
.cn-sb2__mark{box-sizing:border-box;width:196px;height:80px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px;appearance:none;background:none;border:none;cursor:default;font-family:var(--font-sans)}
.cn-sb2__mark--click{cursor:pointer;border-radius:8px}
.cn-sb2__mark--click:focus-visible{outline:2px solid var(--connect-focus);outline-offset:2px}
.cn-sb2__forg{flex-shrink:0;font-size:12px;font-weight:400;font-style:italic;line-height:8px;letter-spacing:1px;white-space:nowrap;color:#4A4A4A}
.cn-sb2__tip{position:absolute;left:24px;bottom:calc(100% + 12px);z-index:40;box-sizing:border-box;width:400px;border-radius:8px;background:#202020;color:#FFFFFF;display:flex;flex-direction:row;align-items:center;gap:16px;padding:16px 20px;box-shadow:0 4px 16px rgba(32,32,32,.24)}
.cn-sb2__tip::after{content:'';position:absolute;left:20px;top:100%;border:8px solid transparent;border-top-color:#202020;border-bottom-width:0}
.cn-sb2__tiptxt{flex-grow:1;min-width:0}
.cn-sb2__tiptl{font-size:14px;font-weight:600;line-height:20px;margin:0 0 4px}
.cn-sb2__tipbd{font-size:14px;font-weight:400;line-height:20px;margin:0;color:#F0F0F0}
.cn-sb2__tipbtn{flex-shrink:0;box-sizing:border-box;appearance:none;padding:8px 16px;border-radius:4px;border:1px solid #FFFFFF;background:#FFFFFF;color:#202020;font-family:var(--font-sans);font-size:14px;font-weight:500;line-height:20px;cursor:pointer}
.cn-sb2__tipbtn:hover{background:#F0F0F0}
`
let injected = false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

function SidebarV2({
  sections = [],
  activeId,
  onSelect,
  footer = 'cfo',
  footerTooltip,
  className = '',
  style,
  ...rest
}) {
  useCSS()
  const [tipOpen, setTipOpen] = React.useState(false)
  return (
    <nav className={['cn-sb2', className].filter(Boolean).join(' ')} style={style} aria-label="Sidebar" {...rest}>
      <div className="cn-sb2__col">
        <div className="cn-sb2__menus">
          {sections.map((section, si) => (
            <React.Fragment key={section.label || si}>
              {section.label && <div className="cn-sb2__title"><span>{section.label}</span></div>}
              {(section.items || []).map(item => {
                const active = item.id != null && item.id === activeId
                const Tag = item.href ? 'a' : 'button'
                return (
                  <Tag
                    key={item.id || item.label}
                    className={['cn-sb2__item', active ? 'cn-sb2__item--active' : ''].filter(Boolean).join(' ')}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={e => { if (onSelect) onSelect(item.id, e) }}
                  >
                    <span className="cn-sb2__ico"><Icon name={item.icon} paths={item.paths} variant="outlined" size={20} customColor="currentColor" /></span>
                    <span className="cn-sb2__mid">
                      <span className="cn-sb2__label">{item.label}</span>
                      {item.badge != null && <span className="cn-sb2__badge">{item.badge}</span>}
                    </span>
                    <span className="cn-sb2__tick"><Icon name="Check" variant="filled" size={16} customColor="currentColor" /></span>
                  </Tag>
                )
              })}
            </React.Fragment>
          ))}
        </div>
        {footer && (
          <div className="cn-sb2__foot">
            {footerTooltip && tipOpen && (
              <div className="cn-sb2__tip" role="dialog">
                <div className="cn-sb2__tiptxt">
                  <p className="cn-sb2__tiptl">{footerTooltip.title}</p>
                  <p className="cn-sb2__tipbd">{footerTooltip.body}</p>
                </div>
                <button className="cn-sb2__tipbtn" onClick={footerTooltip.onAction}>{footerTooltip.action || 'View'}</button>
              </div>
            )}
            {footer === 'cfo' || footer === 'connect' ? (
              <button
                className={['cn-sb2__mark', footerTooltip ? 'cn-sb2__mark--click' : ''].filter(Boolean).join(' ')}
                onClick={footerTooltip ? () => setTipOpen(o => !o) : undefined}
                aria-expanded={footerTooltip ? tipOpen : undefined}
              >
                <Logo tone="grey" height={20} />
                {footer === 'cfo' && <span className="cn-sb2__forg">for Organizations</span>}
              </button>
            ) : footer}
          </div>
        )}
      </div>
    </nav>
  )
}

window.SidebarV2 = SidebarV2
