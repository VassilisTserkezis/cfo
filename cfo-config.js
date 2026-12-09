/* Shared CONNECT for Organizations context — org branding, signed-in user, sidebar nav.
   Every CFO page imports this so branding lives in exactly one place. */

/* Every CFO page loads this file, so it also brings in the shared access configuration. The access script
   guards against loading twice, so pages that include it themselves are unaffected. */
if (!window.CFO_ACCESS) { try { const s = document.createElement('script'); s.src = './cfo-access.js'; (document.head || document.documentElement).appendChild(s) } catch (e) { /* loaded another way */ } }

window.CFO = window.CFO || (function () {
  /* Organizations selectable via the CFO-Overview brand-switcher tweak. Selection is stored in
     localStorage so header branding stays consistent while navigating to other CFO pages —
     the dropdown itself only needs to appear on CFO-Overview. */
  const ORG_LIST = [
    { id: 1, name: 'Saint Clements University', location: 'Cambridge, United Kingdom', logo: 'assets/logos/org-square-institution-1.png' },
    { id: 2, name: 'Veldhoven Research Institution', location: 'Veldhoven, Netherlands', logo: 'assets/logos/org-square-institution-2.png' },
    { id: 3, name: 'Canadian Northgate University', location: '', logo: 'assets/logos/org-square-institution-3.png' },
    { id: 4, name: 'Halloway Institute', location: '', logo: 'assets/logos/org-square-institution-4.png' },
    { id: 5, name: 'Marlowe College', location: 'Oxford, United Kingdom', logo: 'assets/logos/org-square-institution-5.png' },
    { id: 6, name: 'Wexford State Institute', location: 'Austin, United States', logo: null, color: '#F474AE' },
    { id: 7, name: 'Ashridge Polytechnic University', location: '', logo: null, color: '#FFBD26' }
  ]
  const ORG_SELECT_KEY = 'cfo.selectedOrgId'
  function readSelectedOrgId() {
    try { return window.localStorage.getItem(ORG_SELECT_KEY) } catch (e) { return null }
  }
  function setSelectedOrgId(id) {
    try { window.localStorage.setItem(ORG_SELECT_KEY, String(id)) } catch (e) { /* storage unavailable */ }
  }
  const storedId = readSelectedOrgId()
  const selected = ORG_LIST.find(o => String(o.id) === String(storedId)) || ORG_LIST[0]

  const branding = {
    name: selected.name,
    location: selected.location,
    logo: selected.logo
  }

  const user = {
    name: 'Lee Chen',
    email: 'lee.chen@stclements.edu',
    avatar: 'data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%23D9DEE5%22/%3E%3Ccircle cx=%2232%22 cy=%2224%22 r=%2211%22 fill=%22%23fff%22/%3E%3Cpath d=%22M10 64c0-13 9.8-22 22-22s22 9 22 22z%22 fill=%22%23fff%22/%3E%3C/svg%3E'
  }

  const footerTooltip = {
    title: 'My organizations',
    body: 'View the list of all organizations that you can access or claim admin rights.',
    action: 'View',
    onAction: () => { if (window.CFO_ACCESS) window.CFO_ACCESS.markNav(); window.location.href = 'CFO-My Organizations.dc.html' }
  }

  const navSections = [
    { label: 'Workspace', items: [
      { id: 'overview', label: 'Overview', icon: 'SpaceDashboardOutlined' },
      { id: 'people', label: 'People & Access', icon: 'GroupsOutlined' },
      { id: 'subs', label: 'Access Entitlements', icon: 'ReceiptLongOutlined' },
      { id: 'gateway', label: 'Scholar Gateway', icon: 'AssistantOutlined' },
      { id: 'usage', label: 'Usage & Reports', icon: 'InsightsOutlined', href: 'CFO-Usage & Reports.dc.html' }
    ] },
    { label: 'Administration', items: [
      { id: 'settings', label: 'Institutional Settings', icon: 'InstitutionalSettingsOutlined' },
      { id: 'activity', label: 'Activity log', icon: 'RestoreOutlined' }
    ] }
  ]

  /* System-written activity entries (e.g. auto-dismissed gateways) shared across CFO pages. */
  const ACTIVITY_KEY = 'cfo.activity.system'
  const ACTIVITY_VERSION = 'v4:'
  const activity = {
    read: function () {
      let list
      try { list = JSON.parse(window.localStorage.getItem(ACTIVITY_KEY) || '[]') } catch (e) { return [] }
      if (!Array.isArray(list)) return []
      /* Drop records written by an earlier version so they can't linger or duplicate. */
      const current = list.filter(function (e) {
        return e && typeof e.key === 'string' && e.key.indexOf(ACTIVITY_VERSION) !== -1
      })
      if (current.length !== list.length) {
        try { window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(current)) } catch (e) { /* storage unavailable */ }
      }
      return current
    },
    log: function (entry) {
      const list = activity.read()
      if (entry.key && list.some(function (e) { return e.key === entry.key })) return list
      const next = [entry].concat(list)
      try { window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(next)) } catch (e) { /* storage unavailable */ }
      return next
    }
  }

  function stamp(d) {
    const p = n => String(n).padStart(2, '0')
    return {
      date: p(d.getMonth() + 1) + '/' + p(d.getDate()) + '/' + d.getFullYear(),
      time: p(d.getHours()) + ':' + p(d.getMinutes())
    }
  }

  /* Auto-dismissed gateway: recorded when CONNECT detected that the subscription had expired more than
     30 days ago, so it is the newest entry in the log. */
  ;(function seedGatewayDismissal() {
    const now = stamp(new Date())
    activity.log({
      key: 'gateway-dismissed:' + ACTIVITY_VERSION + 'MAG Gateway',
      type: 'Gateway removed',
      sub: 'MAG Gateway',
      actor: 'CONNECT (automatic)',
      date: now.date,
      time: now.time,
      days: 0,
      summary: 'MAG Gateway was removed from Scholar Gateway — the subscription expired more than 30 days ago, so it was dismissed automatically.',
      facts: [['Gateway', 'MAG Gateway'], ['Provider', 'MAG Publishing'], ['Subscription expired', '03/31/2024'], ['Dismissed after', '30 days']]
    })
  })()

  /* Presentation privacy — session-only masking of personal data (names, emails) so an admin
     can share their screen without exposing member PII. Never persisted beyond the tab session:
     a new session starts unmasked. Per-person reveals are temporary and clear on toggle-off. */
  const MASK_KEY = 'cfo.privacy.masked'
  let masked = false
  try { masked = window.sessionStorage.getItem(MASK_KEY) === '1' } catch (e) { /* storage unavailable */ }
  const revealed = {}
  const subs = []
  function notify() { subs.slice().forEach(function (f) { try { f(masked) } catch (e) {} }) }
  const privacy = {
    get on() { return masked },
    set: function (v) {
      masked = !!v
      Object.keys(revealed).forEach(function (k) { delete revealed[k] })
      try { window.sessionStorage.setItem(MASK_KEY, masked ? '1' : '0') } catch (e) { /* storage unavailable */ }
      notify()
    },
    toggle: function () { privacy.set(!masked) },
    subscribe: function (fn) {
      subs.push(fn)
      return function () { const i = subs.indexOf(fn); if (i !== -1) subs.splice(i, 1) }
    },
    isRevealed: function (key) { return !!(key && revealed[key]) },
    /* Temporary per-person reveal: the row un-masks for a few seconds, then re-masks itself. */
    reveal: function (key, ms) {
      if (!masked || !key) return
      revealed[key] = true
      notify()
      window.setTimeout(function () { delete revealed[key]; notify() }, ms || 6000)
    },
    name: function (v, key) {
      if (!masked || !v || privacy.isRevealed(key)) return v
      return String(v).split(/\s+/).map(function (w) {
        return w ? w[0] + '\u2022'.repeat(Math.max(2, Math.min(6, w.length - 1))) : w
      }).join(' ')
    },
    /* Domain is kept — admins reason about email-domain verification with it. */
    email: function (v, key) {
      if (!masked || !v || privacy.isRevealed(key || v)) return v
      const s = String(v)
      const at = s.indexOf('@')
      if (at < 1) return '\u2022'.repeat(6)
      return s[0] + '\u2022'.repeat(Math.max(3, Math.min(8, at - 1))) + s.slice(at)
    }
  }

  /* Organization details the admin edits (Overview banner and Organization Settings) are saved in
     one shared store, so every CFO page — and the top header — shows the same values. */
  const ORG_STORE_KEY = 'cfo.orgOverrides'
  let orgMem = {}
  function readOrgOverrides() {
    try { const v = JSON.parse(window.localStorage.getItem(ORG_STORE_KEY) || 'null'); if (v && typeof v === 'object') return v } catch (e) { /* storage unavailable */ }
    return orgMem
  }
  const orgStore = {
    get: function (id) { return readOrgOverrides()[id] || {} },
    save: function (id, patch) {
      const all = Object.assign({}, readOrgOverrides())
      all[id] = Object.assign({}, all[id], patch)
      orgMem = all
      try { window.localStorage.setItem(ORG_STORE_KEY, JSON.stringify(all)) } catch (e) { /* storage unavailable */ }
      try { window.dispatchEvent(new Event('cfo-org-changed')) } catch (e) { /* no events */ }
    },
    subscribe: function (fn) {
      window.addEventListener('cfo-org-changed', fn)
      window.addEventListener('storage', fn)
      return function () { window.removeEventListener('cfo-org-changed', fn); window.removeEventListener('storage', fn) }
    }
  }

  /* One-shot navigation hint, so a link can land on a specific tab even when the URL hash is dropped. */
  const INTENT_KEY = 'cfo.navIntent'
  let intentMem = {}
  const intent = {
    set: function (k, v) {
      intentMem[k] = v
      try { window.sessionStorage.setItem(INTENT_KEY + '.' + k, v) } catch (e) { /* storage unavailable */ }
    },
    take: function (k) {
      let v = intentMem[k] || null
      delete intentMem[k]
      try { const s = window.sessionStorage.getItem(INTENT_KEY + '.' + k); if (s) { v = v || s; window.sessionStorage.removeItem(INTENT_KEY + '.' + k) } } catch (e) { /* storage unavailable */ }
      return v
    }
  }

  const countries = ['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Colombia', 'Czechia', 'Denmark', 'Egypt', 'Finland', 'France', 'Germany', 'Greece', 'Hong Kong', 'Hungary', 'India', 'Indonesia', 'Ireland', 'Israel', 'Italy', 'Japan', 'Kenya', 'Malaysia', 'Mexico', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan', 'Poland', 'Portugal', 'Qatar', 'Saudi Arabia', 'Singapore', 'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Taiwan', 'Thailand', 'Turkey', 'United Arab Emirates', 'United Kingdom', 'United States', 'Vietnam']
  const orgTypes = ['University', 'College', 'Research institute', 'Hospital or health system', 'Library or consortium', 'Government agency', 'Company', 'Non-profit organization', 'Other']
  const industries = ['Higher education', 'Life sciences and pharma', 'Healthcare', 'Technology', 'Engineering and manufacturing', 'Government and public sector', 'Publishing and media', 'Finance and professional services', 'Other']

  /* Banner colors: a pale gradient with an accent used for the logo fallback and the header mark. */
  const brandBanners = {
    default: 'linear-gradient(90deg,#E6F6FC 0%,#BFE8F7 100%)',
    1: 'linear-gradient(90deg,#E4F5EA 0%,#C2E8CE 100%)',
    2: 'linear-gradient(90deg,#FFF0E2 0%,#FFDCBB 100%)',
    3: 'linear-gradient(90deg,#E6F6FC 0%,#BFE8F7 100%)',
    4: 'linear-gradient(90deg,#E7F1F5 0%,#C0DAE4 100%)',
    5: 'linear-gradient(90deg,#EFF8E1 0%,#DBEFBE 100%)',
    6: 'linear-gradient(90deg,#FEEDF4 0%,#FCCFE2 100%)',
    7: 'linear-gradient(90deg,#FFF6E0 0%,#FFE7B4 100%)'
  }
  const bannerSwatches = [
    { label: 'Green', value: 'linear-gradient(90deg,#E4F5EA 0%,#C2E8CE 100%)', accent: '#36B260' },
    { label: 'Lime', value: 'linear-gradient(90deg,#EFF8E1 0%,#DBEFBE 100%)', accent: '#8DD439' },
    { label: 'Yellow', value: 'linear-gradient(90deg,#FFF6E0 0%,#FFE7B4 100%)', accent: '#FFBD26' },
    { label: 'Orange', value: 'linear-gradient(90deg,#FFF0E2 0%,#FFDCBB 100%)', accent: '#FE8F1F' },
    { label: 'Red', value: 'linear-gradient(90deg,#FEEAE8 0%,#FCC9C4 100%)', accent: '#F35143' },
    { label: 'Pink', value: 'linear-gradient(90deg,#FEEDF4 0%,#FCCFE2 100%)', accent: '#F474AE' },
    { label: 'Blue', value: 'linear-gradient(90deg,#E6F6FC 0%,#BFE8F7 100%)', accent: '#48BEE7' },
    { label: 'Teal', value: 'linear-gradient(90deg,#E7F1F5 0%,#C0DAE4 100%)', accent: '#2781A1' },
    { label: 'Purple', value: 'linear-gradient(90deg,#F1ECF7 0%,#DCCEEC 100%)', accent: '#9971C1' }
  ]
  function bannerAccent(gradient) {
    if (!gradient) return null
    const hit = bannerSwatches.find(function (s) { return s.value === gradient })
    if (hit) return hit.accent
    const m = String(gradient).match(/#[0-9a-f]{6}/i)
    return m ? m[0] : null
  }
  function bannerDiag(gradient, accent) {
    const m = String(gradient || '').match(/#[0-9a-f]{6}/i)
    const tint = m ? m[0] : '#FFFFFF'
    return 'linear-gradient(135deg,' + tint + ' 0 50%,' + (accent || '#48BEE7') + ' 50% 100%)'
  }
  function bannerName(gradient) {
    const hit = bannerSwatches.find(function (s) { return s.value === gradient })
    return hit ? hit.label : 'Custom'
  }
  function initialsOf(name) {
    return String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase() }).join('')
  }
  /* Seed locations are "City, Country"; the Country field keeps only the country. */
  function countryOf(o) {
    if (o.country) return o.country
    return o.location ? String(o.location).split(',').pop().trim() : ''
  }

  function toOrgShape(o) {
    const ov = orgStore.get(o.id)
    const name = ov.name !== undefined ? ov.name : o.name
    const country = ov.country !== undefined ? ov.country : countryOf(o)
    return {
      id: o.id,
      name: name,
      location: country,
      country: country,
      logo: ov.logo !== undefined ? ov.logo : o.logo,
      color: ov.color || o.color || '#FFBD26',
      banner: ov.banner || null,
      orgType: ov.orgType || '',
      industry: ov.industry || '',
      bannerOn: ov.bannerOn !== undefined ? ov.bannerOn : true,
      bannerText: ov.bannerText || '',
      bannerLogoMode: ov.bannerLogoMode || 'none',
      wideLogo: ov.wideLogo || null,
      linkUrl: ov.linkUrl || '',
      emails: Array.isArray(ov.emails) ? ov.emails : (ov.email ? [ov.email] : []),
      email: (Array.isArray(ov.emails) ? ov.emails[0] : ov.email) || '',
      initials: initialsOf(name)
    }
  }

  const navSectionsV2 = [
    { label: 'Workspace', items: [
      { id: 'overview', label: 'Overview', icon: 'SpaceDashboardOutlined', href: 'CFO-Overview.dc.html' },
      { id: 'users', label: 'Users', icon: 'GroupsOutlined', href: 'CFO-Users.dc.html' },
      { id: 'access', label: 'Access methods', icon: 'LockOpenOutlined', href: 'CFO-Access Methods.dc.html' }
    ] },
    { label: 'Services', items: [
      { id: 'platforms', label: 'Platforms & Services', icon: 'WidgetsOutlined', href: 'CFO-Platforms-Services.dc.html' },
      { id: 'subs', label: 'Access Entitlements', icon: 'ReceiptLongOutlined', href: 'CFO-Subscriptions.dc.html' },
      { id: 'gateway', label: 'Scholar Gateway', icon: 'AssistantOutlined', href: 'CFO-Scholar-Gateway.dc.html' },
      { id: 'usage', label: 'Usage & Reports', icon: 'InsightsOutlined', href: 'CFO-Usage & Reports.dc.html' }
    ] },
    { label: 'Administration', items: [
      { id: 'settings', label: 'Organization Settings', icon: 'InstitutionalSettingsOutlined', href: 'CFO-Organization-Settings.dc.html' },
      /* MUI ManageAccountsOutlined (not in the DS icon registry, so drawn from its path). */
      { id: 'admins', label: 'Administrators', icon: 'ManageAccountsOutlined', paths: 'M4 18v-.65c0-.34.16-.66.41-.81C6.1 15.53 8.03 15 10 15c.03 0 .05 0 .08.01.1-.7.3-1.37.59-1.98-.22-.02-.44-.03-.67-.03-2.42 0-4.68.67-6.61 1.82-.88.52-1.39 1.5-1.39 2.53V20h9.26c-.42-.6-.75-1.28-.97-2H4zm6-6c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm10.75 10c0-.22-.03-.42-.06-.63l1.14-1.01-1-1.73-1.45.49c-.32-.27-.68-.48-1.08-.63L18 11h-2l-.3 1.49c-.4.15-.76.36-1.08.63l-1.45-.49-1 1.73 1.14 1.01c-.03.21-.06.41-.06.63s.03.42.06.63l-1.14 1.01 1 1.73 1.45-.49c.32.27.68.48 1.08.63L16 21h2l.3-1.49c.4-.15.76-.36 1.08-.63l1.45.49 1-1.73-1.14-1.01c.03-.21.06-.41.06-.63zM17 18c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z', href: 'CFO-Administrators.dc.html' },
      { id: 'activity', label: 'Activity log', icon: 'RestoreOutlined', href: 'CFO-Activity.dc.html' }
    ] }
  ]

  /* Live pending-request counts, published by the pages that own the decisions (Users,
     Organization settings) and read by Overview's at-a-glance cards. Persisted so the
     numbers stay in sync while navigating between CFO pages. */
  const COUNTS_KEY = 'cfo.counts'
  const counts = {
    read: function () {
      try { return JSON.parse(window.localStorage.getItem(COUNTS_KEY) || '{}') || {} } catch (e) { return {} }
    },
    get: function (key, fallback) {
      const v = counts.read()[key]
      return typeof v === 'number' ? v : fallback
    },
    set: function (key, value) {
      const next = counts.read()
      if (next[key] === value) return
      next[key] = value
      try { window.localStorage.setItem(COUNTS_KEY, JSON.stringify(next)) } catch (e) { /* storage unavailable */ }
    }
  }

  return {
    branding, user, privacy, footerTooltip, navSections, navSectionsV2, activity, counts,
    /* Read on every render, so saved organization details show up straight away. */
    get org() { return toOrgShape(selected) },
    get orgList() { return ORG_LIST.map(toOrgShape) },
    intent, orgStore, countries, orgTypes, industries, brandBanners, bannerSwatches, bannerAccent, bannerDiag, bannerName, initialsOf,
    setSelectedOrgId: setSelectedOrgId
  }
})()
