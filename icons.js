// Hand-drawn tile icons for things that have no emoji. Each is the inside of a
// 48×48 SVG. Use one on a drink with  icon: "name"  in drinks.js.

const ICONS = {
  blackberry: `
    <path d="M24 13l-6-6 6 3 6-3z" fill="#43a047" stroke="#1b5e20" stroke-width="1.2" stroke-linejoin="round"/>
    ${[[24,16],[18,22],[30,22],[24,23],[15,29],[24,30],[33,29],[19,36],[29,36],[24,40]]
      .map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5.2" fill="#3d1240" stroke="#14041a" stroke-width="1.1"/><circle cx="${x-1.6}" cy="${y-1.7}" r="1.4" fill="#b98bc4"/>`).join("")}`,

  coffeeBeans: [[15,30,-30],[33,30,30],[24,15,0]].map(([x,y,r]) => `
    <g transform="translate(${x} ${y}) rotate(${r})">
      <ellipse rx="7" ry="9.5" fill="#4e2a14" stroke="#1f0e05" stroke-width="1.3"/>
      <path d="M0-8C-3-3 3 3 0 8" fill="none" stroke="#1f0e05" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="-3" cy="-4" rx="1.4" ry="2.6" fill="#8d5a36"/>
    </g>`).join(""),

  passionFruit: passion(24, 24, 16),

  pornstar: `${passion(19, 27, 13)}
    <path d="M33 13h10l-1.5 26h-7z" fill="#fff3c4" stroke="#5d544c" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M33.3 17h9.4" stroke="#fff" stroke-width="1.5"/>
    <circle cx="37" cy="27" r="1" fill="#e8d48a"/><circle cx="39" cy="32" r=".9" fill="#e8d48a"/>`,

  limeWheel: wheel("#7cb342", "#e6f5b0", "#4f7a12"),

  cloveLemon: `${wheel("#fdd835", "#fff6c2", "#b08f00")}
    ${[[24,9],[39,24],[24,39],[9,24]].map(([x,y]) => `<g transform="translate(${x} ${y})"><path d="M-2.6 0h5.2M0-2.6v5.2" stroke="#3e2210" stroke-width="2.2" stroke-linecap="round"/></g>`).join("")}`,

  orangeTwist: `
    <path d="M9 33C11 15 35 12 37 24C39 34 24 36 23 28C22 22 30 21 30 26" fill="none" stroke="#a84a00" stroke-width="8" stroke-linecap="round"/>
    <path d="M9 33C11 15 35 12 37 24C39 34 24 36 23 28C22 22 30 21 30 26" fill="none" stroke="#ff9a1f" stroke-width="5" stroke-linecap="round"/>`,

  orangeSlice: `
    <path d="M3 34A21 21 0 0 1 45 34Z" fill="#ff9800" stroke="#7a3500" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M7 34A17 17 0 0 1 41 34Z" fill="#ffd08a"/>
    ${[160,130,100,80,50,20].map(a => { const r = a*Math.PI/180; return `<path d="M24 34L${(24+16*Math.cos(r)).toFixed(1)} ${(34-16*Math.sin(r)).toFixed(1)}" stroke="#ff9800" stroke-width="1.8"/>`; }).join("")}`,

  cherryPick: `
    <path d="M9 41L39 8" stroke="#d9b77a" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M37 10l5-2-2 5z" fill="#d9b77a"/>
    <circle cx="21" cy="28" r="9" fill="#c62828" stroke="#5c0000" stroke-width="1.4"/>
    <circle cx="18" cy="24.5" r="2.4" fill="#ff8a80"/>`,

  pineappleWedge: `
    <path d="M24 16L21 5M24 16L28 4M24 16L33 8M24 16L15 8" stroke="#2e7d32" stroke-width="3" stroke-linecap="round"/>
    <path d="M7 34Q24 42 41 34L24 15Z" fill="#ffd54f" stroke="#a07800" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M7 34Q24 42 41 34" fill="none" stroke="#7a5a00" stroke-width="4" stroke-linecap="round"/>
    <path d="M24 19v16M17 26l14 0" stroke="#e6b800" stroke-width="1.2"/>`,

  parmaViolets: [[16,30],[32,30],[24,17]].map(([x,y]) => `
    <circle cx="${x}" cy="${y}" r="9" fill="#d1b3f0" stroke="#5e3f8f" stroke-width="1.4"/>
    <circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#9c7cd0" stroke-width="1.4"/>`).join(""),

  cranberries: [[16,29],[32,29],[24,17]].map(([x,y]) => `
    <circle cx="${x}" cy="${y}" r="8.5" fill="#b0102a" stroke="#4a0010" stroke-width="1.3"/>
    <circle cx="${x-2.6}" cy="${y-2.8}" r="2.1" fill="#ff6f82"/>
    <circle cx="${x+2}" cy="${y+3}" r="1" fill="#4a0010"/>`).join(""),

  raspberry: `
    <path d="M24 12l-6-4.5 6 2 6-2z" fill="#43a047" stroke="#1b5e20" stroke-width="1.1"/>
    <ellipse cx="24" cy="27" rx="14" ry="15" fill="#b0123f" stroke="#5c0420" stroke-width="1.3"/>
    ${(() => { let o = ""; for (let row = 0; row < 6; row++) { const y = 16 + row * 4.6, n = [3,4,5,5,4,3][row];
        for (let i = 0; i < n; i++) { const x = 24 + (i - (n - 1) / 2) * 5.2;
          o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.9" fill="#ef3d6e"/><circle cx="${(x-.9).toFixed(1)}" cy="${(y-.9).toFixed(1)}" r=".9" fill="#ffb3c8"/>`; } } return o; })()}`,

  bittersFoam: `
    <circle cx="24" cy="24" r="17" fill="#fbf3e0" stroke="#a89060" stroke-width="1.6"/>
    <circle cx="24" cy="24" r="12" fill="#fff9ec"/>
    ${[[14,24],[19,19],[24,24],[29,29],[34,24]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#8b1a1a"/>`).join("")}`,

  copperMug: `
    <path d="M33 17h4a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-4" fill="none" stroke="#7a3e12" stroke-width="3.2"/>
    <path d="M11 10h23v28a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="#d98a4a" stroke="#6a3410" stroke-width="1.6"/>
    <path d="M15 13v24" stroke="#f6c49a" stroke-width="3" stroke-linecap="round"/>
    ${[[21,18],[27,22],[22,28],[28,33],[20,36]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#a85a24"/>`).join("")}`,

  no55: `
    <circle cx="24" cy="24" r="21" fill="#17120e" stroke="#7a5418" stroke-width="1.2"/>
    <circle cx="24" cy="24" r="17.5" fill="none" stroke="#f0c36a" stroke-width="1.3"/>
    <circle cx="24" cy="24" r="15.6" fill="none" stroke="#f0c36a" stroke-width=".6"/>
    <text x="24" y="17.6" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="6.4" font-style="italic" fill="#f0c36a">No.</text>
    <text x="24" y="33.4" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="17" font-weight="700" fill="#fbf1dc" letter-spacing="-.5">55</text>
    <path d="M15 36.6h18" stroke="#f0c36a" stroke-width=".8"/>`,

  miniStout: shot([["#1e120a", 18, 41], ["#f3e6c8", 11, 18]]),

  b52: shot([["#4e2a14", 31, 41], ["#eadbb8", 21, 31], ["#e0902a", 11, 21]]),
};

function passion(cx, cy, r) {
  const seeds = [[-5,-4],[2,-6],[6,1],[-1,2],[-6,4],[3,6],[0,-1]];
  const k = r / 16;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#5e2a5e" stroke="#250b25" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="${r*0.78}" fill="#f9c80e"/>
    ${seeds.map(([x,y]) => `<ellipse cx="${cx+x*k}" cy="${cy+y*k}" rx="${1.7*k}" ry="${2.2*k}" fill="#2b1a00"/>`).join("")}`;
}

