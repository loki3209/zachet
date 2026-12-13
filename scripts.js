function convertForms() {
  const a = parseFloat(document.getElementById('cA').value);
  const b = parseFloat(document.getElementById('cB').value);
  const r = Math.hypot(a, b);
  const phi = Math.atan2(b, a);
  const phiDeg = phi * 180 / Math.PI;
  
  // Функция для преобразования в верхний индекс (Unicode)
  function toSuperscript(str) {
    const superscripts = {
      '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
      '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
      '.': '·', '-': '⁻', '+': '⁺', 'i': 'ⁱ'
    };
    return str.split('').map(c => superscripts[c] || c).join('');
  }
  
  const phiStr = phi.toFixed(3);
  const expStr = toSuperscript(`i·${phiStr}`);
  
  document.getElementById('cRes').innerHTML =
    `Алгебраическая: z = ${a} + ${b}i<br>` +
    `Тригонометрическая: z = ${r.toFixed(3)}·(cos(${phiStr}) + i·sin(${phiStr}))<br>` +
    `Показательная: z = ${r.toFixed(3)}·e${expStr}<br>` +
    `Аргумент: φ = ${phiStr} рад = ${phiDeg.toFixed(2)}°`;
}

function drawVector() {
  const a = parseFloat(document.getElementById('vA').value);
  const b = parseFloat(document.getElementById('vB').value);
  const scale = 40;
  const W = 520, H = 360;
  const cx = W/2, cy = H/2;
  const x = cx + a*scale, y = cy - b*scale;
  const r = Math.hypot(a,b).toFixed(3);
  const phi = (Math.atan2(b,a)*180/Math.PI).toFixed(2);

  const svg = `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:#0a0a0a;border:1px solid #333333;border-radius:6px;">
    <line x1="0" y1="${cy}" x2="${W}" y2="${cy}" stroke="#5fb8ff"/>
    <line x1="${cx}" y1="0" x2="${cx}" y2="${H}" stroke="#5fb8ff"/>
    <text x="${W-25}" y="${cy-6}" fill="#ffffff" font-size="12">Re</text>
    <text x="${cx+6}" y="14" fill="#ffffff" font-size="12">Im</text>
    <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#ffcc66" stroke-width="2" marker-end="url(#arr)"/>
    <circle cx="${x}" cy="${y}" r="4" fill="#ffcc66"/>
    <text x="${x+6}" y="${y-6}" fill="#ffcc66" font-size="12">${a}+${b}i</text>
    <defs><marker id="arr" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="#ffcc66"/></marker></defs>
  </svg>`;
  document.getElementById('vecArea').innerHTML =
    svg + `<div style="color:#9fd3ff;font-family:monospace;margin-top:6px;">|z| = ${r}, arg(z) = ${phi}°</div>`;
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