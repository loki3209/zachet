### Комплексная плоскость

Каждому $z = a + bi$ соответствует точка $(a, b)$ или вектор из начала координат.

<div class="complex-plane">
<svg width="520" height="480" viewBox="-260 -180 520 480">
  <!-- оси -->
  <line x1="-250" y1="0" x2="250" y2="0" stroke="#4ea8ff" stroke-width="1.5"/>
  <line x1="0" y1="-170" x2="0" y2="170" stroke="#4ea8ff" stroke-width="1.5"/>
  <!-- подписи -->
  <text x="240" y="-8" fill="#f2f6ff" font-size="14">Re</text>
  <text x="8" y="-160" fill="#f2f6ff" font-size="14">Im</text>
  <!-- деления -->
  <g stroke="#4ea8ff" stroke-width="1">
    <line x1="80" y1="-4" x2="80" y2="4"/><text x="74" y="18" fill="#b8c6e0" font-size="11">1</text>
    <line x1="160" y1="-4" x2="160" y2="4"/><text x="154" y="18" fill="#b8c6e0" font-size="11">2</text>
    <line x1="240" y1="-4" x2="240" y2="4"/><text x="234" y="18" fill="#b8c6e0" font-size="11">3</text>
    <line x1="-80" y1="-4" x2="-80" y2="4"/><text x="-92" y="18" fill="#b8c6e0" font-size="11">-1</text>
    <line x1="-4" y1="-80" x2="4" y2="-80"/><text x="8" y="-74" fill="#b8c6e0" font-size="11">1</text>
    <line x1="-4" y1="-160" x2="4" y2="-160"/><text x="8" y="-154" fill="#b8c6e0" font-size="11">2</text>
  </g>
  <!-- точка z = 3 + 2i -->
  <line x1="0" y1="0" x2="240" y2="-160" stroke="#000000" stroke-width="2"/>
  <circle cx="240" cy="-160" r="5" fill="#000000"/>
  <text x="245" y="-165" fill="#000000" font-size="13">z</text>
  <!-- модуль и аргумент -->
  <text x="100" y="-90" fill="#000000" font-size="12">r = |z|</text>
  <text x="30" y="-10" fill="#000000" font-size="12">φ = arg(z)</text>
</svg>
</div>

Точка $z = 3 + 2i$ имеет модуль $r = \sqrt{13}$ и аргумент $\varphi = \arctan(2/3)$.