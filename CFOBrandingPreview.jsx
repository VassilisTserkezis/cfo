/* CONNECT CFOBrandingPreview — the two previews shown next to the organization settings:
   CFOHeaderPreview    how the organization appears in the top header of CONNECT for Organizations
   CFOPlatformBannerPreview  the "Access Provided By …" bar shown at the top of platforms (AXP sites) */
function CFOHeaderPreview({ name, country, logo, color }) {
  const C = window.CFO || {}
  const initials = (C.initialsOf && C.initialsOf(name)) || ''
  const trimmed = (name || '').trim()
  return (
    <div style={{ boxSizing: 'border-box', height: 64, padding: '12px 16px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8, background: '#FFFFFF', border: '1px solid #E2E2E2', borderRadius: 4, fontFamily: 'Montserrat, sans-serif', minWidth: 0 }}>
      <div style={{ width: 40, height: 40, flexShrink: 0, borderRadius: 4, overflow: 'hidden', background: logo ? 'transparent' : (color || '#FFBD26'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 500, lineHeight: '20px', color: '#202020' }}>
        {logo ? <img src={logo} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} /> : initials}
      </div>
      <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span style={{ fontSize: 16, fontWeight: 600, lineHeight: '24px', color: trimmed ? '#202020' : '#4A4A4A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{trimmed || '{Org Name}'}</span>
        {country ? <span style={{ fontSize: 10, fontWeight: 500, lineHeight: '16px', color: '#4A4A4A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{country}</span> : null}
      </div>
    </div>
  )
}

function CFOPlatformBannerPreview({ on = true, text = '', logoMode = 'none', squareLogo = null, wideLogo = null, url = '' }) {
  if (!on) {
    return (
      <div style={{ boxSizing: 'border-box', minHeight: 40, padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #878787', borderRadius: 4, background: '#FFFFFF', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 400, lineHeight: '20px', color: '#4A4A4A', textAlign: 'center' }}>
        The banner is turned off. Platforms won’t show it.
      </div>
    )
  }
  const logo = logoMode === 'square' ? squareLogo : (logoMode === 'wide' ? wideLogo : null)
  const linked = !!(url && url.trim())
  const label = (text || '').trim() || '{Org Name}'
  const content = (
    <span style={{ display: 'inline-flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 10, minWidth: 0, maxWidth: '100%' }}>
      {logo ? <img src={logo} alt="" style={{ maxHeight: logoMode === 'wide' ? 28 : 24, maxWidth: 120, objectFit: 'contain', display: 'block' }} /> : null}
      <span style={{ fontStyle: 'italic', fontSize: 14, lineHeight: '20px', color: '#333333', textDecoration: linked ? 'underline' : 'none', textUnderlineOffset: 2 }}>Access Provided By {label}</span>
    </span>
  )
  return (
    <div style={{ boxSizing: 'border-box', minHeight: 36, padding: '6px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#E8E8E8', borderRadius: 4, fontFamily: 'Montserrat, sans-serif', textAlign: 'center', overflow: 'hidden' }} title={linked ? 'Links to ' + url : undefined}>
      {content}
    </div>
  )
}

window.CFOHeaderPreview = CFOHeaderPreview
window.CFOPlatformBannerPreview = CFOPlatformBannerPreview
