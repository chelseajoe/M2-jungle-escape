// Jungle Escape – drawings for the questions and items. Each is drawn in a 120 x 120 box.
"use strict";
const O = `stroke="#1F2340" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const ART_SRC = {
// ---------- the 10 Part B words ----------
memory:`<g ${O}>
<circle cx="20" cy="106" r="5" fill="#fff"/><circle cx="31" cy="92" r="8" fill="#fff"/>
<path d="M42 74 Q24 74 24 58 Q24 42 42 42 Q44 20 66 20 Q86 20 90 38 Q108 38 108 56 Q108 76 88 76 L46 76 Q43 76 42 74 Z" fill="#fff"/>
<rect x="50" y="52" width="38" height="18" rx="4" fill="#F6B3C0"/><path d="M50 58 Q59 63 69 58 Q79 63 88 58" fill="none" stroke-width="3"/>
<rect x="67" y="38" width="5" height="14" rx="1.5" fill="#7BB7F0" stroke-width="2.5"/><path d="M69.5 28 Q74 33 69.5 37 Q65 33 69.5 28 Z" fill="#FFC93C" stroke-width="2.5"/></g>`,
crazy:`<g ${O}>
<path d="M30 42 L36 22 L44 34 L52 14 L60 32 L68 14 L76 34 L84 22 L90 42" fill="none"/>
<circle cx="60" cy="66" r="38" fill="#FFD54A"/>
<circle cx="45" cy="58" r="11" fill="#fff"/><circle cx="76" cy="58" r="11" fill="#fff"/>
<path d="M45 58 m-1 0 a1.5 1.5 0 1 1 3 0 a3.5 3.5 0 1 1 -6 0 a5.5 5.5 0 1 1 10 0" fill="none" stroke-width="2.5"/>
<path d="M76 58 m-1 0 a1.5 1.5 0 1 1 3 0 a3.5 3.5 0 1 1 -6 0 a5.5 5.5 0 1 1 10 0" fill="none" stroke-width="2.5"/>
<path d="M42 82 Q60 96 80 82" fill="none"/><path d="M60 89 Q60 106 71 103 Q75 95 70 88" fill="#F28CA0" stroke-width="3"/></g>`,
special:`<g ${O}>
<path d="M60 12 L72 44 L106 46 L80 67 L89 100 L60 81 L31 100 L40 67 L14 46 L48 44 Z" fill="#FFC93C"/>
<path d="M60 26 L65 40" fill="none" stroke="#FFF3B0" stroke-width="5"/>
<circle cx="52" cy="60" r="3.2" fill="#1F2340" stroke="none"/><circle cx="68" cy="60" r="3.2" fill="#1F2340" stroke="none"/>
<path d="M53 70 Q60 76 67 70" fill="none" stroke-width="3"/>
<path d="M102 12 L102 28 M94 20 L110 20 M16 90 L16 104 M9 97 L23 97" fill="none" stroke-width="3.5"/></g>`,
awful:`<g ${O}>
<path d="M28 66 Q12 66 14 50 Q16 36 32 38 Q36 20 56 20 Q76 20 80 38 Q102 34 104 52 Q106 68 88 68 Z" fill="#B8C0D6"/>
<path d="M42 48 Q46 44 50 48 M66 48 Q70 44 74 48" fill="none" stroke-width="3"/><path d="M48 60 Q58 53 68 60" fill="none" stroke-width="3"/>
<path d="M28 80 L24 92 M86 80 L82 92 M40 92 L36 104 M96 92 L92 104" fill="none" stroke="#5AB0F0" stroke-width="4"/>
<path d="M62 70 L52 92 L63 92 L55 114 L78 84 L67 84 L73 70 Z" fill="#FFC93C" stroke-width="3"/></g>`,
pleasant:`<g ${O}>
<path d="M60 8 L60 20 M60 100 L60 112 M8 60 L20 60 M100 60 L112 60 M23 23 L32 32 M88 88 L97 97 M97 23 L88 32 M23 97 L32 88" fill="none" stroke="#F08A24" stroke-width="5"/>
<circle cx="60" cy="60" r="31" fill="#FFD54A"/>
<path d="M45 56 Q50 50 55 56 M65 56 Q70 50 75 56" fill="none" stroke-width="3"/><path d="M47 68 Q60 81 73 68" fill="none" stroke-width="3"/>
<circle cx="43" cy="67" r="4.5" fill="#F29AA3" stroke="none"/><circle cx="77" cy="67" r="4.5" fill="#F29AA3" stroke="none"/></g>`,
strange:`<g ${O}>
<path d="M44 22 Q36 8 26 10 M76 22 Q84 8 94 10" fill="none"/><circle cx="26" cy="10" r="5" fill="#FFC93C"/><circle cx="94" cy="10" r="5" fill="#FFC93C"/>
<path d="M60 18 Q100 18 100 58 Q100 92 60 108 Q20 92 20 58 Q20 18 60 18 Z" fill="#9BE08A"/>
<ellipse cx="60" cy="54" rx="21" ry="16" fill="#fff"/><circle cx="64" cy="55" r="8" fill="#1F2340"/><circle cx="67" cy="52" r="2.6" fill="#fff" stroke="none"/>
<path d="M44 84 Q50 79 55 84 Q60 89 65 84 Q70 79 76 84" fill="none" stroke-width="3"/></g>`,
dangerous:`<g ${O}>
<path d="M60 12 L110 100 Q112 107 105 107 L15 107 Q8 107 10 100 Z" fill="#FFC93C"/>
<path d="M60 28 L96 96 L24 96 Z" fill="none" stroke-width="3"/>
<rect x="55" y="46" width="10" height="30" rx="5" fill="#1F2340" stroke="none"/><circle cx="60" cy="86" r="6" fill="#1F2340" stroke="none"/></g>`,
lucky:`<g stroke-linejoin="round" stroke-linecap="round">
<path d="M64 74 Q80 96 72 114" fill="none" stroke="#1F2340" stroke-width="12"/><path d="M64 74 Q80 96 72 114" fill="none" stroke="#3FAE6B" stroke-width="6"/>
<g stroke="#1F2340" stroke-width="4"><circle cx="43" cy="42" r="19" fill="#5DBB63"/><circle cx="77" cy="42" r="19" fill="#5DBB63"/><circle cx="43" cy="74" r="19" fill="#5DBB63"/><circle cx="77" cy="74" r="19" fill="#5DBB63"/>
<circle cx="60" cy="58" r="10" fill="#3FAE6B"/></g>
<path d="M40 40 L52 52 M80 40 L68 52 M40 76 L52 64 M80 76 L68 64" fill="none" stroke="#2F8A4E" stroke-width="3"/>
<ellipse cx="36" cy="36" rx="5" ry="3" fill="#fff" opacity=".6" transform="rotate(-35 36 36)"/></g>`,
quick:`<g ${O}>
<path d="M4 56 L24 56 M2 70 L20 70 M6 84 L24 84" fill="none" stroke-width="4"/>
<path d="M28 86 L30 66 Q32 58 42 58 L62 58 L74 44 Q78 40 84 42 L90 58 L108 62 Q114 64 114 72 L114 86 Z" fill="#E5484D"/>
<path d="M64 58 L74 48 Q78 45 82 48 L86 58 Z" fill="#9ED8F5" stroke-width="3"/><circle cx="48" cy="72" r="8" fill="#fff" stroke-width="3"/>
<circle cx="44" cy="90" r="12" fill="#2A3550"/><circle cx="44" cy="90" r="5" fill="#C9D1E0" stroke-width="2.5"/>
<circle cx="96" cy="90" r="12" fill="#2A3550"/><circle cx="96" cy="90" r="5" fill="#C9D1E0" stroke-width="2.5"/></g>`,
goout:`<g ${O}>
<rect x="12" y="16" width="44" height="90" rx="4" fill="#5B4636"/>
<path d="M12 16 L32 26 L32 112 L12 106 Z" fill="#C68B5E"/><circle cx="27" cy="68" r="3" fill="#FFC93C" stroke-width="2"/>
<path d="M6 107 L116 107" fill="none"/>
<path d="M80 74 L70 104 M80 74 L94 102" fill="none" stroke="#2E3A5C" stroke-width="8"/>
<path d="M82 46 L80 76" fill="none" stroke="#3F6FE8" stroke-width="14"/>
<path d="M82 54 L68 66 M82 54 L98 64" fill="none" stroke="#3F6FE8" stroke-width="6"/>
<circle cx="84" cy="34" r="11" fill="#F7CFA8"/>
<path d="M62 18 L106 18 M96 10 L106 18 L96 26" fill="none" stroke="#22A06B" stroke-width="5"/></g>`,
// ---------- scenes for some sentences ----------
tent:`<g ${O}>
<path d="M2 107 L118 107" fill="none"/><path d="M8 105 L60 22 L112 105 Z" fill="#FF9F5A"/><path d="M60 22 L80 105 L40 105 Z" fill="#E07B39"/><path d="M60 62 L71 105 L49 105 Z" fill="#6B3A1E"/>
<path d="M18 30 Q22 22 30 26 M88 18 Q92 10 100 14" fill="none" stroke-width="3"/></g>`,
umbrella:`<g ${O}>
<path d="M10 58 Q12 18 60 16 Q108 18 110 58 Q98 50 85 58 Q72 50 60 58 Q48 50 35 58 Q22 50 10 58 Z" fill="#7B5CF0"/>
<path d="M60 16 L60 98 Q60 108 50 108 Q42 108 42 100" fill="none" stroke-width="5"/>
<path d="M18 74 L14 86 M100 76 L96 88 M84 92 L80 104" fill="none" stroke="#5AB0F0" stroke-width="4"/></g>`,
clock:`<g ${O}>
<path d="M22 30 Q22 14 38 14 Q34 24 40 32 Z M98 30 Q98 14 82 14 Q86 24 80 32 Z" fill="#FFC93C" stroke-width="3"/>
<circle cx="60" cy="64" r="42" fill="#fff"/>
<path d="M60 28 L60 34 M60 94 L60 100 M24 64 L30 64 M90 64 L96 64" fill="none" stroke-width="3"/>
<path d="M60 64 L60 40 M60 64 L78 74" fill="none" stroke-width="5"/><circle cx="60" cy="64" r="4.5" fill="#E5484D"/></g>`,
phone:`<g ${O}>
<rect x="34" y="10" width="52" height="100" rx="10" fill="#2A3550"/><rect x="40" y="22" width="40" height="70" rx="4" fill="#9ED8F5" stroke-width="3"/>
<circle cx="60" cy="100" r="4" fill="#fff" stroke-width="2"/>
<path d="M60 66 Q46 56 50 47 Q54 40 60 48 Q66 40 70 47 Q74 56 60 66 Z" fill="#E5484D" stroke-width="2.5"/>
<path d="M94 30 Q102 40 94 50 M102 24 Q114 40 102 56" fill="none" stroke-width="3"/></g>`,
friends:`<g ${O}>
<path d="M12 112 Q14 78 40 76 Q60 78 62 100 L60 112 Z" fill="#3F6FE8"/><path d="M58 112 L58 100 Q60 78 80 76 Q106 78 108 112 Z" fill="#E5484D"/>
<circle cx="40" cy="52" r="20" fill="#F7CFA8"/><circle cx="80" cy="52" r="20" fill="#C98C5E"/>
<path d="M20 50 Q22 30 40 30 Q58 30 60 46 Q48 38 34 42 Q26 44 20 50 Z" fill="#3B2A22"/><path d="M60 48 Q62 30 80 30 Q98 30 100 50 Q86 40 72 42 Z" fill="#1F2340"/>
<path d="M32 54 Q35 51 38 54 M43 54 Q46 51 49 54 M72 54 Q75 51 78 54 M83 54 Q86 51 89 54" fill="none" stroke-width="2.5"/>
<path d="M34 61 Q40 66 46 61 M74 61 Q80 66 86 61" fill="none" stroke-width="2.5"/>
<path d="M60 24 Q50 15 54 9 Q57 5 60 10 Q63 5 66 9 Q70 15 60 24 Z" fill="#E5484D" stroke-width="2.5"/></g>`,
parachute:`<g ${O}>
<path d="M14 52 Q16 12 60 10 Q104 12 106 52 Q94 44 82 52 Q70 44 60 52 Q50 44 38 52 Q26 44 14 52 Z" fill="#F08A24"/>
<path d="M38 52 Q42 24 60 10 Q78 24 82 52 Q70 44 60 52 Q50 44 38 52 Z" fill="#FFC93C" stroke-width="3"/>
<path d="M14 52 L54 88 M38 52 L56 88 M82 52 L64 88 M106 52 L66 88" fill="none" stroke-width="2"/>
<path d="M60 98 L60 112 M50 102 L70 102" fill="none" stroke="#3F6FE8" stroke-width="6"/><circle cx="60" cy="92" r="8" fill="#F7CFA8"/></g>`,
backpack:`<g ${O}>
<rect x="22" y="44" width="10" height="44" rx="5" fill="#6E7F33"/><rect x="88" y="44" width="10" height="44" rx="5" fill="#6E7F33"/>
<path d="M48 30 Q48 14 60 14 Q72 14 72 30" fill="none" stroke-width="5"/>
<rect x="30" y="28" width="60" height="80" rx="18" fill="#8FA346"/><path d="M30 52 Q60 62 90 52" fill="none"/>
<rect x="40" y="68" width="40" height="30" rx="9" fill="#A9BC5C"/><rect x="54" y="56" width="12" height="10" rx="3" fill="#FFC93C" stroke-width="3"/></g>`,
map:`<g ${O}>
<path d="M12 30 L42 20 L76 30 L108 20 L108 96 L76 106 L42 96 L12 106 Z" fill="#FFF0C9"/>
<path d="M42 20 L42 96 M76 30 L76 106" fill="none" stroke-width="3"/>
<path d="M22 88 Q38 60 58 70 Q78 80 90 46" fill="none" stroke="#E5484D" stroke-width="3.5" stroke-dasharray="5 6"/>
<path d="M86 40 L94 50 M94 40 L86 50" fill="none" stroke="#E5484D" stroke-width="4"/>
<path d="M18 40 Q26 34 34 40 Q26 46 18 40 Z M56 36 Q64 30 70 38 Q62 42 56 36 Z" fill="#5DBB63" stroke-width="2.5"/></g>`,
// ---------- jungle items ----------
item_monkey:`<g ${O}>
<path d="M88 96 Q112 100 108 76 Q104 64 112 56" fill="none" stroke="#8A5A3B" stroke-width="6"/>
<circle cx="26" cy="46" r="13" fill="#A86B42"/><circle cx="94" cy="46" r="13" fill="#A86B42"/><circle cx="26" cy="46" r="6" fill="#E2B184" stroke="none"/><circle cx="94" cy="46" r="6" fill="#E2B184" stroke="none"/>
<circle cx="60" cy="54" r="32" fill="#A86B42"/>
<path d="M40 52 Q40 36 52 38 Q60 42 68 38 Q80 36 80 52 Q84 76 60 80 Q36 76 40 52 Z" fill="#E2B184"/>
<circle cx="51" cy="50" r="4" fill="#1F2340" stroke="none"/><circle cx="69" cy="50" r="4" fill="#1F2340" stroke="none"/>
<path d="M50 66 Q60 74 70 66" fill="none" stroke-width="3"/>
<path d="M34 98 L46 84 L58 98 Z" fill="#FFC93C" stroke-width="3"/><circle cx="46" cy="94" r="3" fill="#E5484D" stroke="none"/>
<path d="M30 90 Q24 80 34 76 M62 90 Q70 80 62 76" fill="none" stroke="#A86B42" stroke-width="7"/></g>`,
twist_river:`<g ${O}>
<rect x="6" y="30" width="108" height="76" rx="14" fill="#5AB0F0"/>
<path d="M14 52 q8 -6 16 0 t16 0 M58 78 q8 -6 16 0 t16 0 M20 94 q8 -6 16 0" fill="none" stroke="#BFE6FF" stroke-width="3.5"/>
<ellipse cx="30" cy="70" rx="14" ry="7" fill="#A8A29A"/><ellipse cx="62" cy="58" rx="14" ry="7" fill="#A8A29A"/><ellipse cx="94" cy="66" rx="14" ry="7" fill="#A8A29A"/>
<path d="M60 8 L60 26 M60 32 L60 33" fill="none" stroke="#E5484D" stroke-width="7"/></g>`,
twist_fork:`<g ${O}>
<rect x="56" y="30" width="8" height="82" rx="3" fill="#7A5233"/>
<path d="M16 22 L58 22 L58 44 L16 44 L6 33 Z" fill="#FFC93C"/><path d="M62 52 L104 52 L114 63 L104 74 L62 74 Z" fill="#5DBB63"/>
<path d="M22 33 L44 33 M30 26 L22 33 L30 40" fill="none" stroke-width="3.5"/><path d="M78 63 L100 63 M92 56 L100 63 L92 70" fill="none" stroke-width="3.5"/>
<path d="M30 112 L90 112" fill="none"/></g>`,
twist_bolt:`<g ${O}>
<circle cx="60" cy="60" r="46" fill="#FFF3B0"/>
<path d="M66 12 L30 66 L56 66 L46 108 L90 50 L62 50 L74 12 Z" fill="#FFC93C"/>
<path d="M14 40 L26 40 M8 58 L20 58 M14 76 L26 76" fill="none" stroke-width="3.5"/></g>`,
item_vines:`<g stroke-linejoin="round" stroke-linecap="round">
<path d="M8 14 L112 14" fill="none" stroke="#1F2340" stroke-width="11"/><path d="M8 14 L112 14" fill="none" stroke="#8A5A3B" stroke-width="6"/>
<g fill="none" stroke="#2F8A4E" stroke-width="5"><path d="M28 14 Q18 42 30 66 Q40 86 28 110"/><path d="M60 14 Q70 40 58 62 Q48 82 60 104"/><path d="M92 14 Q82 44 94 70 Q100 86 92 100"/></g>
<g fill="#5DBB63" stroke="#1F2340" stroke-width="3">
<ellipse cx="20" cy="38" rx="10" ry="5.5" transform="rotate(-30 20 38)"/><ellipse cx="38" cy="62" rx="10" ry="5.5" transform="rotate(25 38 62)"/><ellipse cx="22" cy="90" rx="10" ry="5.5" transform="rotate(-25 22 90)"/>
<ellipse cx="72" cy="36" rx="10" ry="5.5" transform="rotate(30 72 36)"/><ellipse cx="50" cy="70" rx="10" ry="5.5" transform="rotate(-30 50 70)"/><ellipse cx="70" cy="94" rx="10" ry="5.5" transform="rotate(25 70 94)"/>
<ellipse cx="82" cy="46" rx="10" ry="5.5" transform="rotate(-20 82 46)"/><ellipse cx="102" cy="76" rx="10" ry="5.5" transform="rotate(30 102 76)"/></g></g>`,
item_sand:`<g ${O}>
<ellipse cx="60" cy="82" rx="52" ry="24" fill="#D9A273"/><ellipse cx="60" cy="82" rx="36" ry="15" fill="#C68B5E" stroke-width="3"/>
<path d="M44 82 a16 7 0 1 0 32 0 a10 4 0 1 0 -20 0" fill="none" stroke-width="3"/>
<circle cx="26" cy="70" r="5" fill="#E6B98A" stroke-width="3"/><circle cx="96" cy="66" r="4" fill="#E6B98A" stroke-width="3"/><circle cx="88" cy="56" r="2.5" fill="#E6B98A" stroke-width="2.5"/>
<ellipse cx="60" cy="62" rx="26" ry="6" fill="#D8B26E"/><path d="M44 62 Q44 40 60 40 Q76 40 76 62 Z" fill="#E6C887"/><path d="M44 56 L76 56" fill="none" stroke="#7A8B3A" stroke-width="4"/></g>`,
croc:`<g ${O}>
<path d="M10 70 Q10 50 34 48 L106 40 Q114 40 112 48 L104 58 L40 66 Z" fill="#5DBB63"/>
<path d="M10 74 Q12 92 34 92 L100 86 Q108 84 104 78 L40 72 Z" fill="#4EA857"/>
<path d="M46 66 L50 74 L54 66 M62 64 L66 72 L70 63 M78 62 L82 70 L86 61 M94 60 L97 66 L100 59" fill="#fff" stroke-width="2.5"/>
<path d="M46 72 L50 66 L54 72 M64 71 L68 64 L72 71 M82 70 L86 63 L90 69" fill="#fff" stroke-width="2.5"/>
<circle cx="32" cy="44" r="10" fill="#9BE08A"/><circle cx="34" cy="43" r="4" fill="#1F2340" stroke="none"/><circle cx="104" cy="45" r="2.2" fill="#1F2340" stroke="none"/>
<circle cx="58" cy="50" r="3" fill="#3FAE6B" stroke="none"/><circle cx="74" cy="48" r="3" fill="#3FAE6B" stroke="none"/><circle cx="90" cy="46" r="3" fill="#3FAE6B" stroke="none"/></g>`,
item_swing:`<g ${O}>
<path d="M4 16 Q40 6 74 18" fill="none" stroke="#8A5A3B" stroke-width="9"/>
<path d="M40 13 Q52 56 84 82" fill="none" stroke="#2F8A4E" stroke-width="6"/>
<ellipse cx="50" cy="40" rx="9" ry="4.5" fill="#5DBB63" stroke-width="3" transform="rotate(40 50 40)"/><ellipse cx="66" cy="64" rx="9" ry="4.5" fill="#5DBB63" stroke-width="3" transform="rotate(-20 66 64)"/>
<path d="M24 70 Q40 94 66 104 M16 86 Q32 106 56 114" fill="none" stroke="#9AA0B8" stroke-width="3" stroke-dasharray="4 7"/>
<circle cx="92" cy="92" r="12" fill="#F7CFA8"/><ellipse cx="92" cy="82" rx="16" ry="4" fill="#D8B26E"/><path d="M82 82 Q82 70 92 70 Q102 70 102 82 Z" fill="#E6C887"/>
<path d="M88 94 Q92 98 96 94" fill="none" stroke-width="2.5"/></g>`,
};
function drawArt(key){
  const s=S("svg",{viewBox:"0 0 120 120","aria-hidden":"true"});
  s.innerHTML = ART_SRC[key] || ART_SRC.map;
  return s;
}
