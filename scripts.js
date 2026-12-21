function convertForms() {
  const a = parseFloat(document.getElementById('cA').value);
  const b = parseFloat(document.getElementById('cB').value);
  const r = Math.hypot(a, b);
  const phi = Math.atan2(b, a);
  const phiDeg = phi * 180 / Math.PI;
  
  function toSuperscript(str) {
    const superscripts = {
      '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
      '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
      '.': '·', '-': '⁻', '+': '⁺', 'i': 'ⁱ'
    };
    return str.split('').map(c => superscripts[c] || c).join('');
  }
  
  const phiStr = phi.toFixed(3);
  const expStr = toSuperscript(`i${phiStr}`);
  
  document.getElementById('cRes').innerHTML =
    `Алгебраическая: z = ${a} + ${b}i<br>` +
    `Тригонометрическая: z = ${r.toFixed(3)}(cos(${phiStr}) + isin(${phiStr}))<br>` +
    `Показательная: z = ${r.toFixed(3)}e${expStr}<br>` +
    `Аргумент: φ = ${phiStr} рад = ${phiDeg.toFixed(2)}°`;
}
function drawVector() {
  const a = parseFloat(document.getElementById('vA').value) || 0;
  const b = parseFloat(document.getElementById('vB').value) || 0;

  const W = 800, H = 400;
  const cx = W / 2;
  const cy = H / 2;

  const maxVal = Math.max(Math.abs(a)/2, Math.abs(b), 1);
  const scalex = 160 / maxVal;
  const scaley = 160 / maxVal;

  const x = cx + a * scalex;
  const y = cy - b * scaley;

  const r = Math.hypot(a, b).toFixed(3);
  const phi = (Math.atan2(b, a) * 180 / Math.PI).toFixed(2);

  const p1x = cx + scalex;
  const m1x = cx - scalex;
  const p1y = cy - scaley;
  const m1y = cy + scaley;

  const svg = `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:#0a0a0a; border:1px solid #333333; border-radius:6px;">
    
    <line x1="0" y1="${cy}" x2="${W}" y2="${cy}" stroke="#5fb8ff" stroke-width="1.5"/>
    <line x1="${cx}" y1="0" x2="${cx}" y2="${H}" stroke="#5fb8ff" stroke-width="1.5"/>

    <text x="${W - 20}" y="${cy - 8}" fill="#ffffff" font-size="14" font-weight="bold">Re</text>
    <text x="${cx + 8}" y="20" fill="#ffffff" font-size="14" font-weight="bold">Im</text>

    <line x1="${p1x}" y1="${cy - 5}" x2="${p1x}" y2="${cy + 5}" stroke="#5fb8ff" stroke-width="2"/>

    <line x1="${m1x}" y1="${cy - 5}" x2="${m1x}" y2="${cy + 5}" stroke="#5fb8ff" stroke-width="2"/>
    <text x="${m1x}" y="${cy + 22}" fill="#c8c8c8" font-size="13" text-anchor="middle">-1</text>

    <line x1="${cx - 5}" y1="${p1y}" x2="${cx + 5}" y2="${p1y}" stroke="#5fb8ff" stroke-width="2"/>
    <text x="${cx + 12}" y="${p1y + 5}" fill="#c8c8c8" font-size="13">1</text>

    <line x1="${cx - 5}" y1="${m1y}" x2="${cx + 5}" y2="${m1y}" stroke="#5fb8ff" stroke-width="2"/>

    <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#ffcc66" stroke-width="2.5" marker-end="url(#arr)"/>
    <circle cx="${x}" cy="${y}" r="4" fill="#ffcc66"/>

    <text x="${x + 10}" y="${y - 10}" fill="#ffcc66" font-size="14" font-weight="bold">${a} + ${b}i</text>

    <defs>
      <marker id="arr" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <path d="M0,0 L0,6 L9,3 z" fill="#ffcc66"/>
      </marker>
    </defs>
  </svg>`;

  document.getElementById('vecArea').innerHTML =
    svg + `<div style="color:#9fd3ff; font-family:monospace; margin-top:12px; font-size: 1.1em;">|z| = ${r}, &nbsp; arg(z) = ${phi}°</div>`;
}

function fmt(a,b){ return a.toFixed(3) + (b>=0?' + ':' - ') + Math.abs(b).toFixed(3) + 'i'; }
function calcAll(){
  const a1=+document.getElementById('z1a').value, b1=+document.getElementById('z1b').value;
  const a2=+document.getElementById('z2a').value, b2=+document.getElementById('z2b').value;
  const add = [a1+a2, b1+b2];
  const sub = [a1-a2, b1-b2];
  const mul = [a1*a2 - b1*b2, a1*b2 + a2*b1];
  const d   = a2*a2 + b2*b2;
  const div = d===0 ? '∞ (деление на 0)' : fmt((a1*a2+b1*b2)/d, (b1*a2-a1*b2)/d);
  document.getElementById('calcRes').innerHTML =
    `z₁ + z₂ = ${fmt(...add)}<br>` +
    `z₁ − z₂ = ${fmt(...sub)}<br>` +
    `z₁ · z₂ = ${fmt(...mul)}<br>` +
    `z₁ / z₂ = ${div}`;
}

function initSlideWidgets() {
  if (document.getElementById('cRes')) convertForms();
  if (document.getElementById('vecArea')) drawVector();
  if (document.getElementById('calcRes')) calcAll();
}

Reveal.on('ready', initSlideWidgets);
Reveal.on('slidechanged', initSlideWidgets);
