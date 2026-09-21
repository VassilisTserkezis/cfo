import React from 'react'

/* CONNECT Switch — MUI switch (Inputs.ts): track greyCloud, thumb greyMedium off,
   thumb primary blue on. */

const CSS = `
.cn-switch{font-family:var(--font-sans);display:inline-flex;align-items:center;gap:var(--space-3);cursor:pointer;color:var(--text-primary);font-size:var(--text-default-size);font-weight:var(--fw-medium)}
.cn-switch input{position:absolute;opacity:0;width:0;height:0}
.cn-switch__track{width:34px;height:14px;border-radius:var(--radius-pill);background:var(--grey-cloud);position:relative;transition:background var(--dur-fast) var(--ease);flex-shrink:0}
.cn-switch__thumb{position:absolute;top:-3px;left:0;width:20px;height:20px;border-radius:50%;background:var(--grey-medium);box-shadow:0 1px 3px rgba(0,0,0,.3);transition:all var(--dur-fast) var(--ease)}
.cn-switch input:checked~.cn-switch__track{background:var(--grey-cloud)}
.cn-switch input:checked~.cn-switch__track .cn-switch__thumb{transform:translateX(17px);background:var(--connect-primary)}
.cn-switch input:focus-visible~.cn-switch__track .cn-switch__thumb{outline:2px solid var(--connect-outline);outline-offset:2px}
.cn-switch--disabled{opacity:.5;cursor:not-allowed}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

let uid=0
export function Switch({ label, disabled = false, id, className = '', ...rest }) {
  useCSS()
  const [autoId] = React.useState(() => id || `cn-switch-${++uid}`)
  return (
    <label htmlFor={autoId} className={['cn-switch', disabled && 'cn-switch--disabled', className].filter(Boolean).join(' ')}>
      <input id={autoId} type="checkbox" role="switch" disabled={disabled} {...rest} />
      <span className="cn-switch__track" aria-hidden="true"><span className="cn-switch__thumb" /></span>
      {label && <span className="cn-switch__label">{label}</span>}
    </label>
  )
}
