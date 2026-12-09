import './Scene.css'

const Star = ({ x, y, s = 1, c = '#fff', d = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="sc-star" style={{ animationDelay: `${d}s` }} d="M0-10c.9 6 4 9.1 10 10-6 .9-9.1 4-10 10-.9-6-4-9.1-10-10 6-.9 9.1-4 10-10z" fill={c} />
  </g>
)
const Plant = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0c-26-24-26-58 0-76 7 26 7 50 0 76zM0 0c28-16 36-50 10-74-13 26-14 50-10 74zM0 0c-30-6-48-28-40-52 24 12 38 32 40 52z" fill="var(--emerald)" />
    <rect x="-17" y="0" width="34" height="38" rx="7" fill="var(--navy)" />
  </g>
)
const Wall = ({ c }) => <rect width="400" height="400" fill={c} />
const Floor = ({ y = 292, c = '#E9E2D0' }) => (<><rect y={y} width="400" height={400 - y} fill={c} /><rect y={y - 4} width="400" height="6" fill="#fff" opacity=".7" /></>)

const scenes = {
  living: () => (<>
    <Wall c="#DDF3EE" /><Floor />
    <rect x="122" y="40" width="156" height="176" rx="78" fill="#fff" /><rect x="132" y="50" width="136" height="156" rx="68" fill="#CFEAF2" />
    <path d="M200 50v156M132 128h136" stroke="#fff" strokeWidth="7" />
    <path d="M150 292 70 400h110l50-108z" fill="#fff" opacity=".35" />
    <ellipse cx="200" cy="352" rx="150" ry="24" fill="#fff" opacity=".6" />
    <rect x="96" y="222" width="208" height="62" rx="20" fill="var(--navy-700)" /><rect x="84" y="250" width="232" height="56" rx="18" fill="var(--navy)" />
    <rect x="118" y="236" width="42" height="38" rx="11" fill="var(--emerald)" /><rect x="168" y="238" width="42" height="36" rx="11" fill="#fff" opacity=".9" />
    <path d="M340 150v142" stroke="var(--navy)" strokeWidth="4" /><path d="M322 150l8-34h20l8 34z" fill="var(--emerald)" /><rect x="326" y="288" width="28" height="6" rx="3" fill="var(--navy)" />
    <Plant x="58" y="262" s=".9" /><Star x="300" y="76" s="1.7" d="0" /><Star x="96" y="96" s="1" d="1.2" c="var(--emerald)" /><Star x="360" y="230" s=".8" d=".6" />
  </>),
  empty: () => (<>
    <Wall c="#EFF7F4" /><Floor y="278" c="#E6DFCC" />
    <rect x="96" y="56" width="150" height="182" rx="6" fill="#fff" /><rect x="106" y="66" width="130" height="162" fill="#CFEAF2" /><path d="M171 66v162M106 147h130" stroke="#fff" strokeWidth="6" />
    <path d="M106 278h130l92 122H60z" fill="#fff" opacity=".55" />
    <rect x="290" y="96" width="64" height="184" rx="4" fill="var(--navy)" /><circle cx="338" cy="190" r="4" fill="var(--emerald-300)" />
    <Star x="150" y="360" s="1.8" d=".3" c="var(--emerald)" /><Star x="260" y="316" s="1.1" d="1" /><Star x="64" y="130" s="1.2" d=".7" c="var(--emerald)" />
  </>),
  kitchen: () => (<>
    <Wall c="#DDF3EE" /><Floor y="306" />
    <path d="M0 150h400M0 190h400M0 230h400M0 270h400M60 110v200M140 110v200M220 110v200M300 110v200M380 110v200" stroke="#fff" strokeWidth="2" opacity=".7" />
    <rect x="30" y="40" width="130" height="76" rx="8" fill="var(--navy)" /><rect x="170" y="40" width="130" height="76" rx="8" fill="var(--navy-700)" /><path d="M96 40v76M236 40v76" stroke="#fff" strokeWidth="2" opacity=".4" />
    <path d="M322 40h58v26l-12 28h-34l-12-28z" fill="var(--navy)" />
    <rect x="20" y="242" width="360" height="64" rx="8" fill="var(--navy)" /><rect x="14" y="230" width="372" height="16" rx="6" fill="#fff" />
    <path d="M122 242v64M240 242v64" stroke="#fff" strokeWidth="2" opacity=".4" />    <rect x="60" y="192" width="48" height="38" rx="8" fill="#fff" /><path d="M84 192c-14-18-14-34 0-46 8 14 8 30 0 46z" fill="var(--emerald)" />
    <ellipse cx="300" cy="222" rx="30" ry="8" fill="var(--emerald)" /><Star x="190" y="170" s="1.5" d="0" /><Star x="340" y="170" s="1" d=".8" c="var(--emerald)" />
  </>),
  bedroom: () => (<>
    <Wall c="#E9F4F0" /><Floor y="300" />
    <rect x="256" y="52" width="102" height="130" rx="6" fill="#fff" /><rect x="264" y="60" width="86" height="114" fill="#CFEAF2" /><path d="M307 60v114M264 117h86" stroke="#fff" strokeWidth="5" />
    <rect x="52" y="140" width="210" height="120" rx="14" fill="var(--navy)" />
    <rect x="52" y="226" width="226" height="56" rx="10" fill="#fff" /><path d="M52 246h226v36a10 10 0 0 1-10 10H62a10 10 0 0 1-10-10z" fill="var(--emerald)" />
    <rect x="76" y="198" width="68" height="34" rx="12" fill="#fff" /><rect x="154" y="198" width="68" height="34" rx="12" fill="#DDF3EE" />
    <rect x="52" y="290" width="14" height="22" fill="var(--navy)" /><rect x="264" y="290" width="14" height="22" fill="var(--navy)" />
    <rect x="296" y="236" width="56" height="64" rx="6" fill="var(--navy-700)" /><path d="M324 236v-30" stroke="var(--navy)" strokeWidth="4" /><path d="M308 206l8-26h16l8 26z" fill="var(--emerald)" />
    <ellipse cx="170" cy="346" rx="130" ry="20" fill="#fff" opacity=".6" /><Star x="320" y="116" s="1.2" d=".4" c="var(--emerald)" /><Star x="100" y="96" s="1.6" d="0" />
  </>),
  bath: () => (<>
    <Wall c="#DDF3EE" /><Floor y="312" c="#E4E1D4" />
    <path d="M0 80h400M0 120h400M0 160h400M0 200h400M0 240h400M0 280h400M50 40v270M100 40v270M150 40v270M200 40v270M250 40v270M300 40v270M350 40v270" stroke="#fff" strokeWidth="2" opacity=".75" />
    <circle cx="200" cy="130" r="62" fill="#fff" /><circle cx="200" cy="130" r="52" fill="#CFEAF2" /><circle cx="200" cy="130" r="62" fill="none" stroke="var(--navy)" strokeWidth="6" />
    <path d="M170 110c12-14 38-14 52-4" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    <rect x="70" y="256" width="260" height="58" rx="26" fill="#fff" /><rect x="86" y="240" width="228" height="26" rx="13" fill="#fff" stroke="var(--line)" /><rect x="90" y="312" width="16" height="14" fill="var(--navy)" /><rect x="294" y="312" width="16" height="14" fill="var(--navy)" />
    <rect x="334" y="120" width="36" height="6" rx="3" fill="var(--navy)" /><rect x="338" y="126" width="28" height="86" rx="6" fill="var(--emerald)" />
    <Plant x="46" y="256" s=".6" /><Star x="296" y="76" s="1.5" d=".2" /><Star x="100" y="86" s="1" d="1" c="var(--emerald)" />
  </>),
  windows: () => (<>
    <Wall c="#E9F4F0" /><Floor y="320" />
    <rect x="70" y="44" width="260" height="248" rx="8" fill="#fff" /><rect x="82" y="56" width="236" height="224" fill="#CFEAF2" /><path d="M200 56v224M82 168h236" stroke="#fff" strokeWidth="8" />
    <path d="M110 56l60 224M200 56l-50 224" stroke="#fff" strokeWidth="14" opacity=".55" />
    <rect x="54" y="292" width="292" height="14" rx="5" fill="#fff" />
    <path d="M30 40h46v264H30z" fill="var(--navy)" /><path d="M324 40h46v264h-46z" fill="var(--navy-700)" />
    <Plant x="250" y="292" s=".7" /><Star x="140" y="110" s="2" d="0" /><Star x="272" y="96" s="1.1" d=".9" /><Star x="230" y="230" s="1.4" d=".5" />
  </>),
}

export default function Scene({ kind = 'living', label }) {
  const Draw = scenes[kind] || scenes.living
  return (
    <svg className="scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
      <Draw />
    </svg>
  )
}
