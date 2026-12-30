// The platform stays in place while the six glass symbols pass above it.
export function ProcessPlatform() {
  return (
    <svg viewBox="0 0 600 400" fill="none" className="process-platform">
      <defs>
        <linearGradient id="process-edge" x2="1" y2=".3">
          <stop stopColor="#3d85ff" /><stop offset=".26" stopColor="#a1f7ff" />
          <stop offset=".54" stopColor="#567cff" /><stop offset=".85" stopColor="#ce9dff" /><stop offset="1" stopColor="#6751ff" />
        </linearGradient>
        <linearGradient id="process-glass" x2=".92" y2="1">
          <stop stopColor="#3fb9ff" /><stop offset=".18" stopColor="#2466cd" />
          <stop offset=".56" stopColor="#152962" /><stop offset=".85" stopColor="#302775" /><stop offset="1" stopColor="#744ce4" />
        </linearGradient>
        <linearGradient id="process-side">
          <stop stopColor="#0c1a49" /><stop offset=".08" stopColor="#1353c7" /><stop offset=".23" stopColor="#142465" />
          <stop offset=".62" stopColor="#212363" /><stop offset=".88" stopColor="#6553ea" /><stop offset=".96" stopColor="#937fff" /><stop offset="1" stopColor="#37207a" />
        </linearGradient>
        <linearGradient id="process-light" x2="0" y2="1">
          <stop stopColor="#56cfff" stopOpacity="0" /><stop offset="1" stopColor="#3b7aff" stopOpacity=".32" />
        </linearGradient>
        <radialGradient id="process-glow">
          <stop stopColor="#92ebff" /><stop offset=".19" stopColor="#388aff" stopOpacity=".9" />
          <stop offset=".53" stopColor="#364bff" stopOpacity=".48" /><stop offset="1" stopColor="#492bff" stopOpacity="0" />
        </radialGradient>
        <g id="process-traces" stroke="url(#process-edge)">
          <path d="M185 301H93L62 285H15M176 309H71L42 324H2M208 328H153L92 361H39M232 340L147 387H108" />
          <path d="M184 291H151L94 262H49M129 302L101 317H84M205 341L125 384M189 328L159 344H134" />
          <circle cx="62" cy="285" r="3" /><circle cx="92" cy="361" r="3" />
          <circle cx="94" cy="262" r="2" /><circle cx="134" cy="344" r="2" />
        </g>
      </defs>
      <g opacity=".46">
        <use href="#process-traces" />
        <use href="#process-traces" transform="translate(600) scale(-1 1)" />
      </g>
      <ellipse cx="300" cy="323" rx="242" ry="77" fill="url(#process-glow)" opacity=".65" />
      <ellipse cx="300" cy="318" rx="175" ry="46" stroke="url(#process-edge)" strokeDasharray="2 7" opacity=".8" />
      <ellipse cx="300" cy="316" rx="152" ry="38" fill="#0a1543" stroke="#535bdf" />
      <path d="M148 300v13a152 37 0 0 0 304 0v-13" fill="url(#process-side)" stroke="url(#process-edge)" />
      <path d="M148 306a152 37 0 0 0 304 0" stroke="url(#process-edge)" strokeWidth="2" />
      <ellipse cx="300" cy="300" rx="152" ry="37" fill="#0a1948" stroke="url(#process-edge)" strokeWidth="2" />
      <ellipse cx="300" cy="300" rx="135" ry="31" stroke="url(#process-edge)" strokeDasharray="19 5 3 5" />
      <ellipse cx="300" cy="300" rx="110" ry="25" stroke="#4788ff" />
      <path d="M126 100L198 302Q300 337 402 302L474 100Z" fill="url(#process-light)" />
      <ellipse cx="300" cy="300" rx="132" ry="33" fill="url(#process-glow)" />
      <g fill="#8ddaff">
        <circle cx="213" cy="235" r="2" /><circle cx="349" cy="266" r="1.7" />
        <circle cx="440" cy="188" r="2.4" /><circle cx="149" cy="161" r="2" />
        <circle cx="225" cy="77" r="1.5" /><circle cx="369" cy="45" r="2" />
        <circle cx="179" cy="249" r="1.4" /><circle cx="478" cy="116" r="1.5" />
        <circle cx="279" cy="282" r="1.5" /><circle cx="388" cy="248" r="1.5" />
      </g>
      <path d="M195 269v-38M410 250v-45M164 196v-14M270 286v-30M352 286v-12" stroke="url(#process-light)" strokeWidth="2" />
    </svg>
  );
}

function Glass({ path }: { path: string }) {
  return (
    <>
      <path d={path} fill="url(#process-side)" stroke="#655dff" transform="translate(10 7)" />
      <path d={path} fill="url(#process-side)" transform="translate(5 4)" />
      <path d={path} fill="url(#process-glass)" stroke="url(#process-edge)" strokeWidth="2.5" />
    </>
  );
}

