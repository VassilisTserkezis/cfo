/* CONNECT CFOOtpInput — six single-digit boxes, as on the Verify Code page. `value` is the digits typed so far
   (a string); onChange(value) fires on every change. Supports typing, backspace, arrows and pasting a full code. */
function CFOOtpInput({ value = '', length = 6, error = false, autoFocus = true, onChange }) {
  const refs = React.useRef([])
  const digits = Array.from({ length }, (_, i) => value[i] || '')
  React.useEffect(() => { if (autoFocus && refs.current[0]) refs.current[0].focus() }, [])
  const emit = (arr) => { if (onChange) onChange(arr.join('').slice(0, length)) }
  const focus = (i) => { const el = refs.current[Math.max(0, Math.min(length - 1, i))]; if (el) el.focus() }
  const onInput = (i, e) => {
    const v = (e.target.value || '').replace(/[^0-9]/g, '')
    const arr = digits.slice()
    arr[i] = v.slice(-1)
    emit(arr)
    if (v && i < length - 1) focus(i + 1)
  }
  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) { const arr = digits.slice(); arr[i - 1] = ''; emit(arr); focus(i - 1) }
    if (e.key === 'ArrowLeft') focus(i - 1)
    if (e.key === 'ArrowRight') focus(i + 1)
  }
  const onPaste = (e) => {
    const txt = ((e.clipboardData && e.clipboardData.getData('text')) || '').replace(/[^0-9]/g, '').slice(0, length)
    if (!txt) return
    e.preventDefault()
    emit(txt.split(''))
    focus(txt.length >= length ? length - 1 : txt.length)
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: 10, justifyContent: 'center' }}>
      {digits.map((d, i) => (
        <input key={i} ref={(el) => { refs.current[i] = el }} inputMode="numeric" autoComplete="one-time-code" maxLength={1} value={d}
          aria-label={'Digit ' + (i + 1)} onChange={(e) => onInput(i, e)} onKeyDown={(e) => onKeyDown(i, e)} onPaste={onPaste} onFocus={(e) => e.target.select()}
          style={{ width: 48, height: 56, boxSizing: 'border-box', textAlign: 'center', fontFamily: 'Montserrat, sans-serif', fontSize: 22, fontWeight: 600, color: '#202020', border: '1px solid ' + (error ? '#D83527' : '#878787'), borderRadius: 4, outline: 'none', background: '#FFFFFF' }} />
      ))}
    </div>
  )
}

window.CFOOtpInput = CFOOtpInput
