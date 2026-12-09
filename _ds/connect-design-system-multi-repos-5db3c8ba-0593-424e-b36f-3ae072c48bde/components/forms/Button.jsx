import React from 'react'

/* CONNECT Button — mirrors iam-fe MUI MuiButton overrides (Buttons.ts).
   Variants: contained (primary), outlined, text. Optional muted, fullWidth, size. */

const CSS = `
.cn-btn{--_h:40px;font-family:var(--font-sans);font-weight:var(--fw-medium);font-size:var(--text-default-size);line-height:24px;text-transform:none;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2);border-radius:var(--radius-small);border:1px solid transparent;cursor:pointer;transition:background-color var(--dur-fast) var(--ease),color var(--dur-fast) var(--ease),border-color var(--dur-fast) var(--ease);min-height:var(--_h);box-sizing:border-box;text-decoration:none;width:fit-content}
.cn-btn:focus-visible{outline:2px solid var(--connect-outline);outline-offset:1px}
.cn-btn[disabled]{opacity:.5;pointer-events:none}
.cn-btn--fw{width:100%}
.cn-btn--sm{--_h:32px;font-size:var(--text-default-size);padding:4px 16px}
.cn-btn--md{padding:8px 24px}
.cn-btn--lg{--_h:48px;padding:12px 28px;font-size:var(--text-medium-size)}
.cn-btn--contained{background:var(--connect-primary);color:var(--white);border-color:var(--connect-primary)}
.cn-btn--contained:hover{background:var(--connect-primary-dark);border-color:var(--connect-primary-dark);color:var(--connect-hover)}
.cn-btn--outlined{background:transparent;color:var(--connect-primary);border-color:var(--connect-primary)}
.cn-btn--outlined:hover{color:var(--connect-hover);border-color:var(--connect-hover);background:transparent}
.cn-btn--text{background:transparent;color:var(--connect-primary);border-color:transparent;min-height:auto}
.cn-btn--text:hover{color:var(--connect-primary-dark);background:transparent}
.cn-btn--muted.cn-btn--outlined{color:var(--grey-muted);border-color:var(--grey-cloud)}
.cn-btn--muted.cn-btn--outlined:hover{color:var(--connect-hover);border-color:var(--grey-cloud)}
`
let injected = false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

export function Button({
  children, variant = 'contained', size = 'md', muted = false,
  fullWidth = false, startIcon, endIcon, as = 'button', className = '', ...rest
}) {
  useCSS()
  const Tag = as
  const cls = [
    'cn-btn', `cn-btn--${variant}`, `cn-btn--${size}`,
    muted && 'cn-btn--muted', fullWidth && 'cn-btn--fw', className
  ].filter(Boolean).join(' ')
  return (
    <Tag className={cls} {...rest}>
      {startIcon}
      {children}
      {endIcon}
    </Tag>
  )
}
