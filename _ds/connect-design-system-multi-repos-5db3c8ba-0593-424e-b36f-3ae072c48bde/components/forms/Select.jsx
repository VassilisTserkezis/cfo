import React from 'react'
import { Icon } from '../brand/Icon.jsx'

/* CONNECT Select — outlined dropdown matching MUI MuiSelect / form field styling. */

const CSS = `
.cn-select{font-family:var(--font-sans);position:relative;display:inline-flex;flex-direction:column;width:100%}
.cn-select__wrap{position:relative}
.cn-select__el{width:100%;box-sizing:border-box;appearance:none;font-family:var(--font-sans);font-size:var(--text-default-size);font-weight:var(--fw-medium);line-height:24px;color:var(--text-primary);background:var(--white);border:1px solid var(--border-field);border-radius:var(--radius-small);padding:14px 40px 14px 14px;transition:border-color var(--dur-fast) var(--ease);outline:none;cursor:pointer}
.cn-select__el:hover{border-color:var(--grey-muted)}
.cn-select__el:focus{border-color:var(--grey-dark)}
.cn-select__label{position:absolute;left:9px;top:-8px;padding:0 5px;background:var(--white);color:var(--text-primary);font-size:11px;font-weight:var(--fw-medium);pointer-events:none}
.cn-select__chev{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--grey-muted);display:flex}
.cn-select--error .cn-select__el{border-color:var(--error)}
.cn-select__help svg{flex:none}
.cn-select__help{display:flex;align-items:flex-start;gap:8px;font-size:var(--text-xsmall-size);line-height:16px;color:var(--grey-muted);margin-top:6px;padding-inline:2px}
.cn-select--error .cn-select__help{color:var(--grey-dark)}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

let uid=0
export function Select({ label, error = false, helperText, id, children, className = '', ...rest }) {
  useCSS()
  const [autoId] = React.useState(() => id || `cn-select-${++uid}`)
  return (
    <div className={['cn-select', error && 'cn-select--error', className].filter(Boolean).join(' ')}>
      <div className="cn-select__wrap">
        <select id={autoId} className="cn-select__el" {...rest}>{children}</select>
        {label && <label htmlFor={autoId} className="cn-select__label">{label}</label>}
        <span className="cn-select__chev" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </div>
      {helperText && <span className="cn-select__help">{error && <Icon component="Error" size={16} customColor="var(--error)" title="Error" />}<span>{helperText}</span></span>}
    </div>
  )
}
