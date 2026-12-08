/**
 * 3D Cartoon-Inspired SVG Artwork Library
 * All characters, animals, environments, bins, and illustrated action cards
 * are pure vector graphics with radial shading and glossy highlights.
 */
window.LuluArt = (function () {
  var idCounter = 0;
  function uid(prefix) {
    idCounter += 1;
    return (prefix || 'g') + '_' + idCounter;
  }

  function lulu(options) {
    var opts = options || {};
    var wave = opts.wave !== false;
    var celebrate = !!opts.celebrate;
    var skin = uid('skin');
    var hair = uid('hair');
    var dress = uid('dress');

    return (
      '<svg viewBox="0 0 220 250" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<radialGradient id="' + skin + '" cx="42%" cy="34%" r="65%">' +
      '<stop offset="0%" stop-color="#FFEAD5"/><stop offset="100%" stop-color="#FDBA8C"/>' +
      '</radialGradient>' +
      '<linearGradient id="' + hair + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#78350F"/><stop offset="100%" stop-color="#451A03"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + dress + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#16A34A"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<ellipse cx="110" cy="236" rx="54" ry="10" fill="rgba(0,0,0,0.16)"/>' +
      // Pigtails
      '<circle cx="46" cy="94" r="24" fill="url(#' + hair + ')" stroke="#2E1005" stroke-width="3"/>' +
      '<circle cx="174" cy="94" r="24" fill="url(#' + hair + ')" stroke="#2E1005" stroke-width="3"/>' +
      // Flower hair ties
      '<circle cx="66" cy="86" r="10" fill="#FB7185" stroke="#FFF" stroke-width="2.5"/>' +
      '<circle cx="66" cy="86" r="4" fill="#FACC15"/>' +
      '<circle cx="154" cy="86" r="10" fill="#FB7185" stroke="#FFF" stroke-width="2.5"/>' +
      '<circle cx="154" cy="86" r="4" fill="#FACC15"/>' +
      // Legs & Shoes
      '<rect x="85" y="192" width="16" height="32" rx="8" fill="url(#' + skin + ')" stroke="#9A3412" stroke-width="2.5"/>' +
      '<rect x="119" y="192" width="16" height="32" rx="8" fill="url(#' + skin + ')" stroke="#9A3412" stroke-width="2.5"/>' +
      '<ellipse cx="91" cy="226" rx="16" ry="9" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>' +
      '<ellipse cx="129" cy="226" rx="16" ry="9" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>' +
      // Dress / Explorer Overalls
      '<path d="M74 134 C72 118 148 118 146 134 L160 198 C160 206 60 206 60 198 Z" fill="url(#' + dress + ')" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="110" cy="166" r="14" fill="#FEF08A" stroke="#15803D" stroke-width="2.5"/>' +
      '<path d="M110 156 C115 162 116 170 110 174 C104 170 105 162 110 156 Z" fill="#22C55E"/>' +
      // Left Arm (Waving or Cheering)
      '<g class="' + (wave ? 'lulu-arm-wave' : '') + '">' +
      '<path d="' + (celebrate ? 'M76 138 Q42 104 38 78' : 'M76 142 Q40 120 34 86') + '" fill="none" stroke="url(#' + skin + ')" stroke-width="18" stroke-linecap="round"/>' +
      '<path d="' + (celebrate ? 'M76 138 Q42 104 38 78' : 'M76 142 Q40 120 34 86') + '" fill="none" stroke="#C2784A" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="' + (celebrate ? 38 : 34) + '" cy="' + (celebrate ? 78 : 86) + '" r="12" fill="url(#' + skin + ')" stroke="#9A3412" stroke-width="2.5"/>' +
      '</g>' +
      // Right Arm
      '<path d="' + (celebrate ? 'M144 138 Q178 104 182 78' : 'M144 142 Q172 164 166 184') + '" fill="none" stroke="url(#' + skin + ')" stroke-width="18" stroke-linecap="round"/>' +
      '<circle cx="' + (celebrate ? 182 : 166) + '" cy="' + (celebrate ? 78 : 184) + '" r="12" fill="url(#' + skin + ')" stroke="#9A3412" stroke-width="2.5"/>' +
      // Head
      '<circle cx="110" cy="84" r="52" fill="url(#' + skin + ')" stroke="#9A3412" stroke-width="3.5"/>' +
      // Hair Bangs
      '<path d="M58 80 C62 36 158 36 162 80 C145 58 124 62 110 72 C96 62 75 58 58 80 Z" fill="url(#' + hair + ')" stroke="#2E1005" stroke-width="3"/>' +
      // Explorer Hat Leaf Pin
      '<ellipse cx="110" cy="36" rx="34" ry="12" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
      '<path d="M84 36 C86 16 134 16 136 36 Z" fill="#FDE047" stroke="#B45309" stroke-width="3"/>' +
      // Cute Eyes
      '<g class="char-eyes">' +
      '<ellipse cx="90" cy="88" rx="9" ry="11" fill="#1E293B"/>' +
      '<ellipse cx="130" cy="88" rx="9" ry="11" fill="#1E293B"/>' +
      '<circle cx="93" cy="84" r="3.5" fill="#FFFFFF"/>' +
      '<circle cx="133" cy="84" r="3.5" fill="#FFFFFF"/>' +
      '<circle cx="87" cy="93" r="1.8" fill="#FFFFFF"/>' +
      '<circle cx="127" cy="93" r="1.8" fill="#FFFFFF"/>' +
      '</g>' +
      // Rosy Cheeks
      '<ellipse cx="74" cy="100" rx="9" ry="5" fill="#FB7185" opacity="0.45"/>' +
      '<ellipse cx="146" cy="100" rx="9" ry="5" fill="#FB7185" opacity="0.45"/>' +
      // Nose & Smile / Talking Mouth
      '<circle cx="110" cy="97" r="3" fill="#E09F7D"/>' +
      '<ellipse cx="110" cy="110" rx="11" ry="6" fill="#E11D48" stroke="#881337" stroke-width="2" class="lulu-mouth"/>' +
      '<path d="M102 108 Q110 105 118 108" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
      '</svg>'
    );
  }

  function rabbit() {
    var fur = uid('rab');
    return (
      '<svg viewBox="0 0 160 170" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="' + fur + '" cx="40%" cy="35%" r="68%">' +
      '<stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#FDE68A"/>' +
      '</radialGradient></defs>' +
      '<ellipse cx="80" cy="156" rx="42" ry="8" fill="rgba(0,0,0,0.14)"/>' +
      // Ears
      '<ellipse cx="58" cy="40" rx="14" ry="34" transform="rotate(-12 58 40)" fill="url(#' + fur + ')" stroke="#B45309" stroke-width="3"/>' +
      '<ellipse cx="58" cy="42" rx="7" ry="22" transform="rotate(-12 58 42)" fill="#FDA4AF"/>' +
      '<ellipse cx="102" cy="40" rx="14" ry="34" transform="rotate(12 102 40)" fill="url(#' + fur + ')" stroke="#B45309" stroke-width="3"/>' +
      '<ellipse cx="102" cy="42" rx="7" ry="22" transform="rotate(12 102 42)" fill="#FDA4AF"/>' +
      // Body & Head
      '<ellipse cx="80" cy="126" rx="36" ry="30" fill="url(#' + fur + ')" stroke="#B45309" stroke-width="3"/>' +
      '<circle cx="80" cy="84" r="36" fill="url(#' + fur + ')" stroke="#B45309" stroke-width="3"/>' +
      '<ellipse cx="80" cy="130" rx="20" ry="18" fill="#FFFBEB"/>' +
      // Eyes
      '<g class="char-eyes">' +
      '<circle cx="67" cy="80" r="6.5" fill="#1E293B"/>' +
      '<circle cx="93" cy="80" r="6.5" fill="#1E293B"/>' +
      '<circle cx="69" cy="77.5" r="2.4" fill="#FFF"/>' +
      '<circle cx="95" cy="77.5" r="2.4" fill="#FFF"/>' +
      '</g>' +
      '<ellipse cx="56" cy="90" rx="6" ry="3.5" fill="#FB7185" opacity="0.5"/>' +
      '<ellipse cx="104" cy="90" rx="6" ry="3.5" fill="#FB7185" opacity="0.5"/>' +
      '<polygon points="75,89 85,89 80,95" fill="#FB7185"/>' +
      '<path d="M72 99 Q80 106 88 99" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>' +
      // Carrot
      '<path d="M104 114 L132 104 L116 130 Z" fill="#F97316" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M126 100 C130 92 138 96 132 104 C140 100 144 108 134 110" fill="#22C55E" stroke="#15803D" stroke-width="2"/>' +
      '</svg>'
    );
  }

  function bird() {
    var sky = uid('brd');
    return (
      '<svg viewBox="0 0 150 140" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="' + sky + '" cx="35%" cy="30%" r="70%">' +
      '<stop offset="0%" stop-color="#7DD3FC"/><stop offset="100%" stop-color="#0284C7"/>' +
      '</radialGradient></defs>' +
      '<ellipse cx="75" cy="126" rx="32" ry="7" fill="rgba(0,0,0,0.14)"/>' +
      // Tail & Wing
      '<path d="M34 86 L12 72 L18 96 Z" fill="#0369A1" stroke="#0C4A6E" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="76" cy="72" r="38" fill="url(#' + sky + ')" stroke="#075985" stroke-width="3"/>' +
      '<ellipse cx="82" cy="84" rx="22" ry="20" fill="#FEF08A"/>' +
      // Crest
      '<path d="M68 35 Q76 18 86 32 Q94 22 92 38" fill="#38BDF8" stroke="#075985" stroke-width="2.5" stroke-linecap="round"/>' +
      // Wing
      '<path d="M48 72 C36 62 34 94 64 92 C72 90 66 70 48 72 Z" fill="#38BDF8" stroke="#075985" stroke-width="2.5"/>' +
      // Eyes & Beak
      '<g class="char-eyes">' +
      '<circle cx="88" cy="60" r="6" fill="#1E293B"/>' +
      '<circle cx="90" cy="58" r="2.2" fill="#FFF"/>' +
      '</g>' +
      '<polygon points="108,62 132,68 108,76" fill="#F59E0B" stroke="#92400E" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M66 108 V122 M86 108 V122" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function turtle() {
    var sh = uid('shl');
    return (
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="' + sh + '" cx="45%" cy="35%" r="65%">' +
      '<stop offset="0%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#15803D"/>' +
      '</radialGradient></defs>' +
      // Flippers
      '<ellipse cx="44" cy="96" rx="22" ry="11" transform="rotate(24 44 96)" fill="#86EFAC" stroke="#166534" stroke-width="3"/>' +
      '<ellipse cx="114" cy="96" rx="22" ry="11" transform="rotate(-24 114 96)" fill="#86EFAC" stroke="#166534" stroke-width="3"/>' +
      // Head
      '<circle cx="138" cy="68" r="22" fill="#86EFAC" stroke="#166534" stroke-width="3"/>' +
      '<g class="char-eyes">' +
      '<circle cx="144" cy="63" r="5" fill="#1E293B"/>' +
      '<circle cx="145.5" cy="61.5" r="1.8" fill="#FFF"/>' +
      '</g>' +
      '<path d="M138 75 Q146 80 154 73" fill="none" stroke="#14532D" stroke-width="2.5" stroke-linecap="round"/>' +
      // Shell
      '<path d="M28 84 C28 32 124 32 124 84 Z" fill="url(#' + sh + ')" stroke="#14532D" stroke-width="3.5"/>' +
      '<path d="M24 84 H128 C128 96 24 96 24 84 Z" fill="#FDE047" stroke="#A16207" stroke-width="3"/>' +
      '<circle cx="60" cy="60" r="10" fill="#86EFAC" opacity="0.55"/>' +
      '<circle cx="92" cy="58" r="11" fill="#86EFAC" opacity="0.55"/>' +
      '<circle cx="76" cy="44" r="8" fill="#FEF08A" opacity="0.6"/>' +
      '</svg>'
    );
  }

  function fish() {
    var fb = uid('fsh');
    return (
      '<svg viewBox="0 0 150 120" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><radialGradient id="' + fb + '" cx="40%" cy="35%" r="65%">' +
      '<stop offset="0%" stop-color="#FDBA74"/><stop offset="100%" stop-color="#EA580C"/>' +
      '</radialGradient></defs>' +
      '<path d="M36 60 L10 34 L16 60 L10 86 Z" fill="#FB923C" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="82" cy="60" rx="48" ry="34" fill="url(#' + fb + ')" stroke="#9A3412" stroke-width="3"/>' +
      '<path d="M68 28 Q82 10 96 30" fill="#FACC15" stroke="#9A3412" stroke-width="2.5"/>' +
      '<path d="M74 30 C64 46 64 74 74 90" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>' +
      '<g class="char-eyes">' +
      '<circle cx="108" cy="52" r="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
      '<circle cx="110" cy="52" r="4" fill="#1E293B"/>' +
      '<circle cx="111.5" cy="50" r="1.6" fill="#FFF"/>' +
      '</g>' +
      '<path d="M106 68 Q114 74 122 68" fill="none" stroke="#7C2D12" stroke-width="2.8" stroke-linecap="round"/>' +
      '<circle cx="136" cy="36" r="5" fill="#E0F2FE" opacity="0.8"/>' +
      '<circle cx="142" cy="22" r="3.5" fill="#E0F2FE" opacity="0.8"/>' +
      '</svg>'
    );
  }

  function star(filled) {
    return (
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M24 4 L29.8 16.5 L43.5 18.2 L33.4 27.6 L36.1 41.2 L24 34.5 L11.9 41.2 L14.6 27.6 L4.5 18.2 L18.2 16.5 Z" ' +
      'fill="' + (filled ? '#FACC15' : '#E2E8F0') + '" stroke="' + (filled ? '#B45309' : '#94A3B8') + '" stroke-width="3" stroke-linejoin="round"/>' +
      (filled ? '<path d="M24 9 L27 17 L19 19 Z" fill="#FEF9C3" opacity="0.8"/>' : '') +
      '</svg>'
    );
  }

  function checkIcon() {
    return (
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M9 21 L17 29 L31 12" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  function crossIcon() {
    return (
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M11 11 L29 29 M29 11 L11 29" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function natureBackdrop() {
    return (
      '<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%" xmlns="http://www.w3.org/2000/svg">' +
      // Sun
      '<g transform="translate(1040,110)">' +
      '<g class="sun-rays">' +
      '<circle cx="0" cy="0" r="68" fill="none" stroke="#FDE047" stroke-width="10" stroke-dasharray="14 18" stroke-linecap="round"/>' +
      '</g>' +
      '<circle cx="0" cy="0" r="48" fill="#FACC15" stroke="#FEF9C3" stroke-width="6"/>' +
      '</g>' +
      // Fluffy Clouds
      '<g style="animation: floatCloud 18s ease-in-out infinite" opacity="0.9">' +
      '<path d="M140 130 Q140 95 178 95 Q195 70 230 78 Q265 68 280 98 Q312 100 312 130 Z" fill="#FFFFFF"/>' +
      '<path d="M560 96 Q560 66 594 66 Q612 45 642 52 Q672 44 686 70 Q714 72 714 96 Z" fill="#FFFFFF"/>' +
      '</g>' +
      // Rolling Hills
      '<path d="M0 540 Q320 440 640 530 T1200 500 L1200 700 L0 700 Z" fill="#4ADE80"/>' +
      '<path d="M0 590 Q380 510 760 590 T1200 560 L1200 700 L0 700 Z" fill="#22C55E"/>' +
      // Cute Trees
      '<g transform="translate(95,430)"><rect x="-12" y="45" width="24" height="70" rx="10" fill="#92400E"/><circle cx="0" cy="25" r="48" fill="#16A34A"/><circle cx="-26" cy="40" r="32" fill="#22C55E"/><circle cx="28" cy="38" r="30" fill="#4ADE80"/></g>' +
      '<g transform="translate(1090,445)"><rect x="-12" y="40" width="24" height="65" rx="10" fill="#92400E"/><circle cx="0" cy="20" r="44" fill="#15803D"/><circle cx="-24" cy="36" r="28" fill="#22C55E"/><circle cx="24" cy="34" r="28" fill="#4ADE80"/></g>' +
      // Flowers
      '<circle cx="260" cy="610" r="9" fill="#FB7185"/><circle cx="260" cy="610" r="4" fill="#FACC15"/>' +
      '<circle cx="940" cy="625" r="10" fill="#F472B6"/><circle cx="940" cy="625" r="4.5" fill="#FACC15"/>' +
      '<circle cx="460" cy="642" r="8" fill="#FEF08A"/><circle cx="460" cy="642" r="3.5" fill="#F97316"/>' +
      '</svg>'
    );
  }

  function mapIcon(kind) {
    if (kind === 'recycling') {
      return (
        '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="65" cy="70" r="46" fill="#BBF7D0" opacity="0.35"/>' +
        '<g transform="translate(10,12) scale(0.7)">' + rabbit() + '</g>' +
        '<g transform="translate(115,24)">' +
        '<rect x="6" y="20" width="68" height="74" rx="14" fill="#3B82F6" stroke="#FFF" stroke-width="4"/>' +
        '<rect x="0" y="10" width="80" height="16" rx="8" fill="#60A5FA" stroke="#FFF" stroke-width="4"/>' +
        '<path d="M40 38 L52 56 H28 Z" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linejoin="round"/>' +
        '</g></svg>'
      );
    }
    if (kind === 'garden') {
      return (
        '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<g transform="translate(10,16) scale(0.72)">' + bird() + '</g>' +
        '<g transform="translate(118,20)">' +
        '<path d="M42 98 V56" stroke="#15803D" stroke-width="8" stroke-linecap="round"/>' +
        '<ellipse cx="26" cy="78" rx="16" ry="8" transform="rotate(-25 26 78)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
        '<circle cx="42" cy="36" r="14" fill="#FB7185" stroke="#FFF" stroke-width="3"/>' +
        '<circle cx="24" cy="48" r="13" fill="#F472B6" stroke="#FFF" stroke-width="3"/>' +
        '<circle cx="60" cy="48" r="13" fill="#F472B6" stroke="#FFF" stroke-width="3"/>' +
        '<circle cx="42" cy="46" r="11" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
        '</g></svg>'
      );
    }
    if (kind === 'ocean') {
      return (
        '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
        '<g transform="translate(4,18) scale(0.64)">' + turtle() + '</g>' +
        '<g transform="translate(116,32) scale(0.58)">' + fish() + '</g>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="26" y="42" width="46" height="68" rx="10" fill="#FEF08A" stroke="#FFF" stroke-width="3"/>' +
      '<rect x="36" y="54" width="10" height="12" rx="3" fill="#38BDF8"/>' +
      '<rect x="52" y="54" width="10" height="12" rx="3" fill="#38BDF8"/>' +
      '<rect x="78" y="24" width="52" height="86" rx="12" fill="#93C5FD" stroke="#FFF" stroke-width="3"/>' +
      '<rect x="90" y="38" width="12" height="14" rx="3" fill="#FEF9C3"/>' +
      '<rect x="108" y="38" width="12" height="14" rx="3" fill="#FEF9C3"/>' +
      '<circle cx="168" cy="78" r="24" fill="#4ADE80" stroke="#FFF" stroke-width="3"/>' +
      '<rect x="163" y="92" width="10" height="20" rx="4" fill="#92400E"/>' +
      '</svg>'
    );
  }

  function recycleBin(type) {
    var symbol = '';
    var fill = '#3B82F6';
    var lid = '#60A5FA';
    if (type === 'plastic') {
      fill = '#2563EB';
      lid = '#93C5FD';
      // Bottle symbol
      symbol =
        '<rect x="48" y="56" width="24" height="44" rx="8" fill="#FFFFFF" opacity="0.95"/>' +
        '<rect x="54" y="46" width="12" height="12" rx="3" fill="#DBEAFE"/>' +
        '<rect x="48" y="72" width="24" height="10" fill="#38BDF8"/>';
    } else if (type === 'paper') {
      fill = '#D97706';
      lid = '#FDE047';
      // Paper sheet symbol
      symbol =
        '<rect x="42" y="52" width="36" height="44" rx="5" fill="#FFFFFF" opacity="0.95"/>' +
        '<line x1="49" y1="64" x2="71" y2="64" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="49" y1="76" x2="71" y2="76" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="49" y1="88" x2="64" y2="88" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>';
    } else {
      fill = '#15803D';
      lid = '#86EFAC';
      // Apple core / leaf symbol
      symbol =
        '<circle cx="60" cy="76" r="18" fill="#FFFFFF" opacity="0.95"/>' +
        '<path d="M60 58 C65 48 74 50 70 58" fill="#4ADE80" stroke="#166534" stroke-width="2.5"/>' +
        '<circle cx="60" cy="76" r="10" fill="#EF4444"/>';
    }

    return (
      '<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="20" y="30" width="80" height="88" rx="16" fill="' + fill + '" stroke="#FFFFFF" stroke-width="4"/>' +
      '<rect x="12" y="18" width="96" height="18" rx="9" fill="' + lid + '" stroke="#FFFFFF" stroke-width="4"/>' +
      '<rect x="46" y="8" width="28" height="12" rx="6" fill="' + lid + '" stroke="#FFFFFF" stroke-width="3.5"/>' +
      symbol +
      '</svg>'
    );
  }

  function trashItem(itemKey) {
    switch (itemKey) {
      case 'plastic_bottle':
        return (
          '<svg viewBox="0 0 100 100">' +
          '<rect x="34" y="26" width="32" height="62" rx="12" fill="#60A5FA" stroke="#1E3A8A" stroke-width="3.5"/>' +
          '<rect x="41" y="12" width="18" height="16" rx="4" fill="#EF4444" stroke="#7F1D1D" stroke-width="3"/>' +
          '<rect x="34" y="46" width="32" height="16" fill="#DBEAFE"/>' +
          '<line x1="42" y1="34" x2="42" y2="78" stroke="#FFF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>' +
          '</svg>'
        );
      case 'plastic_cup':
        return (
          '<svg viewBox="0 0 100 100">' +
          '<path d="M26 32 H74 L66 86 H34 Z" fill="#38BDF8" stroke="#075985" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<ellipse cx="50" cy="32" rx="26" ry="7" fill="#BAE6FD" stroke="#075985" stroke-width="3"/>' +
          '<path d="M56 32 L68 10" stroke="#FB7185" stroke-width="6" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'paper_box':
        return (
          '<svg viewBox="0 0 100 100">' +
          '<rect x="20" y="34" width="60" height="50" rx="8" fill="#FBBF24" stroke="#92400E" stroke-width="3.5"/>' +
          '<path d="M20 34 L34 18 H84 L80 34 Z" fill="#FDE68A" stroke="#92400E" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<line x1="40" y1="54" x2="60" y2="54" stroke="#FFF" stroke-width="5" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'paper_sheet':
        return (
          '<svg viewBox="0 0 100 100">' +
          '<rect x="24" y="14" width="52" height="72" rx="8" fill="#FFFBEB" stroke="#B45309" stroke-width="3.5"/>' +
          '<line x1="34" y1="32" x2="66" y2="32" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>' +
          '<line x1="34" y1="48" x2="66" y2="48" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="34" y1="64" x2="56" y2="64" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'apple_core':
        return (
          '<svg viewBox="0 0 100 100">' +
          '<path d="M50 24 V14" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M52 18 C62 10 70 16 62 24" fill="#22C55E" stroke="#14532D" stroke-width="2.5"/>' +
          '<circle cx="50" cy="54" r="28" fill="#EF4444" stroke="#7F1D1D" stroke-width="3.5"/>' +
          '<circle cx="40" cy="44" r="7" fill="#FCA5A5" opacity="0.65"/>' +
          '</svg>'
        );
      case 'banana_peel':
      default:
        return (
          '<svg viewBox="0 0 100 100">' +
          '<path d="M24 72 C34 30 66 20 80 34 C66 48 54 68 38 82 Z" fill="#FACC15" stroke="#A16207" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M46 48 C62 56 76 68 82 80 C66 78 52 68 42 58 Z" fill="#FEF08A" stroke="#A16207" stroke-width="3" stroke-linejoin="round"/>' +
          '<rect x="74" y="26" width="8" height="10" rx="3" fill="#78350F"/>' +
          '</svg>'
        );
    }
  }

  /* Illustrated Choice & Scene Cards for Garden, Ocean, Clean City */
  function sceneCard(artKey) {
    switch (artKey) {
      // --- GARDEN STAGE SCENES ---
      case 'garden_thirsty':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<circle cx="300" cy="46" r="28" fill="#FACC15" stroke="#FEF08A" stroke-width="5"/>' +
          '<rect x="0" y="150" width="360" height="50" rx="16" fill="#4ADE80"/>' +
          '<path d="M175 156 Q160 110 192 92" fill="none" stroke="#65A30D" stroke-width="9" stroke-linecap="round"/>' +
          '<circle cx="196" cy="94" r="18" fill="#FDA4AF" stroke="#E11D48" stroke-width="3"/>' +
          '<circle cx="196" cy="94" r="8" fill="#FDE047"/>' +
          // Sweat/thirsty drop
          '<path d="M236 62 C244 74 246 84 236 88 C226 84 228 74 236 62 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
          '</svg>'
        );
      case 'garden_bloom':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<rect x="0" y="150" width="360" height="50" rx="16" fill="#22C55E"/>' +
          '<path d="M180 156 V84" stroke="#15803D" stroke-width="10" stroke-linecap="round"/>' +
          '<ellipse cx="156" cy="122" rx="22" ry="11" transform="rotate(-24 156 122)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
          '<ellipse cx="204" cy="118" rx="22" ry="11" transform="rotate(24 204 118)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
          '<circle cx="180" cy="54" r="20" fill="#FB7185" stroke="#FFF" stroke-width="3"/>' +
          '<circle cx="154" cy="74" r="20" fill="#F472B6" stroke="#FFF" stroke-width="3"/>' +
          '<circle cx="206" cy="74" r="20" fill="#F472B6" stroke="#FFF" stroke-width="3"/>' +
          '<circle cx="164" cy="96" r="18" fill="#FB7185" stroke="#FFF" stroke-width="3"/>' +
          '<circle cx="196" cy="96" r="18" fill="#FB7185" stroke="#FFF" stroke-width="3"/>' +
          '<circle cx="180" cy="76" r="16" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
          '</svg>'
        );
      case 'garden_soil':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<rect x="0" y="148" width="360" height="52" rx="16" fill="#4ADE80"/>' +
          '<ellipse cx="180" cy="154" rx="88" ry="26" fill="#92400E" stroke="#78350F" stroke-width="4"/>' +
          '<circle cx="155" cy="148" r="5" fill="#78350F"/>' +
          '<circle cx="200" cy="152" r="6" fill="#78350F"/>' +
          '</svg>'
        );
      case 'garden_sprout':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<rect x="0" y="148" width="360" height="52" rx="16" fill="#22C55E"/>' +
          '<ellipse cx="180" cy="154" rx="88" ry="26" fill="#92400E" stroke="#78350F" stroke-width="4"/>' +
          '<path d="M180 148 V86" stroke="#16A34A" stroke-width="10" stroke-linecap="round"/>' +
          '<ellipse cx="152" cy="96" rx="26" ry="14" transform="rotate(-25 152 96)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
          '<ellipse cx="208" cy="96" rx="26" ry="14" transform="rotate(25 208 96)" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
          '</svg>'
        );
      case 'watering_can':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<rect x="34" y="54" width="58" height="50" rx="14" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/>' +
          '<path d="M92 66 L122 44 L126 54 L92 84 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M40 54 C30 28 74 28 76 54" fill="none" stroke="#0369A1" stroke-width="7" stroke-linecap="round"/>' +
          '<circle cx="122" cy="70" r="5" fill="#7DD3FC"/>' +
          '<circle cx="114" cy="84" r="5" fill="#7DD3FC"/>' +
          '<circle cx="128" cy="86" r="5" fill="#7DD3FC"/>' +
          '</svg>'
        );
      case 'stomp_boot':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<path d="M44 26 H76 V76 L106 84 C114 86 114 104 102 104 H42 Z" fill="#64748B" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
          '<line x1="22" y1="22" x2="118" y2="118" stroke="#EF4444" stroke-width="10" stroke-linecap="round" opacity="0.82"/>' +
          '</svg>'
        );
      case 'plant_seeds':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<rect x="36" y="24" width="68" height="74" rx="14" fill="#FEF08A" stroke="#B45309" stroke-width="4"/>' +
          '<path d="M70 76 V52" stroke="#16A34A" stroke-width="6" stroke-linecap="round"/>' +
          '<ellipse cx="58" cy="56" rx="12" ry="7" transform="rotate(-24 58 56)" fill="#4ADE80"/>' +
          '<ellipse cx="82" cy="56" rx="12" ry="7" transform="rotate(24 82 56)" fill="#4ADE80"/>' +
          '<ellipse cx="56" cy="112" rx="7" ry="10" fill="#78350F"/>' +
          '<ellipse cx="82" cy="114" rx="7" ry="10" fill="#78350F"/>' +
          '</svg>'
        );
      case 'pour_trash':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<rect x="46" y="34" width="44" height="62" rx="10" fill="#EF4444" stroke="#7F1D1D" stroke-width="4" transform="rotate(-18 68 65)"/>' +
          '<circle cx="48" cy="108" r="8" fill="#64748B"/>' +
          '<circle cx="72" cy="114" r="9" fill="#64748B"/>' +
          '<circle cx="94" cy="106" r="7" fill="#64748B"/>' +
          '</svg>'
        );
      case 'sun_care':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<circle cx="70" cy="64" r="30" fill="#FACC15" stroke="#D97706" stroke-width="4"/>' +
          '<circle cx="70" cy="64" r="44" fill="none" stroke="#FDE047" stroke-width="8" stroke-dasharray="10 12" stroke-linecap="round"/>' +
          '<path d="M60 112 Q70 98 80 112" fill="none" stroke="#22C55E" stroke-width="6" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'scissors_cut':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<circle cx="44" cy="96" r="14" fill="none" stroke="#EF4444" stroke-width="6"/>' +
          '<circle cx="92" cy="96" r="14" fill="none" stroke="#EF4444" stroke-width="6"/>' +
          '<path d="M52 84 L88 26 M84 84 L48 26" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'butterfly_friend':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<ellipse cx="48" cy="54" rx="22" ry="26" transform="rotate(-18 48 54)" fill="#F472B6" stroke="#9D174D" stroke-width="3"/>' +
          '<ellipse cx="92" cy="54" rx="22" ry="26" transform="rotate(18 92 54)" fill="#F472B6" stroke="#9D174D" stroke-width="3"/>' +
          '<ellipse cx="52" cy="84" rx="16" ry="18" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
          '<ellipse cx="88" cy="84" rx="16" ry="18" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
          '<rect x="65" y="44" width="10" height="52" rx="5" fill="#1E293B"/>' +
          '</svg>'
        );

      // --- OCEAN STAGE SCENES ---
      case 'ocean_turtle_plastic':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<g transform="translate(40,36) scale(0.95)">' + turtle() + '</g>' +
          '<rect x="246" y="64" width="38" height="62" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="3" transform="rotate(18 265 95)" opacity="0.88"/>' +
          '<path d="M236 126 Q266 106 296 128 L286 154 H246 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" opacity="0.82"/>' +
          '</svg>'
        );
      case 'ocean_clean_turtle':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<g transform="translate(92,34) scale(1.0)">' + turtle() + '</g>' +
          '<circle cx="64" cy="70" r="10" fill="#E0F2FE" opacity="0.8"/>' +
          '<circle cx="290" cy="60" r="12" fill="#E0F2FE" opacity="0.8"/>' +
          '<circle cx="305" cy="96" r="8" fill="#E0F2FE" opacity="0.8"/>' +
          '</svg>'
        );
      case 'ocean_fish_net':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<g transform="translate(86,44) scale(0.95)">' + fish() + '</g>' +
          '<path d="M120 40 L230 150 M155 36 L245 130 M115 80 L235 80 M125 115 L235 115" stroke="#CBD5E1" stroke-width="4" stroke-dasharray="8 6"/>' +
          '</svg>'
        );
      case 'ocean_clean_fish':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<g transform="translate(56,42) scale(0.9)">' + fish() + '</g>' +
          '<g transform="translate(184,54) scale(0.76)">' + fish() + '</g>' +
          '<path d="M40 190 Q54 140 68 190 M84 190 Q98 150 112 190" fill="none" stroke="#FB7185" stroke-width="10" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'cleanup_net':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<path d="M26 114 L64 76" stroke="#92400E" stroke-width="10" stroke-linecap="round"/>' +
          '<circle cx="84" cy="54" r="34" fill="#E0F2FE" stroke="#0284C7" stroke-width="6"/>' +
          '<path d="M62 44 H106 M60 60 H108 M76 28 V80 M94 28 V80" stroke="#38BDF8" stroke-width="3"/>' +
          '</svg>'
        );
      case 'throw_bottle_sea':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<path d="M18 96 Q44 82 70 96 T122 96 V122 H18 Z" fill="#0284C7"/>' +
          '<rect x="56" y="24" width="24" height="44" rx="8" fill="#60A5FA" stroke="#1E3A8A" stroke-width="3" transform="rotate(24 68 46)"/>' +
          '<path d="M70 72 V88" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'beach_bin':
        return recycleBin('plastic');
      case 'litter_sand':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<path d="M16 96 Q70 76 124 96 V124 H16 Z" fill="#FDE68A"/>' +
          '<rect x="36" y="76" width="26" height="16" rx="4" fill="#EF4444" transform="rotate(-14 49 84)"/>' +
          '<rect x="76" y="72" width="24" height="18" rx="4" fill="#38BDF8" transform="rotate(18 88 81)"/>' +
          '</svg>'
        );
      case 'free_fish':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<g transform="translate(10,20) scale(0.75)">' + fish() + '</g>' +
          '<circle cx="106" cy="36" r="14" fill="#4ADE80" stroke="#FFF" stroke-width="3"/>' +
          '<path d="M99 36 L104 41 L113 31" fill="none" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'oil_spill':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<rect x="44" y="26" width="48" height="62" rx="8" fill="#334155" stroke="#0F172A" stroke-width="3.5" transform="rotate(-16 68 57)"/>' +
          '<ellipse cx="76" cy="108" rx="38" ry="12" fill="#1E293B"/>' +
          '</svg>'
        );

      // --- CLEAN CITY STAGE SCENES ---
      case 'city_sky':
        return (
          '<svg viewBox="0 0 360 200">' +
          '<rect x="24" y="64" width="68" height="116" rx="10" fill="#93C5FD" stroke="#FFF" stroke-width="3"/>' +
          '<rect x="110" y="34" width="84" height="146" rx="10" fill="#FDE68A" stroke="#FFF" stroke-width="3"/>' +
          '<rect x="212" y="78" width="66" height="102" rx="10" fill="#A5B4FC" stroke="#FFF" stroke-width="3"/>' +
          '<rect x="0" y="168" width="360" height="32" fill="#475569"/>' +
          '</svg>'
        );
      case 'city_bicycle':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<circle cx="38" cy="96" r="22" fill="none" stroke="#16A34A" stroke-width="7"/>' +
          '<circle cx="102" cy="96" r="22" fill="none" stroke="#16A34A" stroke-width="7"/>' +
          '<path d="M38 96 L64 60 H92 L102 96 M64 60 L72 96 H38" fill="none" stroke="#22C55E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M88 46 H102" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>' +
          '</svg>'
        );
      case 'city_smoky_car':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<circle cx="24" cy="54" r="14" fill="#64748B" opacity="0.7"/>' +
          '<circle cx="36" cy="36" r="16" fill="#475569" opacity="0.6"/>' +
          '<rect x="42" y="68" width="76" height="32" rx="10" fill="#EF4444" stroke="#7F1D1D" stroke-width="3"/>' +
          '<path d="M54 68 L66 48 H98 L108 68 Z" fill="#FCA5A5" stroke="#7F1D1D" stroke-width="3"/>' +
          '<circle cx="60" cy="102" r="11" fill="#1E293B"/>' +
          '<circle cx="100" cy="102" r="11" fill="#1E293B"/>' +
          '</svg>'
        );
      case 'light_off':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<rect x="42" y="24" width="56" height="92" rx="14" fill="#E2E8F0" stroke="#64748B" stroke-width="4"/>' +
          '<rect x="56" y="44" width="28" height="48" rx="8" fill="#22C55E" stroke="#14532D" stroke-width="3"/>' +
          '<circle cx="70" cy="76" r="7" fill="#FFFFFF"/>' +
          '</svg>'
        );
      case 'light_waste':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<circle cx="70" cy="56" r="28" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
          '<rect x="56" y="84" width="28" height="22" rx="6" fill="#94A3B8" stroke="#475569" stroke-width="3"/>' +
          '<circle cx="70" cy="56" r="42" fill="none" stroke="#FDE047" stroke-width="6" stroke-dasharray="10 10"/>' +
          '</svg>'
        );
      case 'save_water':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<path d="M26 56 H84 C94 56 96 68 96 76 H78" fill="none" stroke="#64748B" stroke-width="14" stroke-linecap="round"/>' +
          '<rect x="46" y="34" width="24" height="10" rx="4" fill="#22C55E"/>' +
          '<path d="M87 92 C94 102 95 110 87 114 C79 110 80 102 87 92 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
          '</svg>'
        );
      case 'waste_water':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<path d="M26 48 H84 C94 48 96 60 96 68 H78" fill="none" stroke="#64748B" stroke-width="14" stroke-linecap="round"/>' +
          '<path d="M80 72 L70 120 H104 L94 72 Z" fill="#38BDF8" opacity="0.85"/>' +
          '<rect x="46" y="26" width="24" height="10" rx="4" fill="#EF4444"/>' +
          '</svg>'
        );
      case 'plant_tree':
        return (
          '<svg viewBox="0 0 140 140">' +
          '<rect x="60" y="78" width="20" height="40" rx="6" fill="#92400E"/>' +
          '<circle cx="70" cy="52" r="36" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
          '<circle cx="48" cy="64" r="24" fill="#4ADE80"/>' +
          '<circle cx="92" cy="64" r="24" fill="#4ADE80"/>' +
          '</svg>'
        );
      default:
        return star(true);
    }
  }

  return {
    lulu: lulu,
    rabbit: rabbit,
    bird: bird,
    turtle: turtle,
    fish: fish,
    star: star,
    checkIcon: checkIcon,
    crossIcon: crossIcon,
    natureBackdrop: natureBackdrop,
    mapIcon: mapIcon,
    recycleBin: recycleBin,
    trashItem: trashItem,
    sceneCard: sceneCard
  };
})();
