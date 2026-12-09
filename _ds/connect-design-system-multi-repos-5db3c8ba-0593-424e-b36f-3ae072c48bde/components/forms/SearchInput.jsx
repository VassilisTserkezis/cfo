import React from 'react'

/* CONNECT SearchInput — bordered search field with a leading magnifier
   (connect-components SearchInput / StyledSearchInput). */

const CSS = `
.cn-search{font-family:var(--font-sans);position:relative;display:inline-flex;align-items:center;width:100%}
.cn-search__icon{position:absolute;left:14px;color:var(--grey-medium);display:flex;pointer-events:none}
.cn-search__el{width:100%;box-sizing:border-box;font-family:var(--font-sans);font-size:var(--text-default-size);font-weight:var(--fw-medium);line-height:24px;color:var(--text-primary);background:var(--white);border:1px solid var(--grey-light);border-radius:var(--radius-small);padding:10px 16px 10px 42px;transition:all var(--dur-fast) var(--ease);outline:none}
.cn-search__el::placeholder{color:var(--grey-medium);font-weight:var(--fw-normal)}
.cn-search__el:hover,.cn-search__el:focus{background:var(--connect-xlight);border-color:var(--connect-secondary)}
`
let injected=false
function useCSS(){ if(!injected && typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);injected=true} }

export function SearchInput({ placeholder = 'Search', className = '', ...rest }) {
  useCSS()
  return (
    <div className={['cn-search', className].filter(Boolean).join(' ')}>
      <span className="cn-search__icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M21 21l-4.3-4.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </span>
      <input type="search" className="cn-search__el" placeholder={placeholder} {...rest} />
    </div>
  )
}
