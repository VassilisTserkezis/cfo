/* CONNECT CFOOrgPreview — the "Appearance" strip: how the organization appears in the banner and the top
   header (logo or initials, name, banner color). `children` renders at the right, e.g. the color picker. */
function CFOOrgPreview({ name, logo, gradient, country = '', description = 'The logo, name and color shown in your banner and top header.', children }) {
  const C = window.CFO || {}
  const accent = (C.bannerAccent && C.bannerAccent(gradient)) || '#48BEE7'
  const initials = (C.initialsOf && C.initialsOf(name)) || ''
  const trimmed = (name || '').trim()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, fontFamily: 'Montserrat, sans-serif' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 16, fontWeight: 600, lineHeight: '24px', color: '#202020' }}>Appearance</span>
        {description ? <span style={{ fontSize: 14, fontWeight: 400, lineHeight: '22px', color: '#4A4A4A', maxWidth: 640, textWrap: 'pretty' }}>{description}</span> : null}
      </div>
      <div style={{ boxSizing: 'border-box', background: gradient || 'linear-gradient(90deg,#E6F6FC 0%,#BFE8F7 100%)', borderRadius: 4, padding: 8, display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 12, alignItems: 'center', minHeight: 56 }}>
        <div style={{ flex: '1 1 160px', minWidth: 0, display: 'flex', flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          {logo ? (
            <img src={logo} alt="" style={{ width: 40, height: 40, flexShrink: 0, borderRadius: 4, objectFit: 'contain', display: 'block', background: 'transparent' }} />
          ) : (
            <span aria-hidden="true" style={{ width: 40, height: 40, flexShrink: 0, borderRadius: 4, background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 500, lineHeight: '24px', color: '#202020' }}>{initials}</span>
          )}
          <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            <span style={{ minWidth: 0, fontSize: 16, fontWeight: 400, lineHeight: '24px', color: trimmed ? '#202020' : '#4A4A4A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{trimmed || '{Org Name}'}</span>
            {country ? <span style={{ minWidth: 0, fontSize: 14, fontWeight: 400, lineHeight: '20px', color: '#4A4A4A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{country}</span> : null}
          </div>
        </div>
        <div style={{ flexShrink: 0, marginLeft: 'auto' }}>{children}</div>
      </div>
    </div>
  )
}

window.CFOOrgPreview = CFOOrgPreview
