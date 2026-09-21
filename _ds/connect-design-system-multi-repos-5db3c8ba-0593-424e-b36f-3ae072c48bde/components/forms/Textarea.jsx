import React from 'react'
import { Icon } from '../brand/Icon.jsx'

/* CONNECT Textarea — outlined multiline field matching the input styling. */

const CSS = `
.cn-ta{font-family:var(--font-sans);position:relative;display:inline-flex;flex-direction:column;width:100%}
.cn-ta__el{width:100%;box-sizing:border-box;font-family:var(--font-sans);font-size:var(--text-default-size);font-weight:var(--fw-medium);line-height:24px;color:var(--text-primary);background:var(--white);border:1px solid var(--border-field);border-radius:var(--radius-small);padding:14px;transition:border-color var(--dur-fast) var(--ease);outline:none;resize:vertical;min-height:96px}
.cn-ta__el::placeholder{color:var(--grey-medium);font-weight:var(--fw-normal)}
.cn-ta__el:hover{border-color:var(--grey-muted)}
.cn-ta__el:focus{border-color:var(--grey-dark)}
.cn-ta__label{margin-bottom:6px;color:var(--text-primary);font-size:var(--text-default-size);font-weight:var(--fw-medium)}
.cn-ta--error .cn-ta__el{border-color:var(--error)}
.cn-ta__help svg{flex:none}
.cn-ta__help{display:flex;align-items:flex-start;gap:8px;font-size:var(--text-xsmall-size);line-height:16px;color:var(--grey-muted);margin-top:6px;padding-inline:2px}
.cn-ta--error .cn-ta__help{color:var(--grey-dark)}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

let uid=0
export function Textarea({ label, error = false, helperText, id, className = '', ...rest }) {
  useCSS()
  const [autoId] = React.useState(() => id || `cn-ta-${++uid}`)
  return (
    <div className={['cn-ta', error && 'cn-ta--error', className].filter(Boolean).join(' ')}>
      {label && <label htmlFor={autoId} className="cn-ta__label">{label}</label>}
      <textarea id={autoId} className="cn-ta__el" {...rest} />
      {helperText && <span className="cn-ta__help">{error && <Icon component="Error" size={16} customColor="var(--error)" title="Error" />}<span>{helperText}</span></span>}
    </div>
  )
}
