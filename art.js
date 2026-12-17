const palm = `
  <path fill="#ffdab8" d="M34 78C29 69 19 63 18 55l-3-21q0-6 5-3c4 3 5 13 7 18 1-4 5-4 9 0l13 11q8 7 6 20l-1 4Z"/>
  <path d="M27 49q0 5 11 14"/>
  <path fill="#83b69a" d="m30 77 24-3q3 0 3 3l1 10-26 3Z"/>
  <path d="m37 81 .3 3m14-5 .3 3" stroke-width="1.6"/>`;

const drawings = {
  embrace: `
    <path fill="#f39790" d="M60 57C49 49 32 37 36 23 40 10 54 13 60 24 66 12 81 11 84 24 87 37 71 49 60 57Z"/>
    <path stroke="#fff0dc" stroke-width="3" d="M42 27q0-5 5-6"/>
    ${palm}<g transform="translate(120) scale(-1 1)">${palm}</g>
    <path d="m24 18 5 5m-9 1 4 2M93 19l4-6m2 11 5-1"/>`,
  target: `
    <circle fill="#91bfb1" cx="55" cy="54" r="37"/>
    <circle fill="#fff8de" cx="55" cy="54" r="29"/>
    <circle fill="#eb9481" cx="55" cy="54" r="21"/>
    <circle fill="#fff8de" cx="55" cy="54" r="13"/>
    <circle fill="#e67e6b" cx="55" cy="54" r="5"/>
    <path fill="#f7c666" d="m82 28 3-13 12-10-1 12 12 2-12 10Z"/>
    <path d="m55 54 41-37M22 20l5 5m3-11 2 5m-16 9 5 2m73 42 6 4m-4-11 6 1"/>`,
  trophy: `
    <path fill="#ffc864" fill-rule="evenodd" d="M39 23H13q-2 29 31 33h32q33-4 31-33H81v7h18q-2 16-23 19H44Q23 46 21 30h18Z"/>
    <path fill="#f7ba4f" d="M55 58q3 16-11 19v5h32v-5q-14-3-11-19Z"/>
    <path fill="#ffcf72" d="M32 18q0 42 28 46 27-3 28-46Z"/>
    <path fill="#efad43" stroke="none" d="M83 21q-1 34-26 41 26 2 30-41Z"/>
    <rect x="29" y="12" width="62" height="8" rx="4" fill="#ffda83"/>
    <path fill="#fff0b1" d="m60 26 4 8 9 1-6.5 6.5 1.5 9-8-4.2-8 4.2 1.5-9L47 35l9-1Z"/>
    <path stroke="#fff4ca" stroke-width="3" d="M39 26q0 8 3 14"/>
    <path fill="#9c7060" d="M39 79h42l3 10H36Z"/><path d="M32 89h56M17 11l4 5m79-1 3-5M24 62l-6 4m10 1-2 6m68-10 5 3"/>`,
  mountain: `
    <path fill="#f18f76" d="M60 29V5c9-3 16 6 26 2l-4 7 4 6c-10 4-18-5-26-1"/>
    <circle cx="29" cy="39" r="12" fill="#ffd478"/>
    <path fill="#98b8cb" d="M9 81 34 44l12 17 10 20Zm46 0 29-43 28 43Z"/>
    <path fill="#fffaf0" d="m76 50 8-12 11 17-9-4-4 4Zm-50 6 8-12 9 13-8-3-5 5Z"/>
    <path fill="#b6d3e5" d="m21 81 37-53q2-3 4 0l36 53Z"/>
    <path fill="#779db8" stroke="none" d="m61 30-3 23 7 10-10 17h41Z"/>
    <path fill="#fffdf6" d="m42 51 16-23q2-3 4 0l16 24-12-5-6 9-8-9Z"/>
    <path d="m47 59-7 10m-3 5 1-1m34-15 4 6M10 81h100M26 88h68M97 26h10m-83-9 3 4M13 24l4 3m-9 9 5 1"/>
    <path fill="#78a783" d="m12 73 7-14 7 14h-3l5 9H10l5-9Zm80 1 8-16 8 16h-4l6 9H90l6-9Z"/>`,
  flowers: `
    <path d="M61 91Q64 70 55 42m6 48q6-19 23-29"/>
    <path fill="#96bc83" d="M60 85Q34 86 22 58q29-1 38 27Zm3 6q12-18 32-13-9 14-32 13Z"/>
    <path d="m40 70 18 13m7 7 15-6" stroke-width="1.6"/>
    <path fill="#f5a5a1" d="M42 25C35 4 60 1 60 22c10-20 30-4 12 10 23-5 22 21 0 16 16 17-7 29-14 9 0 21-26 17-17-4-18 15-30-10-8-14-22-5-10-27 9-14Z"/>
    <circle cx="53" cy="39" r="12" fill="#ffda74"/>
    <path d="m49 37 1-1m7 1v1m-5 5h1M23 10l5 6m-13 2 5 3m65 4 7-6"/>
    <path fill="#ffda74" d="M82 58c-4-10 9-12 9-2 6-8 15 1 5 6 10 3 3 14-4 7-2 10-14 5-9-3-9 1-9-11-1-8Z"/><circle cx="88" cy="62" r="3.5" fill="#ffad78"/>`,
  crown: `<path fill="#ffcf74" d="M25 76 14 29l26 17 20-29 20 29 26-17-11 47Z"/><path d="M25 67h70"/><path fill="#ef9990" d="m60 39 9 11-9 10-9-10Z"/><circle cx="14" cy="28" r="5" fill="#ffd88b"/><circle cx="60" cy="16" r="5" fill="#ffd88b"/><circle cx="106" cy="28" r="5" fill="#ffd88b"/>`,
  kite: `<path fill="#a8d5c5" d="M39 35 66 9l35 14-21 51Z"/><path fill="#ffb892" d="m39 35 62-12-21 51L66 9Z"/><path d="M80 74C76 97 56 94 53 77S28 56 19 79"/><path fill="#f7cc70" d="m40 72 11-1 5-11 7 14-11-3-5 12Z"/>`,
  butterfly: `<path fill="#c7b4e2" d="M60 51C20-23-8 39 34 57 9 82 44 101 60 64c16 37 51 18 26-7 42-18 14-80-26-6Z"/><path d="M49 29q11 1 11 17v24m10-41q-10 1-10 17M34 57l20 2m12 0 20-2"/><g fill="#ffdf9c"><circle cx="35" cy="38" r="7"/><circle cx="85" cy="38" r="7"/><circle cx="41" cy="70" r="4"/><circle cx="79" cy="70" r="4"/></g>`,
  cup: `<path d="M79 41q30-10 23 11-4 12-24 12M53 28c-11-10 5-11 0-21m14 22c-7-6 6-11 1-17"/><path fill="#98c7b2" d="M23 36h60q0 45-30 45T23 36Z"/><path d="M15 81h85M27 87h62"/><path fill="#fff5d8" d="M53 65Q34 50 46 47q4-1 7 4 3-5 7-4 12 3-7 18Z"/>`,
  rings: `<g stroke-width="11" stroke="#363f37"><circle cx="43" cy="56" r="25"/><circle cx="77" cy="56" r="25"/></g><g stroke-width="6"><circle cx="43" cy="56" r="25" stroke="#f6cb73"/><circle cx="77" cy="56" r="25" stroke="#edaa90"/></g><path d="M60 21V10m-10 13-6-8m26 8 6-8"/>`,
  sprout: `<path fill="#8ebb97" d="M57 63Q21 64 13 29q39-2 44 34Z"/><path fill="#b4cf87" d="M60 51q-2-38 45-39-5 39-45 39Z"/><path d="M60 82Q52 45 84 29M35 45l22 18"/><path fill="#d99e75" d="M27 85q35-27 66 0Z"/>`,
  people: `<circle cx="37" cy="37" r="17" fill="#ffdcba"/><path fill="#92bfaf" d="M10 81q0-26 27-26t27 26Z"/><circle cx="82" cy="37" r="17" fill="#d59b78"/><path fill="#f2b5ad" d="M56 81q0-26 26-26t27 26Z"/><path d="M59 19V8m-8 10-4-7m20 7 5-7"/>`,
  bulb: `<path fill="#ffda73" d="M48 70c0-17-15-15-15-33a27 27 0 1 1 54 0c0 18-15 16-15 33Z"/><path d="M55 70V43q0-11-7-7-6 8 12 8t12-8q-7-4-7 7v27M9 36h13m-8-19 9 5m-9 35 9-5m75-16h13m-14-14 10-6m-10 36 10 6"/><path fill="#acc5ce" d="M47 70h26v11l-9 8h-8l-9-8Z"/><path d="M48 78h24"/>`,
  shield: `<path fill="#9fc3dd" d="M60 9q14 12 36 13 0 53-36 68-36-15-36-68 22-1 36-13Z"/><path fill="#fff8df" d="m39 47 7-7 10 11 18-21 8 7-26 29Z"/>`,
  list: `<rect x="30" y="15" width="60" height="74" rx="6" fill="#f6ce83"/><rect x="37" y="22" width="46" height="59" rx="2" fill="#fffdf3"/><rect x="47" y="10" width="26" height="15" rx="4" fill="#93b5ae"/><path d="m43 38 4 4 7-8m-11 18 4 4 7-8m-11 18 4 4 7-8m6-24h15M60 52h15M60 66h15"/>`,
  earth: `<circle cx="60" cy="50" r="39" fill="#a7d2e6"/><path fill="#9dc28d" d="M23 39q4-17 26-26l8 11-8 13-12 3 1 11Zm18 18 9-9 19 12-11 13-5 13-5-5-1-13Zm34-43q18 8 22 23L87 49 77 38l-13 2 1-10Zm5 45 16 5q-5 13-16 19l-6-12Z"/>`,
  bolt: `<path fill="#ffce67" d="M60 9h28L66 40h23L39 91l12-35H28Z"/><path d="m30 19 7 9m-17 2 11 6m58 29 10 7m-18 2 5 11"/>`,
  star: `<path fill="#ffd175" d="m60 9 14 27 30 4-22 21 6 30-28-15-28 15 6-30-22-21 30-4Z"/><path stroke="#fff4cd" stroke-width="4" d="m34 46 17-3 7-13"/>`,
  home: `<path fill="#ffdf9a" d="M27 42 60 15l33 27v42H27Z"/><path fill="#ee9980" d="M14 44 60 7l46 37-6 8-40-32-40 32Z"/><path fill="#8dbba9" d="M50 84V65a10 10 0 0 1 20 0v19Z"/><circle cx="60" cy="41" r="6" fill="#fffdf4"/><path d="M18 84h84"/>`,
  balloons: `<path d="M38 60Q38 77 64 93M80 54Q61 79 64 93"/><ellipse cx="39" cy="40" rx="21" ry="26" fill="#f0a2a1"/><ellipse cx="80" cy="33" rx="20" ry="25" fill="#9bcbbc"/><path stroke="#fffae8" stroke-width="4" d="M27 36q1-9 6-10m37 2q1-8 6-9"/>`,
  gift: `<path fill="#efa494" d="M59 35Q18 27 36 11q11-7 23 24 17-37 28-22 9 15-28 22Z"/><rect x="24" y="33" width="72" height="53" rx="4" fill="#ffda89"/><rect x="19" y="30" width="82" height="16" rx="3" fill="#ffe1a9"/><path fill="#efa494" d="M53 30h14v56H53Z"/>`,
  gem: `<path fill="#c7b9e5" d="m14 40 20-23h52l20 23-46 46Z"/><path fill="#e4d8f6" d="M14 40h92L86 17H34Z"/><path d="M34 17 60 86l26-69M43 40l17-23 17 23"/>`,
  sun: `<circle cx="60" cy="50" r="26" fill="#ffcf70"/><path d="M60 8v8m0 68v8M18 50h8m68 0h8M30 20l6 6m48 48 6 6M30 80l6-6m48-48 6-6M43 10l4 9m26 62 4 9M20 33l9 4m62 26 9 4M20 67l9-4m62-26 9-4M43 90l4-9m26-62 4-9"/>`,
  heart: `<path fill="#f29d95" d="M60 85Q2 41 24 21q19-17 36 9 17-26 36-9 22 20-36 64Z"/><path stroke="#fff3dc" stroke-width="4" d="M29 36q0-11 10-11"/>`,
  moon: `<path fill="#b9b5db" d="M79 13Q48 55 98 74a39 39 0 1 1-19-61Z"/><path fill="#ffdb83" d="M88 24q0 13 12 14-12 0-12 14-1-14-13-14 12-1 13-14Z"/><path d="M36 39q-6 16 7 28"/>`,
  balance: `<path d="M60 15v65M18 29h84M10 59l17-30 17 30m32 0 17-30 17 30"/><path fill="#9dcbb3" d="M9 59h36a18 16 0 0 1-36 0Zm66 0h36a18 16 0 0 1-36 0Z"/><circle cx="60" cy="25" r="7" fill="#ffcf73"/><path fill="#ffcf73" d="M39 87q21-18 42 0Z"/>`,
  book: `<path fill="#7eae9f" d="M12 27h96v55H12Z"/><path fill="#fff1d2" d="M60 28Q40 15 18 20v53q22-4 42 9 20-13 42-9V20q-22-5-42 8Z"/><path d="M60 28v54M27 34q9-1 23 4M27 46q9-1 23 4M27 58q9-1 23 4m20-24q14-5 23-4M70 50q14-5 23-4M70 62q14-5 23-4"/>`,
  smile: `<circle cx="60" cy="50" r="38" fill="#ffda79"/><path stroke-width="5" d="M48 37v7m24-7v7"/><path d="M41 55q17 29 38 0"/><path stroke="#eb9777" stroke-width="6" d="M35 50h6m38 0h6"/>`,
};

function illustration(key) {
  return `<svg viewBox="0 0 120 100" fill="none" stroke="#333e37" stroke-width="2.4"
    stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <path fill="#ffce6e" stroke-width="1.7" d="M11 10q0 7 6 8-6 0-6 8 0-8-6-8 6-1 6-8Zm96 42q0 8 7 9-7 0-7 9 0-9-7-9 7-1 7-9Z"/>
    <path stroke-width="3.5" d="M15 74h.1M102 37h.1"/>
    ${drawings[key]}
  </svg>`;
}
