import React from 'react'

/* CONNECT Checkbox — MUI checkbox: greyMedium unchecked, primary blue checked. */

const CSS = `
.cn-check{font-family:var(--font-sans);display:inline-flex;align-items:center;gap:var(--space-2);cursor:pointer;color:var(--text-primary);font-size:var(--text-default-size);font-weight:var(--fw-medium)}
.cn-check input{position:absolute;opacity:0;width:0;height:0}
.cn-check__box{width:20px;height:20px;border-radius:var(--radius-small);border:2px solid var(--grey-medium);display:inline-flex;align-items:center;justify-content:center;color:var(--white);background:transparent;transition:all var(--dur-fast) var(--ease);flex-shrink:0}
.cn-check__box svg{opacity:0;transition:opacity var(--dur-fast) var(--ease)}
.cn-check input:checked~.cn-check__box{background:var(--connect-primary);border-color:var(--connect-primary)}
.cn-check input:checked~.cn-check__box svg{opacity:1}
.cn-check input:focus-visible~.cn-check__box{outline:2px solid var(--connect-outline);outline-offset:3px}
.cn-check--disabled{opacity:.5;cursor:not-allowed}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

let uid=0
export function Checkbox({ label, disabled = false, id, className = '', ...rest }) {
  useCSS()
  const [autoId] = React.useState(() => id || `cn-check-${++uid}`)
  return (
    <label htmlFor={autoId} className={['cn-check', disabled && 'cn-check--disabled', className].filter(Boolean).join(' ')}>
      <input id={autoId} type="checkbox" disabled={disabled} {...rest} />
      <span className="cn-check__box" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 6" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
      {label && <span className="cn-check__label">{label}</span>}
    </label>
  )
}