function SymbolArt({ step }: { step: string }) {
  switch (step) {
    case 'descoberta':
      return (
        <>
          <g transform="translate(278 54) skewY(10)">
            <Glass path="M24 0H114Q138 0 138 24V70Q138 94 114 94H109V120L78 94H24Q0 94 0 70V24Q0 0 24 0Z" />
            <path d="M32 34H105M32 56H84" stroke="#b1beff" strokeWidth="7" />
          </g>
          <g transform="translate(168 125) skewY(-11)">
            <Glass path="M30 0H156Q186 0 186 30V92Q186 122 156 122H79L29 156V122Q0 122 0 92V30Q0 0 30 0Z" />
            <path d="M9 62V31Q9 9 30 9H119" stroke="#aeefff" strokeOpacity=".55" strokeWidth="2" />
            {[53, 93, 133].map(x => <circle className="process-lit" key={x} cx={x} cy="64" r="10" fill="#d3faff" />)}
          </g>
        </>
      );
    case 'planejamento':
      return (
        <g transform="translate(208 74) skewY(-10)">
          <Glass path="M26 0H149Q172 0 172 24V169Q172 192 149 192H24Q0 192 0 170V25Q0 0 26 0Z" />
          <Glass path="M61 -10H111Q119 -10 119 0V12Q119 20 111 20H61Q53 20 53 12V0Q53 -10 61 -10Z" />
          {[56, 99, 142].map((y, i) => (
            <g key={y} transform={'translate(29 ' + y + ')'}>
              <path d="M0 0l8 8 16-18" className="process-lit" stroke="#99faff" strokeWidth="6" />
              <path d={'M44 0H' + (i === 1 ? 93 : 113)} stroke="#c0daff" strokeWidth="7" />
            </g>
          ))}
        </g>
      );
    case 'design':
      return (
        <>
          <path d="M158 188C165 34 406 25 442 183M177 75H408" stroke="url(#process-edge)" strokeWidth="2" />
          <g fill="#0d2251" stroke="#8fdbff" strokeWidth="3">
            <circle cx="177" cy="75" r="6" /><circle cx="408" cy="75" r="6" />
            <rect x="151" y="181" width="14" height="14" /><rect x="435" y="176" width="14" height="14" />
          </g>
          <g transform="rotate(-27 300 170)">
            <Glass path="M300 59L378 180L349 218H251L222 180Z" />
            <Glass path="M249 217H352V247H249Z" />
            <path d="M300 62V151" stroke="#b9eeff" strokeWidth="5" />
            <circle cx="300" cy="166" r="15" stroke="#aff8ff" className="process-lit" strokeWidth="6" />
          </g>
        </>
      );
    case 'desenvolvimento':
      return (
        <g transform="translate(173 94) skewY(-9)">
          <Glass path="M21 0H222Q245 0 245 23V150Q245 173 222 173H21Q0 173 0 150V23Q0 0 21 0Z" />
          <path d="M0 38H245" stroke="#769dff" strokeWidth="2" />
          {[20, 36, 52].map(x => <circle key={x} cx={x} cy="20" r="4" fill="#a6ecff" />)}
          <path className="process-lit" d="M80 79L49 104L80 130M165 79L196 104L165 130M133 67L111 141" stroke="#c2faff" strokeWidth="9" />
        </g>
      );
    case 'testes':
      return (
        <g transform="translate(-6 0)">
          <Glass path="M300 46Q337 73 393 82V145Q393 219 300 259Q207 219 207 145V82Q261 73 300 46Z" />
          <path d="M300 66Q340 89 376 95V145Q375 206 300 241Q224 206 224 145V95Q260 89 300 66Z" stroke="url(#process-edge)" strokeWidth="2" />
          <path className="process-lit" d="M258 147L286 175L344 116" stroke="#beffff" strokeWidth="13" />
        </g>
      );
    default:
      return (
        <g transform="rotate(32 300 161)">
          <path d="M280 206L300 306L321 206Z" fill="url(#process-glow)" />
          <path d="M292 204L300 273L308 204" fill="#9cefff" className="process-lit" />
          <Glass path="M258 136Q210 165 219 232L261 203H339L381 232Q390 165 342 136Z" />
          <Glass path="M300 32Q376 101 333 204H267Q224 101 300 32Z" />
          <circle cx="300" cy="119" r="23" stroke="#baf5ff" strokeWidth="5" fill="#1d3161" className="process-lit" />
          <path d="M262 183H339" stroke="#9db9ff" strokeWidth="3" />
        </g>
      );
  }
}

export default function ProcessArt({ step }: { step: string }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <SymbolArt step={step} />
    </svg>
  );
}
