import React from 'react'
import { Icon } from '../brand/Icon.jsx'

/* CONNECT Input — MUI outlined text field (iam-fe DefaultTheme MuiFormControl/MuiOutlinedInput).
   Floating notched label, greyMedium border, greyDark on focus, error state. */

const CSS = `
.cn-field{font-family:var(--font-sans);position:relative;display:inline-flex;flex-direction:column;width:100%}
.cn-field__wrap{position:relative}
.cn-field__input{width:100%;box-sizing:border-box;font-family:var(--font-sans);font-size:var(--text-default-size);font-weight:var(--fw-medium);line-height:24px;color:var(--text-primary);background:var(--white);border:1px solid var(--border-field);border-radius:var(--radius-small);padding:14px;transition:border-color var(--dur-fast) var(--ease);outline:none}
.cn-field__input::placeholder{color:var(--grey-medium);font-weight:var(--fw-normal)}
.cn-field__input:hover{border-color:var(--grey-muted)}
.cn-field__input:focus{border-color:var(--grey-dark)}
.cn-field__label{position:absolute;left:9px;top:14px;padding:0 5px;background:var(--white);color:var(--text-primary);font-size:var(--text-default-size);font-weight:var(--fw-medium);pointer-events:none;transition:all var(--dur-fast) var(--ease);transform-origin:left}
.cn-field__input:focus~.cn-field__label,.cn-field__input:not(:placeholder-shown)~.cn-field__label{top:-8px;font-size:11px}
.cn-field--error .cn-field__input{border-color:var(--error)}
.cn-field--error .cn-field__input:focus{border-color:var(--error)}
.cn-field__help{display:flex;align-items:flex-start;gap:8px;font-size:var(--text-xsmall-size);line-height:16px;color:var(--grey-muted);margin-top:6px;padding-inline:2px}
.cn-field--error .cn-field__help{color:var(--grey-dark)}
.cn-field__help svg{flex:none;margin-top:0}
.cn-field__input[disabled]{background:var(--grey-white);color:var(--grey-medium);cursor:not-allowed}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

let uid=0
export function Input({ label, error = false, helperText, id, className = '', ...rest }) {
  useCSS()
  const [autoId] = React.useState(() => id || `cn-input-${++uid}`)
  return (
    <div className={['cn-field', error && 'cn-field--error', className].filter(Boolean).join(' ')}>
      <div className="cn-field__wrap">
        <input id={autoId} className="cn-field__input" placeholder={rest.placeholder || ' '} {...rest} />
        {label && <label htmlFor={autoId} className="cn-field__label">{label}</label>}
      </div>
      {helperText && <span className="cn-field__help">{error && <Icon component="Error" size={16} customColor="var(--error)" title="Error" />}<span>{helperText}</span></span>}
    </div>
  )
}
