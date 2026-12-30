const crowd = [
  [20, 38], [88, 44], [160, 36], [228, 46], [300, 38], [372, 44], [446, 36], [516, 46], [590, 40], [650, 38],
];

function Amp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="92" height="112" rx="6" fill="#2a0612" />
      <rect width="92" height="22" rx="6" fill="#8f2440" />
      <rect x="8" y="30" width="76" height="74" rx="3" fill="#4d0f22" />
      <circle cx="46" cy="67" r="29" fill="#2a0612" />
      <circle cx="46" cy="67" r="11" fill="#8f2440" />
      {[14, 28, 42].map((cx) => <circle key={cx} cx={cx} cy="11" r="3.5" fill="#ffb59f" />)}
    </g>
  );
}

/** An empty stage just before the show: amps, drum kit, microphone and guitar. */
export function StageArtwork() {
  return (
    <svg viewBox="0 0 640 500" aria-hidden="true">
      <defs>
        <linearGradient id="stage-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb59f" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff8a6b" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="stage-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c2405a" />
          <stop offset="1" stopColor="#7d1a34" />
        </linearGradient>
      </defs>

      {/* Lights */}
      <polygon points="128,44 152,44 330,380 90,380" fill="url(#stage-beam)" />
      <polygon points="308,44 332,44 440,380 200,380" fill="url(#stage-beam)" />
      <polygon points="488,44 512,44 550,380 310,380" fill="url(#stage-beam)" />
      <path d="M0 14H640M0 30H640" stroke="#8f2440" strokeWidth="5" />
      <path d="M0 30L16 14L32 30L48 14L64 30L80 14L96 30L112 14L128 30L144 14L160 30L176 14L192 30L208 14L224 30L240 14L256 30L272 14L288 30L304 14L320 30L336 14L352 30L368 14L384 30L400 14L416 30L432 14L448 30L464 14L480 30L496 14L512 30L528 14L544 30L560 14L576 30L592 14L608 30L624 14L640 30" fill="none" stroke="#8f2440" strokeWidth="3" />
      {[140, 320, 500].map((x) => (
        <g key={x}>
          <rect x={x - 17} y="26" width="34" height="24" rx="5" fill="#2a0612" />
          <rect x={x - 13} y="46" width="26" height="6" rx="3" fill="#ffe9e2" />
        </g>
      ))}

      {/* Stage */}
      <path d="M40 366H600L640 440V500H0V440Z" fill="url(#stage-floor)" />
      <ellipse cx="320" cy="404" rx="190" ry="22" fill="#ff8a6b" opacity="0.45" />

      <Amp x={76} y={262} />
      <Amp x={472} y={262} />

      {/* Drum kit */}
      <g>
        <path d="M212 372L228 218M428 372L412 218M252 374L262 300M388 374L378 300" stroke="#2a0612" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="228" cy="216" rx="42" ry="7" fill="#ffd0a8" transform="rotate(-8 228 216)" />
        <ellipse cx="412" cy="216" rx="42" ry="7" fill="#ffd0a8" transform="rotate(8 412 216)" />
        <rect x="252" y="236" width="62" height="44" rx="6" fill="#e0526a" />
        <rect x="326" y="236" width="62" height="44" rx="6" fill="#e0526a" />
        <ellipse cx="283" cy="237" rx="31" ry="8" fill="#ffe9e2" />
        <ellipse cx="357" cy="237" rx="31" ry="8" fill="#ffe9e2" />
        <rect x="216" y="296" width="54" height="42" rx="6" fill="#e0526a" />
        <ellipse cx="243" cy="297" rx="27" ry="7" fill="#ffe9e2" />
        <rect x="370" y="296" width="60" height="66" rx="6" fill="#e0526a" />
        <ellipse cx="400" cy="297" rx="30" ry="8" fill="#ffe9e2" />
        <circle cx="320" cy="322" r="58" fill="#e0526a" />
        <circle cx="320" cy="322" r="48" fill="#ffe9e2" />
        <path d="M320 274A48 48 0 0 1 320 370Z" fill="#f3c9bf" />
      </g>

      {/* Guitar on a stand */}
      <g transform="translate(148 400) rotate(-9)">
        <path d="M-20 14L0 -28L20 14" fill="none" stroke="#2a0612" strokeWidth="5" strokeLinecap="round" />
        <rect x="-5" y="-150" width="10" height="110" fill="#ffd0a8" />
        <path d="M-9 -178H9L7 -148H-7Z" fill="#2a0612" />
        <path d="M-18 -66C-34 -62 -28 -42 -26 -36C-44 -20 -34 8 0 8C34 8 44 -20 26 -36C28 -44 34 -60 20 -68C12 -56 -8 -54 -18 -66Z" fill="#ff8a6b" />
        <rect x="-12" y="-36" width="24" height="5" fill="#2a0612" />
        <rect x="-12" y="-18" width="24" height="6" rx="2" fill="#ffe9e2" />
      </g>

      {/* Microphone */}
      <path d="M470 424V244" stroke="#2a0612" strokeWidth="6" />
      <ellipse cx="470" cy="426" rx="32" ry="7" fill="#2a0612" />
      <g transform="translate(470 240) rotate(-38)">
        <path d="M-6 0H6L9 -30H-9Z" fill="#2a0612" />
        <circle cy="-40" r="14" fill="#ffe9e2" />
        <path d="M-13 -36H13" stroke="#2a0612" strokeWidth="3" />
      </g>

      {/* Audience */}
      {crowd.map(([x, r], i) => (
        <g key={x} fill={i % 2 ? '#2a0612' : '#38091a'}>
          <circle cx={x} cy={474 - (i % 3) * 6} r={r * 0.62} />
          <rect x={x - r} y={492 - (i % 3) * 6} width={r * 2} height="60" rx={r * 0.7} />
        </g>
      ))}
    </svg>
  );
}
