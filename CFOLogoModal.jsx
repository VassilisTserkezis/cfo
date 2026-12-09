const DS = window.CONNECTDesignSystem_5db3c8 || {}
const { Button, Input, Icon } = DS

/* CONNECT CFOLogoModal — the shared "Edit your logo" dialog used by the Overview banner and by
   Organization Settings > Branding & Contacts. Upload an image, paste an image URL, or remove the logo.
   onChange(value) receives a data URL / URL string, or null when the logo is removed. */
function CFOLogoModal({ open, logo, shape = 'square', onClose, onChange }) {
  const wide = shape === 'wide'
  /* square: SVG, JPEG, GIF, PNG up to 256 × 256 px. rectangular: JPEG, GIF, PNG only (no SVG) up to 200 × 65 px. */
  const requirements = wide ? 'Rectangular image, JPEG, GIF or PNG, up to 200 × 65 px.' : 'Square image, SVG, JPEG, GIF or PNG, up to 256 × 256 px.'
  const accept = wide ? 'image/jpeg,image/gif,image/png' : 'image/svg+xml,image/jpeg,image/gif,image/png'
  const [error, setError] = React.useState('')
  const [url, setUrl] = React.useState('')
  const fileRef = React.useRef(null)
  const isUrl = (v) => typeof v === 'string' && /^https?:\/\//i.test(v)
  /* Reopening the modal on a logo that came from a URL shows that URL in the input again. */
  React.useEffect(() => { setUrl(open && isUrl(logo) ? logo : ''); setError('') }, [open, shape])
  React.useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape' && onClose) onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  const close = () => { if (onClose) onClose() }
  const isSvg = (name) => /\.svg(\?|#|$)/i.test(name || '')
  const applyUrl = () => {
    const v = url.trim()
    if (!v) return
    if (wide && isSvg(v)) { setError('SVG isn’t supported for the rectangular logo. Use a JPEG, GIF or PNG.'); return }
    setError('')
    if (onChange) onChange(v)
    close()
  }
  const onFile = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    const okTypes = wide ? ['image/jpeg', 'image/gif', 'image/png'] : ['image/svg+xml', 'image/jpeg', 'image/gif', 'image/png']
    if (wide && (file.type === 'image/svg+xml' || isSvg(file.name))) { setError('SVG isn’t supported for the rectangular logo. Use a JPEG, GIF or PNG.'); e.target.value = ''; return }
    if (file.type && okTypes.indexOf(file.type) === -1) { setError(wide ? 'Use a JPEG, GIF or PNG file.' : 'Use an SVG, JPEG, GIF or PNG file.'); e.target.value = ''; return }
    setError('')
    const reader = new FileReader()
    reader.onload = () => { if (onChange) onChange(reader.result); close() }
    reader.readAsDataURL(file)
    e.target.value = ''
  }
  const remove = () => { if (onChange) onChange(null); close() }
  const has = !!logo
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(32,32,32,.5)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: 24, overflowY: 'auto', fontFamily: 'Montserrat, sans-serif' }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div role="dialog" aria-modal="true" aria-label={wide ? "Edit your rectangular logo" : "Edit your logo"} style={{ boxSizing: 'border-box', width: 368, maxWidth: '100%', margin: 'auto', maxHeight: '100%', overflowY: 'auto', padding: 32, background: '#FFFFFF', borderRadius: 8, boxShadow: '0 8px 24px rgba(32,32,32,.2)', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'row', gap: 16, alignItems: 'flex-start' }}>
          <span style={{ flex: '1 1 auto', fontSize: 16, fontWeight: 600, lineHeight: '24px', color: '#202020' }}>{wide ? "Edit your rectangular logo" : "Edit your logo"}</span>
          <button type="button" onClick={close} title="Close" aria-label="Close" style={{ flexShrink: 0, width: 32, height: 32, border: 'none', borderRadius: 4, background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#202020' }}>
            <Icon name="Close" size={24} customColor="#202020" />
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 0' }}>
          {has ? (
            <img src={logo} alt="Organization logo" style={{ width: wide ? 240 : 160, height: wide ? 78 : 160, maxWidth: '100%', border: '1px solid #E2E2E2', borderRadius: 8, display: 'block', objectFit: 'contain', background: '#FFFFFF' }} />
          ) : (
            <div style={{ width: wide ? 240 : 160, height: wide ? 78 : 160, maxWidth: '100%', boxSizing: 'border-box', border: '1px dashed #878787', borderRadius: 8, background: '#FBFBFB', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', justifyContent: 'center', color: '#878787' }}>
              <Icon name="CorporateFare" size={32} muted />
              <span style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px' }}>No logo yet</span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 12, fontWeight: 400, lineHeight: '16px', color: '#4A4A4A' }}>{requirements}</span>
          {error ? <span role="alert" style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px', color: '#D83527' }}>{error}</span> : null}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'stretch' }}>
          <input type="file" accept={accept} ref={fileRef} onChange={onFile} style={{ display: 'none' }} />
          <Button variant="contained" fullWidth onClick={() => fileRef.current && fileRef.current.click()}>Upload logo</Button>
          <div style={{ display: 'flex', flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <span style={{ flex: '1 1 auto', height: 1, background: '#E2E2E2' }}></span>
            <span style={{ fontSize: 12, fontWeight: 500, lineHeight: '16px', color: '#878787' }}>or</span>
            <span style={{ flex: '1 1 auto', height: 1, background: '#E2E2E2' }}></span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'stretch' }}>
            <Input id="org-logo-url" label="Image URL" value={url} onChange={(e) => { setUrl(e.target.value); if (error) setError('') }}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); applyUrl() } }} style={{ width: '100%' }} />
            <Button variant="outlined" fullWidth onClick={applyUrl}>Save URL</Button>
          </div>
          {has ? (
            <span role="button" tabIndex={0} onClick={remove} onKeyDown={(e) => { if (e.key === 'Enter') remove() }} style={{ marginTop: 24, alignSelf: 'center', cursor: 'pointer', fontSize: 14, fontWeight: 600, lineHeight: '20px', color: '#006DCC', borderBottom: '1px solid #006DCC' }}>Remove logo</span>
          ) : (
            <span aria-disabled="true" style={{ marginTop: 24, alignSelf: 'center', cursor: 'not-allowed', fontSize: 14, fontWeight: 600, lineHeight: '20px', color: '#878787', opacity: 0.5 }}>Remove logo</span>
          )}
        </div>
      </div>
    </div>
  )
}

window.CFOLogoModal = CFOLogoModal
