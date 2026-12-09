/* CONNECT Notification — inline notification block (NOT a toast).
   Transcribed from the design system's components/feedback/Notification.jsx;
   the bound _ds bundle predates that component, so it is mounted locally.
   Icon comes from the bundle's global namespace. */

const CSS = `
.cn-note{font-family:var(--font-sans);display:flex;flex-direction:row;gap:8px;align-items:center;width:100%;box-sizing:border-box;padding:8px;border-radius:4px;background:var(--_bg);box-shadow:inset 0 0 0 1px var(--_bd)}
.cn-note__icon{display:flex;flex-shrink:0;width:16px;height:16px;color:var(--_ic)}
.cn-note__main{display:flex;flex-direction:column;gap:4px;align-items:flex-start;flex:1;min-width:0;align-self:stretch}
.cn-note__text{margin:0;align-self:stretch;font-weight:400;font-size:12px;line-height:16px;color:var(--grey-dark,#4A4A4A);text-wrap:pretty}
.cn-note__text--solo{flex:1;min-width:0;align-self:center}
.cn-note__actions{display:flex;flex-direction:row;gap:8px;align-items:center;flex-shrink:0}
.cn-note__action{font-family:inherit;font-weight:500;font-size:12px;line-height:16px;background:none;border:0;padding:0;cursor:pointer;white-space:nowrap}
.cn-note__action--muted{color:var(--grey-muted,#6E6E6E);text-decoration:none}
.cn-note__action--muted:hover{text-decoration:underline}
.cn-note__action--accent{color:var(--connect-primary,#006DCC);text-decoration:underline}
.cn-note__action--accent:hover{color:var(--connect-primary-dark,#00589E)}
.cn-note__close{flex-shrink:0;width:28px;height:28px;padding:4px;display:flex;align-items:flex-start;background:none;border:0;cursor:pointer;color:var(--grey-dark,#4A4A4A);border-radius:4px}
.cn-note__close:hover{background:rgba(0,0,0,.06)}
`;
let injected = false;
function useCSS() {
  if (!injected && typeof document !== 'undefined') {
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
    injected = true;
  }
}

const TONES = {
  warning: { bg: '#FFF4EA', bd: '#FFC28C', ic: '#EB6E00' },
  info: { bg: '#EAF7FB', bd: '#94DEF7', ic: '#009BD1' },
};
/* Registry names available in the bound bundle (no *Amber / InfoOutlined entries). */
const ICON_NAMES = { warning: 'Warning', info: 'Info' };

function Notification(props) {
  const { severity = 'warning', children, actions = [], onClose, className = '', ...rest } = props;
  useCSS();
  const Icon = (window.CONNECTDesignSystem_5db3c8 || {}).Icon;
  const t = TONES[severity] || TONES.warning;
  const list = Array.isArray(actions) ? actions : [];
  return (
    <div className={['cn-note', className].filter(Boolean).join(' ')} role="status" style={{ '--_bg': t.bg, '--_bd': t.bd, '--_ic': t.ic }} {...rest}>
      <span className="cn-note__icon" aria-hidden="true">
        {Icon ? <Icon name={ICON_NAMES[severity] || ICON_NAMES.warning} size={16} color="currentColor" /> : null}
      </span>
      {list.length > 0 ? (
        <div className="cn-note__main">
          <p className="cn-note__text">{children}</p>
          <div className="cn-note__actions">
            {list.map((a, i) => (
              <button key={i} type="button" onClick={a.onClick} className={'cn-note__action cn-note__action--' + (a.tone === 'accent' ? 'accent' : 'muted')}>{a.label}</button>
            ))}
          </div>
        </div>
      ) : (
        <p className="cn-note__text cn-note__text--solo">{children}</p>
      )}
      {onClose && (
        <button type="button" className="cn-note__close" onClick={onClose} aria-label="Dismiss notification">
          {Icon ? <Icon name="CloseOutlined" size={20} color="currentColor" /> : null}
        </button>
      )}
    </div>
  );
}

module.exports = { Notification };