function wheel(rind, flesh, line) {
  return `<circle cx="24" cy="24" r="17" fill="${rind}" stroke="${line}" stroke-width="1.5"/>
    <circle cx="24" cy="24" r="14" fill="${flesh}"/>
    ${[0,45,90,135].map(a => `<path d="M24 24L${(24+13*Math.cos(a*Math.PI/180)).toFixed(1)} ${(24-13*Math.sin(a*Math.PI/180)).toFixed(1)}M24 24L${(24-13*Math.cos(a*Math.PI/180)).toFixed(1)} ${(24+13*Math.sin(a*Math.PI/180)).toFixed(1)}" stroke="${rind}" stroke-width="1.8"/>`).join("")}
    <circle cx="24" cy="24" r="2" fill="${rind}"/>`;
}

// A shot glass, filled in layers: [colour, top y, bottom y], bottom layer first.
function shot(layers) {
  const glass = "M13 9H35L32 42H16Z";
  return `<defs><clipPath id="shot-${layers.length}"><path d="${glass}"/></clipPath></defs>
    <g clip-path="url(#shot-${layers.length})">${layers.map(([c, y1, y2]) => `<rect x="0" y="${y1}" width="48" height="${y2 - y1}" fill="${c}"/>`).join("")}</g>
    <path d="${glass}" fill="none" stroke="#f4ede4" stroke-width="1.8" stroke-linejoin="round"/>`;
}
