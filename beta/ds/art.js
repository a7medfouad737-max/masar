(function(){
// Clay-style inline SVG art. Every shape: soft gradient + darker offset + top highlight.
let uid=0;
const G=(c1,c2)=>{const id='g'+(++uid);return {id,def:`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`};};
const wrap=(vb,inner)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const shadow=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="2.2" fill="#1B2260" opacity=".12"/>`;

const ART={
  ball(){const g=G('#7C86FF','#3B47C9');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28.4,9)}
    <circle cx="16" cy="15.6" r="10.4" fill="url(#${g.id})"/>
    <path d="M10.4 9.8a7.6 7.6 0 0 1 5.6-2.2" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <circle cx="21" cy="19.4" r="2.2" fill="#fff" opacity=".16"/>`);},
  ruler(){const g=G('#39D3AE','#0E8E6E');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,10)}
    <g transform="rotate(-9 16 16)"><rect x="4.6" y="9.6" width="22.8" height="13.6" rx="4.4" fill="url(#${g.id})"/>
    <path d="M9 13.6v3.2M13 13.6v4.6M17 13.6v3.2M21 13.6v4.6" stroke="#fff" stroke-opacity=".7" stroke-width="1.7" stroke-linecap="round"/></g>`);},
  shield(){const g=G('#FF8570','#DF4227');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,8)}
    <path d="M16 4.6l9 3.4v7.2c0 6-3.9 9.6-9 11.6-5.1-2-9-5.6-9-11.6V8z" fill="url(#${g.id})"/>
    <path d="M11.8 15.8l3.1 3.1 5.4-5.8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);},
  atom(){const g=G('#63AEFF','#1F6FD0');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,8)}
    <ellipse cx="16" cy="16" rx="11" ry="4.8" fill="none" stroke="#8FC2FF" stroke-width="2.4" transform="rotate(-28 16 16)"/>
    <ellipse cx="16" cy="16" rx="11" ry="4.8" fill="none" stroke="#8FC2FF" stroke-width="2.4" transform="rotate(28 16 16)"/>
    <circle cx="16" cy="16" r="5.4" fill="url(#${g.id})"/><circle cx="14.2" cy="14" r="1.6" fill="#fff" opacity=".45"/>`);},
  heart(){const g=G('#FF8FBF','#C92A76');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,8)}
    <path d="M16 26.4S6.4 20.6 6.4 14.4A5.9 5.9 0 0 1 16 10.6a5.9 5.9 0 0 1 9.6 3.8c0 6.2-9.6 12-9.6 12z" fill="url(#${g.id})"/>
    <path d="M11.4 13.2a3.4 3.4 0 0 1 3-1.6" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/>`);},
  flask(){const g=G('#FFC15E','#D07C05');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,9)}
    <path d="M13 5.4h6v6.2l5.2 9.4a3.2 3.2 0 0 1-2.8 4.8H10.6a3.2 3.2 0 0 1-2.8-4.8L13 11.6z" fill="url(#${g.id})"/>
    <path d="M13 5.4h6" stroke="#fff" stroke-opacity=".8" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="14.4" cy="20.4" r="1.5" fill="#fff" opacity=".55"/><circle cx="18" cy="23" r="1.1" fill="#fff" opacity=".45"/>`);},
  clipboard(){const g=G('#57C6E0','#147F9B');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,9)}
    <rect x="6.4" y="6" width="19.2" height="21" rx="4.6" fill="url(#${g.id})"/>
    <rect x="11.6" y="3.4" width="8.8" height="5" rx="2.2" fill="#fff" opacity=".92"/>
    <path d="M11 17l3 3 6-6.4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);},
  seal(){const g=G('#A98BFF','#5A2FD8');return wrap('0 0 32 32',`<defs>${g.def}</defs>${shadow(16,28,9)}
    <rect x="6" y="4.6" width="16" height="21.6" rx="4.2" fill="#EDE7FF"/>
    <path d="M10 10.6h8M10 15h6" stroke="#9E86E8" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="21.4" cy="20.6" r="6" fill="url(#${g.id})"/>
    <path d="M19 20.8l1.7 1.7 3-3.2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);},
  header(){const a=G('#FF8570','#DF4227'),b=G('#FFC15E','#D07C05'),c=G('#39D3AE','#0E8E6E'),d=G('#7C86FF','#3B47C9');
    return wrap('0 0 120 100',`<defs>${a.def}${b.def}${c.def}${d.def}</defs>
    <ellipse cx="60" cy="86" rx="38" ry="5.6" fill="#2C3790" opacity=".10"/>
    <rect x="18" y="62" width="76" height="19" rx="8.5" fill="url(#${a.id})"/>
    <rect x="26" y="45" width="62" height="18" rx="8" fill="url(#${b.id})"/>
    <rect x="34" y="30" width="46" height="16" rx="7" fill="url(#${c.id})"/>
    <path d="M84 66v11M92 49v10M74 34v8" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M97 12l2.4 7.2 7.2 2.4-7.2 2.4-2.4 7.2-2.4-7.2L87.4 21.6l7.2-2.4z" fill="url(#${d.id})"/>
    <circle cx="20" cy="26" r="4.6" fill="url(#${d.id})" opacity=".55"/>
    <circle cx="30" cy="16" r="2.6" fill="#F0A22E" opacity=".7"/>`);}
};
window.MasarArt={get:function(n){return (ART[n]||ART.header)();},names:Object.keys(ART)};

})();