/* Shared CONNECT for Organizations access configuration.
   Institutional Settings › Access settings owns this data and writes changes back
   (localStorage). People & Access › Access renders a read-only view of it. */

window.CFO_ACCESS = window.CFO_ACCESS || (function () {
  const KEY = 'cfo.access.v5'
  /* Edits live in sessionStorage so they follow the admin between CFO pages, but a reload
     (or reopening the tab) starts again from the sample data. */
  const store = function () { try { return window.sessionStorage } catch (e) { return null } }
  try {
    const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || null
    const isReload = nav ? nav.type === 'reload' : (performance.navigation && performance.navigation.type === 1)
    const st = store()
    /* Moving between CFO pages is a click on a link, which leaves a short-lived marker; the next page
       consumes it and keeps the session's edits. A load with no marker (reload, reopened tab, first
       visit) starts again from the sample data. */
    const NAV = KEY + '.nav'
    const nav0 = st ? Number(st.getItem(NAV)) || 0 : 0
    const cont = nav0 > 0 && Date.now() - nav0 < 8000
    if ((isReload || !cont) && st) { st.removeItem(KEY); st.removeItem(KEY + '.goto') }
    if (st) st.removeItem(NAV)
    document.addEventListener('click', function (e) {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null
      if (!a) return
      /* Only links that leave the page count; in-page anchors, "#" links and new tabs don't. */
      const href = a.getAttribute('href') || ''
      if (!href || href.charAt(0) === '#' || /^javascript:/i.test(href) || a.target === '_blank') return
      markNav()
    }, true)
    if (window.localStorage) window.localStorage.removeItem('cfo.access.v4')
  } catch (e) { /* storage unavailable */ }
  function markNav() { try { const st = store(); if (st) st.setItem(KEY + '.nav', String(Date.now())) } catch (e) { /* storage unavailable */ } }
  const TRANSIENT = ['menu', 'addIp', 'addDomain', 'sso', 'policyDraft', 'regen', 'expanded', 'q']

  function dom() {
    const C = window.CFO || {}
    const email = (C.user && C.user.email) || 'admin@example.edu'
    return email.split('@')[1] || 'example.edu'
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n }
  function fmt(d) { return pad(d.getMonth() + 1) + '/' + pad(d.getDate()) + '/' + d.getFullYear() }
  function inFuture(d) {
    if (!d) return false
    const p = String(d).split('/')
    if (p.length !== 3) return false
    return new Date(+p[2], +p[0] - 1, +p[1]).getTime() >= new Date().setHours(0, 0, 0, 0)
  }

  function seed() {
    const d = dom()
    return {
      expanded: { ip: true, domain: true, sso: true, code: true, request: true },
      enabled: { ip: true, domain: true, sso: true, code: true, request: true },
      validUntil: { ip: '', domain: '', sso: '', code: '', request: '' },
      expiry: { ip: '6 months', domain: '6 months', code: '3 months', request: '12 months' },
      /* Default validity per verification method — owned by Access methods,
         read by the Users add/approve drawers. */
      validity: { domain: '1 year', ip: '6 months', code: '1 month', idp: '12 months', admin: '30 days' },
      q: { ip: '', domain: '' },
      menu: null, addIp: null, addDomain: null, sso: null, policy: 'grace', policyDraft: null, regen: false,
      ips: [
        { id: 'ip1', label: 'Main campus, building A\u2013G', range: '192.0.2.0/22', added: '04/19/2026', lastUsed: '2 min ago', enabled: true, members: 812 },
        { id: 'ip2', label: 'Medical school annex', range: '198.51.100.32/27', added: '03/02/2026', lastUsed: '7 min ago', enabled: true, members: 214 },
        { id: 'ip3', label: 'Visitor wifi (guest)', range: '203.0.113.10\u2013203.0.113.60', added: '02/11/2026', lastUsed: '4 days ago', enabled: true, members: 96, expiry: '3 months' },
        { id: 'ip4', label: 'Library + media lab', range: '192.0.2.128/25', added: '01/22/2026', lastUsed: '5 hours ago', enabled: true, members: 57 },
        { id: 'ip5', label: 'Off-campus VPN pool', range: '198.51.100.200\u2013198.51.100.254', added: '11/04/2025', lastUsed: '6 days ago', enabled: true, members: 101 },
        { id: 'ip6', label: 'Science library', range: '192.0.2.64/26', added: '10/28/2025', lastUsed: '1 hour ago', enabled: true, members: 143 },
        { id: 'ip7', label: 'Law faculty', range: '198.51.100.64\u2013198.51.100.96', added: '10/02/2025', lastUsed: 'Yesterday', enabled: true, members: 88 },
        { id: 'ip8', label: 'Halls of residence', range: '203.0.113.128/26', added: '09/15/2025', lastUsed: '3 days ago', enabled: true, members: 402 },
        { id: 'ip9', label: 'Teaching hospital', range: '198.51.100.128/26', added: '08/30/2025', lastUsed: '2 weeks ago', enabled: true, members: 24 },
        { id: 'ip10', label: 'Field station, Norwich', range: '203.0.113.240\u2013203.0.113.248', added: '07/11/2025', lastUsed: '04/02/2026', enabled: true, members: 12 }
      ],
      domains: [
        { id: 'dm1', domain: '@' + d, desc: 'All members', members: 321, added: '04/19/2026', enabled: true, allSub: true },
        { id: 'dm2', domain: '@alumni.' + d, desc: 'Alumni', members: 112, added: '02/08/2026', enabled: true, allSub: false },
        { id: 'dm4', domain: '@press.' + d, desc: 'University press', members: 0, added: '04/21/2026', enabled: true, pending: true, allSub: false }
      ],
      ssos: [
        { id: 'sso1', providerId: 'entra', name: 'Microsoft Entra ID', subtitle: 'Microsoft SAML 2.0', protocol: 'Microsoft SAML 2.0', entityId: 'urn:' + d + ':saml', members: 224, lastSignIn: 'Today', added: '01/14/2026', enabled: true, values: { name: 'Microsoft Entra ID', tenant: '8f2c41a6-1d90-4b77-9e35-5c0a7d3ef210', client: 'c14b7e02-88af-4a6d-9f31-2b6e5d90ac47', entity: 'urn:' + d + ':saml', routed: '@' + d + ', @med.' + d, scim: true, jit: true } },
        { id: 'sso2', providerId: 'shibboleth', name: 'Shibboleth (InCommon)', subtitle: 'Federated SAML', protocol: 'InCommon SAML 2.0', entityId: 'idp.' + d + '/shibboleth', members: 172, lastSignIn: 'Today', added: '11/20/2025', enabled: true, attention: 'The signing certificate for this provider expires in 9 days. Sign-ins fail once it lapses.', values: { name: 'Shibboleth (InCommon)', federation: 'InCommon', entity: 'https://idp.' + d + '/shibboleth', metadata: 'https://idp.' + d + '/idp/shibboleth', attr: 'eduPersonPrincipalName', affiliation: 'member@' + d, jit: true } },
        { id: 'sso3', providerId: 'google', name: 'Google Workspace', subtitle: 'Google SAML', protocol: 'Google SAML', entityId: 'accounts.google.com/' + d, members: 0, lastSignIn: '12/04/2026', added: '09/08/2025', enabled: false, values: { name: 'Google Workspace', gdomain: d, entity: 'https://accounts.google.com/o/saml2?idpid=C03kq9v1x', ssoUrl: 'https://accounts.google.com/o/saml2/idp?idpid=C03kq9v1x', jit: true } }
      ],
      code: null,
      codes: [
        { code: 'SCU-2026-BRIGHT', created: '06/12/2026', expires: '09/10/2026', joined: 39, status: 'Grace' },
        { code: 'SCU-2026-HARBOR', created: '02/01/2026', expires: '09/09/2026', joined: 64, status: 'Expired' },
        { code: 'SCU-2025-LANTERN', created: '08/14/2025', expires: '01/14/2026', joined: 88, status: 'Expired' }
      ]
    }
  }

  function load() {
    const base = seed()
    try {
      const st = store()
      const raw = st && st.getItem(KEY)
      if (raw) return Object.assign(base, JSON.parse(raw))
    } catch (e) { /* fall back to the seed */ }
    return base
  }

  function save(a) {
    try {
      const copy = {}
      Object.keys(a).forEach(k => { if (TRANSIENT.indexOf(k) === -1) copy[k] = a[k] })
      const st = store()
      if (st) st.setItem(KEY, JSON.stringify(copy))
    } catch (e) { /* storage unavailable — settings stay in-memory */ }
  }

  /* Read-only projection: explicitly configured methods that still grant access.
     Statuses match Access settings — Active, Disabled, Deleted, Valid (retired passcode),
     Pending. Anything with no remaining validity is omitted. */
  function rows(a) {
    const cfg = a || load()
    const out = []
    const push = (r) => { if (r) out.push(r) }

    function state(kind, row) {
      const methodOn = cfg.enabled[kind] !== false
      const rowOn = row.enabled !== false && !row.deleted
      if (methodOn && rowOn) return { status: 'Active', until: '' }
      const wasLive = row.enabled !== false && !row.deleted
      const until = row.validUntil || (!methodOn && wasLive ? cfg.validUntil[kind] : '')
      if (inFuture(until)) return { status: row.deleted ? 'Deleted' : 'Disabled', until: until }
      return null
    }

    cfg.ips.forEach(r => {
      const st = state('ip', r)
      if (!st) return
      push({ id: r.id, kind: 'ip', type: 'IP address', value: r.range, name: r.label, members: r.members || 0, added: r.added, status: st.status, until: st.until })
    })
    cfg.domains.forEach(r => {
      if (r.pending) return
      const st = state('domain', r)
      if (!st) return
      push({ id: r.id, kind: 'domain', type: 'Email domain', value: r.domain, name: r.desc, members: r.members || 0, added: r.added, status: st.status, until: st.until, note: r.allSub ? 'All subdomains included' : '' })
    })
    cfg.ssos.forEach(r => {
      const st = state('sso', r)
      if (!st) return
      push({ id: r.id, kind: 'sso', type: r.name, value: r.entityId, name: r.protocol, members: r.members || 0, added: r.added || '', status: st.status, until: st.until })
    })
    cfg.codes.forEach((c, i) => {
      const methodOn = cfg.enabled.code !== false
      let status = null
      let until = ''
      if (c.status === 'Active' && methodOn) { status = 'Active'; until = c.expires }
      else if ((c.status === 'Grace' || (c.status === 'Active' && !methodOn)) && inFuture(c.expires)) { status = 'Valid'; until = c.expires }
      if (!status) return
      push({ id: 'code' + i, kind: 'code', type: 'Passcode', value: '\u2022'.repeat(14), name: '', members: c.joined || 0, added: c.created, status: status, until: until })
    })
    if (cfg.enabled.request !== false) {
      push({ id: 'request', kind: 'request', type: 'Request to join', value: '\u2014', name: 'Admin approval', members: 21, added: '', status: 'Active', until: '' })
    }
    return out
  }

  /* Option lists for the validity selects, per method. */
  const VALIDITY_OPTIONS = {
    domain: ['1 year', '3 years', 'Indefinite'],
    ip: ['1 month', '3 months', '6 months', '12 months', 'No expiry'],
    code: ['1 month', '3 months', '1 year'],
    idp: ['1 month', '3 months', '6 months', '12 months', 'No expiry'],
    admin: ['1 day', '30 days', '1 year']
  }

  function validity(key, a) {
    const cfg = a || load()
    const v = (cfg.validity || seed().validity)[key]
    return v || seed().validity[key]
  }

  function setValidity(key, value) {
    const cfg = load()
    cfg.validity = Object.assign({}, seed().validity, cfg.validity, { [key]: value })
    save(cfg)
    try { window.dispatchEvent(new StorageEvent('storage', { key: KEY })) } catch (e) { /* older browsers */ }
    return cfg
  }

  /* Access methods publishes what it currently shows (live), plus the edits that produce it (am),
     so the Overview card and a return visit to Access methods match. */
  function publish(part, value) {
    const cfg = load()
    const next = JSON.stringify(value)
    if (JSON.stringify(cfg[part]) === next) return
    cfg[part] = value
    save(cfg)
    try { window.dispatchEvent(new StorageEvent('storage', { key: KEY })) } catch (e) { /* older browsers */ }
  }
  function ipNum(v) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(v || '').trim())
    if (!m) return null
    const o = m.slice(1).map(Number)
    return o.some(n => n > 255) ? null : ((o[0] * 256 + o[1]) * 256 + o[2]) * 256 + o[3]
  }
  function ipStr(n) { return [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join('.') }
  /* Display form of a stored range: CIDR and ranges become "min\u2013max", a single address stays as is. */
  function ipDisplay(v) {
    const t = String(v == null ? '' : v).trim()
    let m = /^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/.exec(t)
    if (m) {
      const b = ipNum(m[1]), n = Number(m[2])
      if (b === null || n > 32) return t
      const size = Math.pow(2, 32 - n), start = Math.floor(b / size) * size
      const lo = ipStr(start), hi = ipStr(start + size - 1)
      return lo === hi ? lo : lo + '\u2013' + hi
    }
    return t
  }
  /* Extra single and proxy addresses that come with the sample IP list. */
  function extraIps() {
    return [
      { id: 'ipSingle1', range: '192.0.2.25', label: 'Library catalogue server', added: '09/18/2026' },
      { id: 'ipSingle2', range: '198.51.100.77', label: 'Reading room kiosk', added: '08/29/2026' },
      { id: 'ipSingle3', range: '203.0.113.9', label: 'Research data gateway', added: '06/12/2026' },
      { id: 'ipSingle4', range: '192.0.2.201', label: 'Registrar office workstation', added: '05/03/2026' },
      { id: 'ipProxy1', range: '203.0.113.45', label: 'EZproxy \u2014 library off-campus access', added: '08/14/2026', type: 'Proxy IP' },
      { id: 'ipProxy2', range: '198.51.100.12', label: 'Campus VPN gateway', added: '07/02/2026', type: 'Proxy IP' }
    ]
  }

  /* One-shot hand-off: a page that links into a specific Access methods view sets it, Access methods opens it once. */
  function setGoto(v) { try { const st = store(); if (st) st.setItem(KEY + '.goto', String(v)) } catch (e) { /* storage unavailable */ } }
  function takeGoto() {
    try { const st = store(); const v = st && st.getItem(KEY + '.goto'); if (st) st.removeItem(KEY + '.goto'); return v || '' } catch (e) { return '' }
  }

  return { KEY, markNav, setGoto, takeGoto, publish, ipDisplay, extraIps, seed, load, save, rows, inFuture, VALIDITY_OPTIONS, validity, setValidity, today: () => fmt(new Date()) }
})()
