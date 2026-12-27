/**
 * Drawings for the Jaipur page: the old city's pink walls, its shop arches,
 * block-print borders, kites and skyline. All decorative, so all hidden from screen readers.
 */

/** One jharokha: the small domed window of the old city's upper floors. */
function Jharokha({ x, lit }: { x: number; lit: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M46 6V16" className="jp-line" />
      <path d="M12 48C12 26 30 18 46 16C62 18 80 26 80 48Z" className="jp-dome" />
      <path d="M6 48H86" className="jp-line" strokeWidth="5" />
      <path d="M14 52H78V136H14Z" className="jp-bay" />
      <path
        d="M24 126V80C24 68 34 66 36 62C40 62 42 58 46 54C50 58 52 62 56 62C58 66 68 68 68 80V126Z"
        className="jp-window"
        style={{ animationDelay: `${lit}s` }}
      />
      <path d="M24 92H68M24 108H68M35 78V126M46 74V126M57 78V126" className="jp-jaali" />
      <path d="M8 138H84L74 154H18Z" className="jp-dome" />
      <path d="M30 154Q46 172 62 154" className="jp-dome" />
    </g>
  );
}

/** The upper floor of a bazaar building, with a row of jharokhas. */
export function UpperFloor() {
  return (
    <svg className="jp-upper" viewBox="0 0 600 190" aria-hidden="true">
      <path
        d={`M0 190V34${Array.from({ length: 20 }, (_, i) => `h4q11 -26 22 0h4`).join("")}V190Z`}
        className="jp-wall"
      />
      <path d="M0 44H600M0 180H600" className="jp-line" />
      {[14, 134, 254, 374, 494].map((x, index) => (
        <Jharokha key={x} x={x} lit={2.4 + ((index * 3) % 5) * 0.5} />
      ))}
      {[120, 240, 360, 480].map((x) => (
        <g key={x} transform={`translate(${x} 104)`} className="jp-motif">
          <path d="M0 26V-14M0 10Q-12 6 -11 -6Q-1 -4 0 10Q12 6 11 -6Q1 -4 0 10" />
          <circle cy="-20" r="5" />
        </g>
      ))}
    </svg>
  );
}

/** A patang, the paper kite that fills Jaipur's sky at Makar Sankranti. */
export function Kite({ name }: { name: "one" | "two" | "three" }) {
  return (
    <svg className={`jp-kite jp-kite-${name}`} viewBox="0 0 120 300" aria-hidden="true">
      <path d="M60 60Q30 160 78 300" className="jp-string" />
      <path d="M60 4L112 60L60 116L8 60Z" className="jp-paper" />
      <path d="M60 4L112 60H8Z" className="jp-paper-top" />
      <path d="M60 4V116M8 60Q60 14 112 60" className="jp-bow" />
      <path d="M60 116L46 138H74Z" className="jp-paper-top" />
    </svg>
  );
}

/** A strip of block print: the same small flower stamped again and again. */
export function BlockPrintBorder() {
  return (
    <svg className="jp-border" aria-hidden="true" width="100%" height="46">
      <defs>
        <pattern id="jp-buti" width="72" height="46" patternUnits="userSpaceOnUse">
          <path d="M0 3H72M0 43H72" strokeWidth="2.5" />
          <path d="M0 9H72M0 37H72" strokeWidth="1" />
          <g transform="translate(18 23)" className="jp-buti">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path
                key={angle}
                d="M0 -2.5C-4 -6 -3 -11 0 -12C3 -11 4 -6 0 -2.5"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle r="2" />
          </g>
          <g transform="translate(54 23)" className="jp-buti">
            <path d="M-2 10C-11 6 -10 -6 0 -7C5 -8 8 -12 5 -13C13 -11 11 0 5 5C2 8 1 9 -2 10Z" />
            <circle cx="0" cy="1" r="2.4" className="jp-hole" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="46" fill="url(#jp-buti)" stroke="none" />
    </svg>
  );
}

function Chhatri({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-1.5 -62H1.5V-50C14 -47 22 -38 22 -28H28V-23H20V0H14V-23H3V0H-3V-23H-14V0H-20V-23H-28V-28H-22C-22 -38 -14 -47 -1.5 -50Z" />
      <path d="M-30 0H30V10H-30Z" />
    </g>
  );
}

const palaceFloors = [
  { bays: 11, y: 220, height: 46 },
  { bays: 11, y: 174, height: 44 },
  { bays: 9, y: 130, height: 38 },
  { bays: 5, y: 92, height: 34 },
  { bays: 3, y: 58, height: 30 },
];

/** Jaipur's skyline: Jal Mahal, Hawa Mahal, Isarlat and the wall on the Nahargarh hills. */
export function Skyline() {
  return (
    <svg
      className="jp-skyline"
      viewBox="0 0 1600 230"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <path
        className="jp-hill"
        d="M0 230V150L120 112L210 126L330 70L450 96L560 60L700 118L860 96L1010 60L1130 88L1290 40L1430 92L1600 70V230Z"
      />
      <path
        className="jp-hill-wall"
        d="M1010 60L1130 88L1290 40L1430 92L1600 70"
        strokeDasharray="7 5"
      />
      {/* Jal Mahal */}
      <path d="M170 230V186H430V230Z" />
      <path d="M190 186V170H410V186Z" />
      <Chhatri x={186} y={176} size={0.62} />
      <Chhatri x={414} y={176} size={0.62} />
      <Chhatri x={300} y={164} size={0.9} />
      {/* Hawa Mahal */}
      <g transform="translate(800 0)">
        {palaceFloors.map(({ bays, y, height }) => (
          <g key={y}>
            <path d={`M${-bays * 17} 230V${y - height + 14}H${bays * 17}V230Z`} />
            {Array.from({ length: bays }, (_, index) => {
              const x = (index - (bays - 1) / 2) * 34;
              return (
                <g key={index} transform={`translate(${x} ${y - height})`}>
                  <path d="M-15 16C-15 4 -7 -1 0 -3C7 -1 15 4 15 16Z" />
                  <path d="M-1 -10H1V0H-1Z" />
                  <path
                    className="jp-lamp"
                    d="M-6 33V24C-6 20 -2 19 0 16C2 19 6 20 6 24V33Z"
                    style={{ animationDelay: `${((index * 7 + y) % 9) * 0.35}s` }}
                  />
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {/* Isarlat, the tower above Tripolia Bazaar */}
      <path d="M1168 230V112H1212V230ZM1172 108V76H1208V108ZM1162 114V107H1218V114ZM1166 78V72H1214V78Z" />
      <Chhatri x={1190} y={68} size={0.62} />
      {/* city wall and gate */}
      <path d="M1290 230V168H1480V230ZM1480 230V190H1600V230ZM0 230V204H90V230Z" />
      <Chhatri x={1312} y={160} size={0.62} />
      <Chhatri x={1458} y={160} size={0.62} />
      <Chhatri x={1385} y={160} size={0.8} />
      <path
        className="jp-gate"
        d="M1358 230V204C1358 192 1376 192 1385 180C1394 192 1412 192 1412 204V230Z"
      />
      <path d="M0 222H1600V230H0Z" />
    </svg>
  );
}
