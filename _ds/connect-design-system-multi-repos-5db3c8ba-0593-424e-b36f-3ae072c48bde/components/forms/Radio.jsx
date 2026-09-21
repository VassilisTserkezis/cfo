import React from 'react'

/* CONNECT Radio — MUI radio: greyMedium unchecked, primary blue checked. */

const CSS = `
.cn-radio{font-family:var(--font-sans);display:inline-flex;align-items:center;gap:var(--space-2);cursor:pointer;color:var(--text-primary);font-size:var(--text-default-size);font-weight:var(--fw-medium)}
.cn-radio input{position:absolute;opacity:0;width:0;height:0}
.cn-radio__dot{width:20px;height:20px;border-radius:50%;border:2px solid var(--grey-medium);display:inline-flex;align-items:center;justify-content:center;transition:all var(--dur-fast) var(--ease);flex-shrink:0}
.cn-radio__dot::after{content:'';width:10px;height:10px;border-radius:50%;background:var(--connect-primary);transform:scale(0);transition:transform var(--dur-fast) var(--ease)}
.cn-radio input:checked~.cn-radio__dot{border-color:var(--connect-primary)}
.cn-radio input:checked~.cn-radio__dot::after{transform:scale(1)}
.cn-radio input:focus-visible~.cn-radio__dot{outline:2px solid var(--connect-outline);outline-offset:3px}
.cn-radio--disabled{opacity:.5;cursor:not-allowed}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

let uid=0
export function Radio({ label, disabled = false, id, className = '', ...rest }) {
  useCSS()
  const [autoId] = React.useState(() => id || `cn-radio-${++uid}`)
  return (
    <label htmlFor={autoId} className={['cn-radio', disabled && 'cn-radio--disabled', className].filter(Boolean).join(' ')}>
      <input id={autoId} type="radio" disabled={disabled} {...rest} />
      <span className="cn-radio__dot" aria-hidden="true" />
      {label && <span className="cn-radio__label">{label}</span>}
    </label>
  )
}
