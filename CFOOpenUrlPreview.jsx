/* CONNECT CFOOpenUrlButton — the OpenURL button shown for the link resolver.
   With no custom image it shows the default image. When onRemove is given (only for a custom image), an action
   sits at the right of the image so the default can be used again. The default itself can only be replaced. */
const DEFAULT_OPENURL_SVG = "<svg xmlns='http://www.w3.org/2000/svg' width='84' height='24' viewBox='0 0 300 84'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#4F86C6'/><stop offset='1' stop-color='#2B5B9A'/></linearGradient></defs><rect x='3' y='3' width='294' height='78' rx='39' fill='url(#g)' stroke='#9DB8DB' stroke-width='6'/><text x='150' y='55' font-family='Arial,Helvetica,sans-serif' font-size='34' font-weight='700' fill='#FFFFFF' text-anchor='middle'>Open URL</text></svg>"
const DEFAULT_OPENURL_IMAGE = 'data:image/svg+xml;utf8,' + encodeURIComponent(DEFAULT_OPENURL_SVG)

function CFOOpenUrlButton({ image = null, height = 24, onRemove, removeLabel = 'Use default image' }) {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', gap: 16 }}>
      <img src={image || DEFAULT_OPENURL_IMAGE} alt="OpenURL button" style={{ height, width: 'auto', maxWidth: '100%', display: 'block', objectFit: 'contain' }} />
      {onRemove ? (
        <button type="button" onClick={onRemove}
          style={{ padding: '4px 0', border: 'none', background: 'transparent', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '20px', color: '#006DCC', textDecoration: 'underline', textUnderlineOffset: 2, cursor: 'pointer' }}>{removeLabel}</button>
      ) : null}
    </div>
  )
}

window.CFOOpenUrlButton = CFOOpenUrlButton
