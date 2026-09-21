/* Shared CONNECT for Organizations context — org branding, signed-in user, sidebar nav.
   Every CFO page imports this so branding lives in exactly one place. */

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
    avatar: 'https://png.pngtree.com/png-vector/20190629/ourmid/pngtree-business-people-avatar-icon-user-profile-free-vector-png-image_1527664.jpg'
  }

  const footerTooltip = {
    title: 'My organizations',
    body: 'View the list of all organizations that you can access or claim admin rights.',
    action: 'View',
    onAction: () => { window.location.href = 'CFO-My Organizations.dc.html' }
  }

  const navSections = [
    { label: 'Workspace', items: [
      { id: 'overview', label: 'Overview', icon: 'SpaceDashboardOutlined' },
      { id: 'people', label: 'People & Access', icon: 'GroupsOutlined' },
      { id: 'subs', label: 'Subscriptions', icon: 'ReceiptLongOutlined' },
      { id: 'gateway', label: 'Scholar Gateway', icon: 'AssistantOutlined' },
      { id: 'usage', label: 'Usage & Reports', icon: 'InsightsOutlined' }
    ] },
    { label: 'Administration', items: [
      { id: 'settings', label: 'Institutional Settings', icon: 'InstitutionalSettingsOutlined' },
      { id: 'activity', label: 'Activity log', icon: 'RestoreOutlined' }
    ] }
  ]

  /* System-written activity entries (e.g. auto-dismissed gateways) shared across CFO pages. */
  const ACTIVITY_KEY = 'cfo.activity.system'
  const ACTIVITY_VERSION = 'v3:'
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

  /* Auto-dismissed gateway: recorded when CONNECT detected that both the subscription and the
     usage-data retention window had ended, so it is the newest entry in the log. */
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
      summary: 'MAG Gateway was removed from Scholar Gateway — the subscription had expired and the usage data retention period ended, so no historical data remains.',
      facts: [['Gateway', 'MAG Gateway'], ['Provider', 'MAG Publishing'], ['Subscription expired', '03/31/2024'], ['Retention ended', '03/31/2026']]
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

  function toOrgShape(o) {
    return {
      id: o.id,
      name: o.name,
      location: o.location,
      logo: o.logo,
      color: o.color || '#FFBD26',
      initials: o.name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('')
    }
  }

  /* Org object in the shape CFOHeader expects (name, location, logo, initials). */
  const org = toOrgShape(selected)

  const navSectionsV2 = [
    { label: 'Workspace', items: [
      { id: 'overview', label: 'Overview', icon: 'SpaceDashboardOutlined', href: 'CFO-Overview.dc.html' },
      { id: 'users', label: 'Users', icon: 'GroupsOutlined', href: 'CFO-Users.dc.html' },
      { id: 'access', label: 'Access methods', icon: 'LockOpenOutlined', href: 'CFO-Access Methods.dc.html' }
    ] },
    { label: 'Services', items: [
      { id: 'platforms', label: 'Platforms & Services', icon: 'WidgetsOutlined', href: 'CFO-Platforms & Services.dc.html' },
      { id: 'subs', label: 'Subscriptions', icon: 'ReceiptLongOutlined' },
      { id: 'gateway', label: 'Scholar Gateway', icon: 'AssistantOutlined', href: 'CFO-Scholar Gateway.dc.html' },
      { id: 'usage', label: 'Usage & Reports', icon: 'InsightsOutlined' }
    ] },
    { label: 'Administration', items: [
      { id: 'settings', label: 'Organization Settings', icon: 'InstitutionalSettingsOutlined', href: 'CFO-Organization Settings.dc.html' },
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
    branding, user, org, privacy, footerTooltip, navSections, navSectionsV2, activity, counts,
    orgList: ORG_LIST.map(toOrgShape),
    setSelectedOrgId: setSelectedOrgId
  }
})()
