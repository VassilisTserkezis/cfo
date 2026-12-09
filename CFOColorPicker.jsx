const DS = window.CONNECTDesignSystem_5db3c8 || {}

/* CONNECT CFOColorPicker — the "Color: Blue" chip and swatch menu shared by the Overview banner and
   Organization Settings > Branding & Contacts. `value` is a banner gradient from CFO.bannerSwatches. */
function CFOColorPicker({ value, onChange, align = 'right' }) {
  const C = window.CFO || {}
  const swatches = C.bannerSwatches || []
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (!open) return undefined
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])
  const accent = (C.bannerAccent && C.bannerAccent(value)) || '#48BEE7'
  const diag = C.bannerDiag ? C.bannerDiag(value, accent) : accent
  const name = C.bannerName ? C.bannerName(value) : ''
  return (
    <div ref={ref} style={{ position: 'relative', display: 'flex', fontFamily: 'Montserrat, sans-serif' }}>
      <button type="button" onClick={() => setOpen(o => !o)} aria-haspopup="true" aria-expanded={open} title="Background color"
        style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, padding: '8px 16px 8px 8px', background: '#FFFFFF', border: '1px solid ' + (open ? '#878787' : '#E2E2E2'), borderRadius: 8, boxShadow: '0 2px 6px rgba(32,32,32,.08)', cursor: 'pointer', fontFamily: 'inherit' }}>
        <span style={{ width: 24, height: 24, flex: '0 0 auto', borderRadius: 4, border: '1px solid rgba(32,32,32,.10)', background: diag }}></span>
        <span style={{ fontSize: 14, fontWeight: 600, lineHeight: '20px', color: '#202020', textTransform: 'uppercase', letterSpacing: '.04em', whiteSpace: 'nowrap' }}>Color: {name}</span>
      </button>
      {open && (
        <div style={{ position: 'absolute', top: 44, [align === 'left' ? 'left' : 'right']: 0, zIndex: 20, width: 232, boxSizing: 'border-box', padding: 16, background: '#FFFFFF', border: '1px solid #E2E2E2', borderRadius: 8, boxShadow: '0 4px 16px rgba(32,32,32,.12)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 600, lineHeight: '16px', color: '#4A4A4A', textTransform: 'uppercase' }}>Background color</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {swatches.map(sw => {
              const on = value === sw.value
              return (
                <button key={sw.label} type="button" title={sw.label} aria-label={sw.label} aria-pressed={on}
                  onClick={() => { if (onChange) onChange(sw.value); setOpen(false) }}
                  style={{ width: 32, height: 32, padding: 0, boxSizing: 'border-box', borderRadius: 4, cursor: 'pointer', border: on ? '1px solid #006DCC' : '1px solid #E2E2E2', boxShadow: on ? '0 0 0 2px rgba(0,109,204,.25)' : 'none', background: C.bannerDiag ? C.bannerDiag(sw.value, sw.accent) : sw.accent }}></button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

window.CFOColorPicker = CFOColorPicker
