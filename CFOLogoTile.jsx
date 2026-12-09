const DS = window.CONNECTDesignSystem_5db3c8 || {}
const Icon = DS.Icon

/* CONNECT CFOLogoTile — square logo slot for the organization form: dashed "Add logo" tile when empty,
   the logo with an edit overlay on hover otherwise. Opens the shared CFOLogoModal through onClick. */
const isUrl = (v) => typeof v === 'string' && /^https?:\/\//i.test(v)

function CFOLogoTile({ logo, size = 96, width, height, label = 'Add logo', onClick, showUrl = false, readOnly = false, name = '', gradient = '' }) {
  const w = width || size, h = height || size
  const [hover, setHover] = React.useState(false)
  if (readOnly) {
    const C = window.CFO || {}
    const accent = (C.bannerAccent && C.bannerAccent(gradient)) || '#48BEE7'
    const initials = (C.initialsOf && C.initialsOf(name)) || ''
    return logo ? (
      <img src={logo} alt="Organization logo" style={{ width: w, height: h, flexShrink: 0, borderRadius: 4, display: 'block', objectFit: 'contain' }} />
    ) : (
      <span aria-hidden="true" style={{ width: size, height: size, flexShrink: 0, borderRadius: 4, background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Montserrat, sans-serif', fontSize: Math.round(size / 3), fontWeight: 500, color: '#202020' }}>{initials}</span>
    )
  }
  const base = { width: w, height: h, flexShrink: 0, boxSizing: 'border-box', borderRadius: 4, cursor: 'pointer', position: 'relative', fontFamily: 'Montserrat, sans-serif', padding: 0 }
  const link = showUrl && isUrl(logo) ? (
    <a href={logo} target="_blank" rel="noopener noreferrer" title={logo}
      style={{ maxWidth: '100%', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 400, lineHeight: '20px', color: '#006DCC', textDecoration: 'underline', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{logo}</a>
  ) : null
  const wrap = (node) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start', minWidth: 0, maxWidth: '100%' }}>{node}{link}</div>
  )
  if (!logo) {
    return wrap(
      <button type="button" onClick={onClick} aria-label={label} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={Object.assign({}, base, { border: '1px dashed #4A4A4A', background: hover ? '#F7F7F7' : '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center', justifyContent: 'center', color: '#202020', transition: 'background .2s ease' })}>
        <Icon name="CorporateFare" size={20} muted />
        <span style={{ fontSize: 10, fontWeight: 600, lineHeight: '12px' }}>{label}</span>
      </button>
    )
  }
  return wrap(
    <button type="button" onClick={onClick} aria-label="Edit logo" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}
      style={Object.assign({}, base, { border: 'none', background: 'transparent' })}>
      <img src={logo} alt="Organization logo" style={{ width: '100%', height: '100%', borderRadius: 4, display: 'block', objectFit: 'contain' }} />
      <span style={{ position: 'absolute', inset: 0, borderRadius: 4, background: 'rgba(32,32,32,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hover ? 1 : 0, transition: 'opacity .2s ease' }}>
        <Icon name="Edit" size={20} customColor="#FFFFFF" />
      </span>
    </button>
  )
}

window.CFOLogoTile = CFOLogoTile
