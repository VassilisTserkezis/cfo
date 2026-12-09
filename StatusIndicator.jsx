/* CONNECT StatusIndicator — copied from the design system
   (components/feedback/StatusIndicator.jsx); the only change is reading Icon
   from the loaded bundle namespace instead of an ES import, since this project
   mounts it via <x-import>. */

const Icon = (window.CONNECTDesignSystem_5db3c8 || {}).Icon

const CSS = `
.cn-status{font-family:var(--font-sans);display:inline-flex;flex-direction:row;align-items:center;box-sizing:border-box;height:24px;padding:4px 8px 4px 3px;border-radius:var(--radius-pill);border:1px solid var(--_bd);background:var(--white);white-space:nowrap;transform:scale(0);opacity:0;transition:transform .2s ease,opacity .2s ease}
.cn-status--in{transform:scale(1);opacity:1}
.cn-status__icon{display:inline-flex;flex-shrink:0;color:var(--_ic)}
.cn-status__label{padding:0 8px 0 10px;font-size:12px;font-weight:var(--fw-medium,500);line-height:16px;color:var(--grey-dark)}
.cn-status-anchor{position:relative;display:inline-flex;flex-direction:column;align-items:center;min-width:fit-content}
.cn-status-anchor > .cn-status{position:absolute;bottom:38px;z-index:10}
@media (max-width:600px){.cn-status-anchor{width:100%}.cn-status-anchor > .cn-status{bottom:7px;right:20px}}
`
let injected = false
function useCSS() { if (!injected && typeof document !== 'undefined') { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); injected = true } }

const TONES = {
  success: { bd: 'var(--success-light)', ic: 'var(--success)', icon: 'CheckCircle' },
  info: { bd: 'var(--info-light)', ic: 'var(--info)', icon: 'InfoOutlined' },
  warning: { bd: 'var(--warning-light)', ic: 'var(--warning)', icon: 'WarningAmberOutlined' },
  error: { bd: 'var(--error-light)', ic: 'var(--error)', icon: 'ErrorOutline' },
  neutral: { bd: 'var(--grey-cloud)', ic: 'var(--grey-medium)', icon: 'CheckOutlined' },
}

function StatusIndicator({ open = true, tone = 'success', icon, children, className = '', ...rest }) {
  useCSS()
  const t = TONES[tone] || TONES.success
  return (
    <span className={['cn-status', open && 'cn-status--in', className].filter(Boolean).join(' ')}
      role="alert" aria-live="assertive" aria-atomic="true" aria-hidden={!open}
      style={{ '--_bd': t.bd, '--_ic': t.ic }} {...rest}>
      <span className="cn-status__icon" aria-hidden="true">
        {Icon ? <Icon name={icon || t.icon} size={16} customColor="currentColor" /> : null}
      </span>
      <span className="cn-status__label">{children}</span>
    </span>
  )
}

function StatusIndicatorAnchor({ children, className = '', ...rest }) {
  useCSS()
  return <span className={['cn-status-anchor', className].filter(Boolean).join(' ')} {...rest}>{children}</span>
}

module.exports = { StatusIndicator, StatusIndicatorAnchor }
