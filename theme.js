/* Shared multi-brand theme table for the CONNECT registration flow.
   Values lifted verbatim from uploads/ThemeConfiguration/*.tokens.json.
   Sets window.__BRANDS (keyed by brand name) + window.__BRAND_ORDER. */
(function () {
  var L = 'assets/logos/';
  var B = {
    'CONNECT': {
      btn: '#006DCC', btnHover: '#00589E', link: '#006DCC', linkHover: '#00589E', secondary: '#006DCC',
      name: 'CONNECT', logoSize: 28, profileSize: 24, showName: false,
      logo: L + 'connect-default.svg', icon: L + 'connect-icon-default.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from CONNECT'
    },
    'Wiley': {
      btn: '#00D875', btnHover: '#007A76', link: '#00D875', linkHover: '#007A76', secondary: '#007A76',
      name: 'Wiley', logoSize: 44, profileSize: 32, showName: false,
      logo: L + 'org-wiley.svg', icon: L + 'org-square-wiley.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from Wiley'
    },
    'Sage': {
      btn: '#007D86', btnHover: '#006ACC', link: '#007D86', linkHover: '#006ACC', secondary: '#006ACC',
      name: 'Sage', logoSize: 40, profileSize: 36, showName: false,
      logo: L + 'org-sage.svg', icon: L + 'org-square-sage.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from Sage'
    },
    'Cabi': {
      btn: '#CD4400', btnHover: '#CD4400', link: '#1C0856', linkHover: '#1C0856', secondary: '#1C0856',
      name: 'CABI', logoSize: 44, profileSize: 24, showName: true,
      logo: L + 'org-cabi.svg', icon: L + 'org-square-cabi.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from Cabi'
    },
    'Gateway': {
      btn: '#35A0A4', btnHover: '#3C4B5D', link: '#35A0A4', linkHover: '#3C4B5D', secondary: '#3C4B5D',
      name: 'Scholar Gateway', logoSize: 36, profileSize: 32, showName: false,
      logo: L + 'org-gateway.svg', icon: L + 'org-square-gateway.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from Scholar Gateway'
    },
    'MAG': {
      btn: '#B30838', btnHover: '#E02424', link: '#B30838', linkHover: '#E02424', secondary: '#B30838',
      name: 'MAG Online Library', logoSize: 44, profileSize: 24, showName: true,
      logo: L + 'org-mag.svg', icon: L + 'org-square-mag.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from MAG Online Library'
    },
    'SCUP': {
      btn: '#F2B299', btnHover: '#F2B299', link: '#2E1A1A', linkHover: '#2E1A1A', secondary: '#2E1A1A',
      name: 'Scandinavian University Press', logoSize: 44, profileSize: 24, showName: true,
      logo: L + 'org-scup.svg', icon: L + 'org-square-scup.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from Scandinavian University Press'
    },
    'PB&J': {
      btn: '#30302F', btnHover: '#525250', link: '#2A3B4C', linkHover: '#525250', secondary: '#525250',
      name: 'PB&J', logoSize: 44, profileSize: 32, showName: false,
      logo: L + 'org-pbj.svg', icon: L + 'org-square-pbj.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from PB&J'
    },
    'Placeholder': {
      btn: '#2A3B4C', btnHover: '#3D5266', link: '#30302F', linkHover: '#3D5266', secondary: '#3D5266',
      name: '{Placeholder}', logoSize: 48, profileSize: 32, showName: true,
      logo: L + 'org-placeholder.svg', icon: L + 'org-square-placeholder.svg',
      marketing: 'I\u2019d like to receive occasional event announcements, surveys and offers from PB&J'
    }
  };
  window.__BRANDS = B;
  window.__BRAND_ORDER = ['CONNECT', 'Wiley', 'Sage', 'Cabi', 'Gateway', 'MAG', 'SCUP', 'PB&J', 'Placeholder'];
  window.__getBrand = function (name) {
    var b = B[name] || B.CONNECT;
    // resolved header logo: icon+name when showName, else full logo alone
    return Object.assign({}, b, {
      logoSrc: b.showName ? b.icon : b.logo,
      logoH: b.logoSize + 'px',
      profileH: b.profileSize + 'px'
    });
  };
})();
