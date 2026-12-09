const DS = window.CONNECTDesignSystem_5db3c8 || {}
const { Button, Icon } = DS

/* CONNECT CFOConfirmDialog — small confirmation modal: title with a close (X), a text, and two buttons.
   Used for "Unsaved changes" and for confirming destructive actions such as deleting an email.
   onClose = X / click outside (stay where you are), onCancel = left button, onConfirm = right button. */
function CFOConfirmDialog({ open, title, text, cancelLabel = 'Cancel', confirmLabel = 'Confirm', tone = 'primary', onClose, onCancel, onConfirm }) {
  React.useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape' && onClose) onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div onMouseDown={(e) => { if (e.target === e.currentTarget && onClose) onClose() }}
      style={{ position: 'fixed', inset: 0, zIndex: 120, background: 'rgba(32,32,32,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'Montserrat, sans-serif' }}>
      <div role="dialog" aria-modal="true" aria-label={title} style={{ boxSizing: 'border-box', width: 420, maxWidth: '100%', padding: 24, background: '#FFFFFF', borderRadius: 8, boxShadow: '0 8px 24px rgba(32,32,32,.2)', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <span style={{ flex: '1 1 auto', fontSize: 18, fontWeight: 600, lineHeight: '26px', color: '#202020' }}>{title}</span>
          <button type="button" onClick={onClose} aria-label="Close" style={{ flexShrink: 0, width: 32, height: 32, border: 'none', borderRadius: 4, background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" size={24} customColor="#202020" />
          </button>
        </div>
        <span style={{ fontSize: 14, fontWeight: 400, lineHeight: '24px', color: '#202020', textWrap: 'pretty' }}>{text}</span>
        <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end', paddingTop: 8 }}>
          <Button variant="outlined" muted onClick={onCancel}>{cancelLabel}</Button>
          {tone === 'danger' ? (
            <button type="button" onClick={onConfirm}
              style={{ height: 40, padding: '0 20px', border: 'none', borderRadius: 4, background: '#D83527', color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '20px', cursor: 'pointer' }}>{confirmLabel}</button>
          ) : (
            <Button variant="contained" onClick={onConfirm}>{confirmLabel}</Button>
          )}
        </div>
      </div>
    </div>
  )
}

window.CFOConfirmDialog = CFOConfirmDialog
