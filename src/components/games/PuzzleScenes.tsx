import React from 'react';

export type PuzzleSceneId =
  | 'solar-system'
  | 'jungle-animals'
  | 'fire-station'
  | 'underwater-reef';

export const PUZZLE_SCENES: {
  id: PuzzleSceneId;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'solar-system',
    title: 'Solar System Planets',
    subtitle: 'Sun, Saturn’s rings, Earth, Mars, and flying space rocket',
  },
  {
    id: 'jungle-animals',
    title: 'Jungle Animals',
    subtitle: 'Giraffe, swinging monkey, tiger, toucan, and river elephant',
  },
  {
    id: 'fire-station',
    title: 'Neighborhood Fire Station',
    subtitle: 'Red-brick firehouse, ladder truck, hydrant, and sunny street',
  },
  {
    id: 'underwater-reef',
    title: 'Underwater Reef',
    subtitle: 'Sea turtle, clownfish, friendly octopus, coral, and treasure',
  },
];

export const SceneArtwork: React.FC<{ sceneId: PuzzleSceneId }> = ({ sceneId }) => {
  switch (sceneId) {
    case 'solar-system':
      return (
        <g>
          {/* Deep Space Gradient Background */}
          <defs>
            <linearGradient id="spaceBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="360" height="360" fill="url(#spaceBg)" />

          {/* Orbit rings spanning across tiles */}
          <circle cx="40" cy="40" r="110" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="40" cy="40" r="185" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="40" cy="40" r="270" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 5" />

          {/* Stars across all quadrants */}
          {[
            [140, 32], [210, 48], [320, 28], [48, 175], [160, 120], [295, 130],
            [38, 250], [210, 235], [335, 220], [130, 330], [250, 340], [320, 315],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.5 : 2.2} fill="#fef08a" />
          ))}

          {/* Glowing Sun top-left */}
          <circle cx="44" cy="44" r="56" fill="#fb923c" opacity="0.35" />
          <circle cx="44" cy="44" r="42" fill="#facc15" />
          <circle cx="34" cy="36" r="10" fill="#fef9c3" opacity="0.7" />

          {/* Saturn top-right */}
          <g transform="translate(275, 78)">
            <ellipse cx="0" cy="0" rx="54" ry="15" transform="rotate(-18)" fill="none" stroke="#fde047" strokeWidth="8" />
            <circle cx="0" cy="0" r="28" fill="#f59e0b" />
            <path d="M -27 -4 Q 0 10 27 -4" fill="none" stroke="#d97706" strokeWidth="4" />
            <ellipse cx="0" cy="0" rx="54" ry="15" transform="rotate(-18)" fill="none" stroke="#fef08a" strokeWidth="3" strokeDasharray="90 80" />
          </g>

          {/* Neptune far right-mid */}
          <circle cx="315" cy="185" r="22" fill="#38bdf8" />
          <circle cx="308" cy="178" r="6" fill="#bae6fd" opacity="0.6" />

          {/* Mars mid-left */}
          <circle cx="72" cy="152" r="24" fill="#ef4444" />
          <circle cx="65" cy="144" r="5" fill="#b91c1c" />
          <circle cx="80" cy="158" r="4" fill="#b91c1c" />

          {/* Rocket flying center */}
          <g transform="translate(185, 175) rotate(-35)">
            <polygon points="-10,28 0,56 10,28" fill="#f97316" />
            <polygon points="-5,28 0,46 5,28" fill="#fde047" />
            <path d="M -16 28 L -16 -12 Q 0 -46 16 -12 L 16 28 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
            <path d="M -16 -10 Q 0 -44 16 -10 Z" fill="#e11d48" />
            <polygon points="-16,12 -28,30 -16,28" fill="#ef4444" />
            <polygon points="16,12 28,30 16,28" fill="#ef4444" />
            <circle cx="0" cy="4" r="8" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
          </g>

          {/* Earth & Moon bottom-left */}
          <circle cx="96" cy="285" r="40" fill="#0284c7" />
          <path d="M 74 268 Q 92 260 100 278 Q 84 295 70 282 Z" fill="#22c55e" />
          <path d="M 106 284 Q 124 282 122 304 Q 104 314 98 296 Z" fill="#22c55e" />
          <circle cx="152" cy="258" r="12" fill="#e2e8f0" />
          <circle cx="149" cy="255" r="3" fill="#94a3b8" />

          {/* Striped Jupiter bottom-right */}
          <g transform="translate(270, 290)">
            <circle cx="0" cy="0" r="38" fill="#fdba74" />
            <rect x="-36" y="-14" width="72" height="8" rx="4" fill="#c2410c" opacity="0.7" />
            <rect x="-37" y="4" width="74" height="9" rx="4" fill="#ea580c" opacity="0.7" />
            <ellipse cx="14" cy="14" rx="10" ry="6" fill="#dc2626" />
          </g>
        </g>
      );

    case 'jungle-animals':
      return (
        <g>
          {/* Sunny Jungle Sky & Green Foliage */}
          <rect width="360" height="360" fill="#bae6fd" />
          {/* Sun top-center */}
          <circle cx="185" cy="44" r="32" fill="#fde047" />
          {/* Distant green hills */}
          <path d="M 0 210 Q 90 140 190 195 Q 280 145 360 190 L 360 360 L 0 360 Z" fill="#4ade80" />
          <path d="M 0 235 Q 110 210 215 245 Q 300 220 360 250 L 360 360 L 0 360 Z" fill="#16a34a" />

          {/* Winding turquoise river bottom */}
          <path d="M 0 310 Q 95 275 180 305 Q 260 335 360 295 L 360 360 L 0 360 Z" fill="#0ea5e9" />
          <path d="M 35 332 Q 115 316 190 334" fill="none" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />

          {/* Canopy leaves top-left & top-right */}
          <circle cx="28" cy="24" r="46" fill="#15803d" />
          <circle cx="82" cy="18" r="36" fill="#22c55e" />
          <circle cx="330" cy="24" r="48" fill="#15803d" />
          <circle cx="275" cy="20" r="34" fill="#22c55e" />

          {/* Giraffe left side */}
          <g transform="translate(56, 120)">
            <rect x="6" y="40" width="22" height="105" rx="8" fill="#facc15" />
            <ellipse cx="16" cy="36" rx="22" ry="15" fill="#facc15" />
            <circle cx="8" cy="18" r="4" fill="#92400e" />
            <circle cx="22" cy="18" r="4" fill="#92400e" />
            <circle cx="11" cy="34" r="3.5" fill="#0f172a" />
            <circle cx="24" cy="34" r="3.5" fill="#0f172a" />
            <circle cx="16" cy="68" r="5" fill="#b45309" />
            <circle cx="19" cy="96" r="6" fill="#b45309" />
            <circle cx="13" cy="122" r="5" fill="#b45309" />
          </g>

          {/* Swinging Monkey center */}
          <path d="M 120 0 Q 175 110 240 0" fill="none" stroke="#15803d" strokeWidth="6" />
          <g transform="translate(178, 125)">
            <circle cx="-24" cy="-6" r="10" fill="#92400e" />
            <circle cx="24" cy="-6" r="10" fill="#92400e" />
            <circle cx="0" cy="0" r="24" fill="#78350f" />
            <ellipse cx="0" cy="6" rx="17" ry="14" fill="#fde68a" />
            <circle cx="-8" cy="-4" r="3.5" fill="#0f172a" />
            <circle cx="8" cy="-4" r="3.5" fill="#0f172a" />
            <path d="M -7 8 Q 0 15 7 8" fill="none" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Colorful Toucan top-right */}
          <g transform="translate(292, 92)">
            <ellipse cx="0" cy="16" rx="18" ry="24" fill="#1e293b" />
            <ellipse cx="-3" cy="10" rx="10" ry="13" fill="#fef08a" />
            <path d="M 6 0 Q 34 -4 32 14 Q 16 16 6 12 Z" fill="#f97316" />
            <circle cx="-4" cy="4" r="3" fill="#0f172a" />
          </g>

          {/* Friendly Tiger bottom-center */}
          <g transform="translate(175, 248)">
            <circle cx="-20" cy="-22" r="9" fill="#f97316" />
            <circle cx="20" cy="-22" r="9" fill="#f97316" />
            <circle cx="0" cy="0" r="28" fill="#fb923c" />
            <ellipse cx="0" cy="8" rx="14" ry="10" fill="#fff7ed" />
            <polygon points="-5,2 5,2 0,8" fill="#be123c" />
            <circle cx="-10" cy="-6" r="3.5" fill="#0f172a" />
            <circle cx="10" cy="-6" r="3.5" fill="#0f172a" />
            <path d="M -24 -4 L -15 -2 M -25 4 L -16 4 M 24 -4 L 15 -2 M 25 4 L 16 4" stroke="#0f172a" strokeWidth="2.5" />
          </g>

          {/* Baby Elephant bottom-right */}
          <g transform="translate(292, 248)">
            <ellipse cx="-24" cy="-2" rx="14" ry="20" fill="#94a3b8" />
            <ellipse cx="24" cy="-2" rx="14" ry="20" fill="#94a3b8" />
            <circle cx="0" cy="0" r="24" fill="#cbd5e1" />
            <path d="M -4 8 Q -8 32 10 30" fill="none" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" />
            <circle cx="-9" cy="-5" r="3" fill="#0f172a" />
            <circle cx="9" cy="-5" r="3" fill="#0f172a" />
          </g>
        </g>
      );

    case 'fire-station':
      return (
        <g>
          {/* Sunny Neighborhood Sky & Road */}
          <rect width="360" height="360" fill="#bae6fd" />
          <circle cx="52" cy="52" r="28" fill="#facc15" />
          {/* Clouds */}
          <g fill="#ffffff">
            <circle cx="250" cy="48" r="18" />
            <circle cx="272" cy="44" r="22" />
            <circle cx="296" cy="50" r="16" />
          </g>
          {/* Grass & Road */}
          <rect x="0" y="255" width="360" height="35" fill="#4ade80" />
          <rect x="0" y="290" width="360" height="70" fill="#475569" />
          <rect x="20" y="322" width="55" height="6" rx="3" fill="#fde047" />
          <rect x="110" y="322" width="55" height="6" rx="3" fill="#fde047" />
          <rect x="200" y="322" width="55" height="6" rx="3" fill="#fde047" />
          <rect x="290" y="322" width="55" height="6" rx="3" fill="#fde047" />

          {/* Green Tree left */}
          <rect x="24" y="210" width="16" height="50" fill="#78350f" />
          <circle cx="32" cy="186" r="32" fill="#16a34a" />

          {/* Red Brick Fire Station Building */}
          <rect x="65" y="102" width="150" height="175" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <polygon points="55,104 140,56 225,104" fill="#991b1b" />
          <rect x="115" y="64" width="50" height="24" rx="5" fill="#fef08a" />
          <text x="140" y="81" textAnchor="middle" className="fill-red-900 text-[11px] font-extrabold">
            FIRE
          </text>
          {/* Arch Garage Door */}
          <path d="M 85 277 L 85 170 Q 140 130 195 170 L 195 277 Z" fill="#fef3c7" stroke="#7f1d1d" strokeWidth="3" />
          <rect x="92" y="176" width="96" height="98" fill="#cbd5e1" />

          {/* Bright Red Fire Truck */}
          <g transform="translate(175, 198)">
            {/* Ladder on top */}
            <rect x="-10" y="-12" width="135" height="14" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <line x1="15" y1="-12" x2="15" y2="2" stroke="#475569" strokeWidth="2.5" />
            <line x1="40" y1="-12" x2="40" y2="2" stroke="#475569" strokeWidth="2.5" />
            <line x1="65" y1="-12" x2="65" y2="2" stroke="#475569" strokeWidth="2.5" />
            <line x1="90" y1="-12" x2="90" y2="2" stroke="#475569" strokeWidth="2.5" />

            {/* Truck body & cab */}
            <rect x="0" y="4" width="155" height="72" rx="10" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3" />
            <rect x="108" y="16" width="38" height="30" rx="5" fill="#e0f2fe" />
            <rect x="0" y="46" width="155" height="10" fill="#fde047" />
            {/* Siren light */}
            <rect x="114" y="-8" width="18" height="12" rx="4" fill="#38bdf8" />
            {/* Wheels */}
            <circle cx="34" cy="78" r="18" fill="#1e293b" />
            <circle cx="34" cy="78" r="8" fill="#cbd5e1" />
            <circle cx="122" cy="78" r="18" fill="#1e293b" />
            <circle cx="122" cy="78" r="8" fill="#cbd5e1" />
          </g>

          {/* Red Hydrant */}
          <rect x="330" y="232" width="16" height="30" rx="5" fill="#dc2626" />
          <circle cx="338" cy="230" r="8" fill="#ef4444" />
        </g>
      );

    case 'underwater-reef':
      return (
        <g>
          <defs>
            <linearGradient id="oceanBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <rect width="360" height="360" fill="url(#oceanBg)" />

          {/* Sunbeams from surface */}
          <polygon points="40,0 110,0 165,240 95,240" fill="#bae6fd" opacity="0.22" />
          <polygon points="195,0 265,0 320,240 245,240" fill="#bae6fd" opacity="0.18" />

          {/* Golden Ocean Sand Floor */}
          <path d="M 0 295 Q 95 275 185 298 Q 275 316 360 288 L 360 360 L 0 360 Z" fill="#fde68a" />

          {/* Pink & Violet Coral Branches */}
          <path d="M 32 320 L 32 230 M 32 275 L 14 250 M 32 260 L 52 242" stroke="#f472b6" strokeWidth="14" strokeLinecap="round" />
          <path d="M 322 318 L 322 215 M 322 262 L 298 238 M 322 252 L 344 232" stroke="#a855f7" strokeWidth="14" strokeLinecap="round" />

          {/* Sea Turtle top-left */}
          <g transform="translate(88, 76)">
            <ellipse cx="0" cy="0" rx="34" ry="22" fill="#16a34a" />
            <ellipse cx="0" cy="0" rx="24" ry="15" fill="#4ade80" />
            <circle cx="38" cy="-4" r="12" fill="#22c55e" />
            <circle cx="42" cy="-7" r="3" fill="#0f172a" />
            <ellipse cx="-14" cy="22" rx="10" ry="6" fill="#22c55e" />
            <ellipse cx="16" cy="22" rx="10" ry="6" fill="#22c55e" />
          </g>

          {/* Yellow Tang / School top-right */}
          <g transform="translate(275, 68)">
            <ellipse cx="0" cy="0" rx="22" ry="14" fill="#facc15" />
            <polygon points="-20,0 -34,-10 -34,10" fill="#f59e0b" />
            <circle cx="10" cy="-3" r="3" fill="#0f172a" />
          </g>

          {/* Clownfish center-right */}
          <g transform="translate(232, 168)">
            <ellipse cx="0" cy="0" rx="28" ry="18" fill="#f97316" />
            <rect x="-8" y="-16" width="8" height="32" fill="#ffffff" />
            <rect x="8" y="-14" width="6" height="28" fill="#ffffff" />
            <polygon points="-26,0 -42,-14 -42,14" fill="#ea580c" />
            <circle cx="17" cy="-4" r="3" fill="#0f172a" />
          </g>

          {/* Friendly Pink Octopus center-left */}
          <g transform="translate(105, 195)">
            <circle cx="0" cy="-10" r="28" fill="#fb7185" />
            <path d="M -22 12 Q -30 34 -16 36 M -8 16 Q -10 38 2 38 M 10 16 Q 14 38 22 36 M 22 10 Q 34 28 32 34" fill="none" stroke="#fb7185" strokeWidth="9" strokeLinecap="round" />
            <circle cx="-9" cy="-12" r="4" fill="#0f172a" />
            <circle cx="9" cy="-12" r="4" fill="#0f172a" />
            <path d="M -6 -2 Q 0 5 6 -2" fill="none" stroke="#881337" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Starfish on Sand */}
          <polygon
            points="175,304 182,320 199,322 186,333 190,350 175,341 160,350 164,333 151,322 168,320"
            fill="#fb923c"
          />

          {/* Rising Bubbles */}
          {[
            [145, 128, 7], [154, 102, 5], [268, 120, 6], [64, 140, 5], [210, 240, 6],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#e0f2fe" strokeWidth="2" />
          ))}
        </g>
      );
  }
};
