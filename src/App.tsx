import { useState } from "react";
import {
  ComposedChart, Area, Line, XAxis, YAxis, Tooltip,
  ReferenceLine, ResponsiveContainer,
} from "recharts";
import { Activity, Heart, Droplet, Wind, ChevronLeft, Zap, Shield } from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────────────
   VELOCITY · Arsenal FC · Digital Twin
   Coach & Trainer facing · Internal use only · All physiological data synthetic
   Real roster: 2024–25 first team squad
   ───────────────────────────────────────────────────────────────────────────── */

// ── Arsenal brand palette ─────────────────────────────────────────────────────
const C = {
  // Grounds
  ground:    "#0C0E12",    // near-black with cool blue undertone
  surface:   "#13161C",
  surfaceHi: "#1A1E27",
  line:      "#252932",
  lineHi:    "#2E3440",
  // Text
  text:      "#EDF0F5",
  muted:     "#B0BBCD",
  faint:     "#7E8DA3",
  // Arsenal brand
  scarlet:   "#EF0107",   // official Arsenal red
  scarletLo: "#2A0A0B",   // very dark red for tinted fills
  gold:      "#C8A951",   // Arsenal gold accent
  // Velocity performance
  jade:      "#00D4A0",   // green readiness
  amber:     "#F5A623",   // caution
  coral:     "#FF4B4B",   // high risk
  brand:     "#5B8BFF",   // Velocity blue
};

const sc = (v) => v >= 80 ? C.jade : v >= 65 ? C.amber : C.coral;

// ── Arsenal 2024–25 First Team Squad ─────────────────────────────────────────
// Real names, numbers, positions, nationalities. All physiological data is synthetic.
const SQUAD = {
  GK: [
    {
      id: 1, name: "David Raya", no: 22, nat: "ESP", age: 29, ht: "1.83m",
      initials: "DR", pos: "GK",
      readiness: 91, rhr: 44, hrv: 58, vo2: 54.2, spo2: 99,
      hsrd: 0, sprints: 0, load: 62,  // GK metrics differ
      concern: "Post-match inflammatory marker slightly elevated. One rest day recommended before next training block.",
      green: "Full green. Distribution and shot-stopping metrics at season peak.",
      dexa: { bf: "11.2", fm: "9.1", lm: "71.4", ag: "0.84" },
      domains: [{ k:"Metabolic", p:92 },{ k:"Inflammatory", p:88 },{ k:"Hormonal", p:85 },{ k:"Cardiovascular", p:90 },{ k:"Endocrine", p:86 }],
    },
    {
      id: 2, name: "Neto", no: 32, nat: "BRA", age: 35, ht: "1.90m",
      initials: "NT", pos: "GK",
      readiness: 77, rhr: 52, hrv: 38, vo2: 50.1, spo2: 98,
      hsrd: 0, sprints: 0, load: 44,
      concern: "HRV suppression entering second day. Veteran physiology — monitor autonomic recovery closely.",
      green: "Autonomic balance restored. Ready for full training load.",
      dexa: { bf: "13.8", fm: "11.6", lm: "72.2", ag: "0.88" },
      domains: [{ k:"Metabolic", p:74 },{ k:"Inflammatory", p:70 },{ k:"Hormonal", p:65 },{ k:"Cardiovascular", p:79 },{ k:"Endocrine", p:72 }],
    },
  ],
  DEF: [
    {
      id: 3, name: "William Saliba", no: 2, nat: "FRA", age: 24, ht: "1.92m",
      initials: "WS", pos: "CB",
      readiness: 89, rhr: 46, hrv: 54, vo2: 57.8, spo2: 99,
      hsrd: 4.2, sprints: 8, load: 78,
      concern: "Hamstring load accumulation from international duty. Manage contact exposure first 48h.",
      green: "Full green. Aerial dominance and positioning metrics at block best.",
      dexa: { bf: "8.9", fm: "7.8", lm: "79.8", ag: "0.82" },
      domains: [{ k:"Metabolic", p:90 },{ k:"Inflammatory", p:87 },{ k:"Hormonal", p:84 },{ k:"Cardiovascular", p:89 },{ k:"Endocrine", p:85 }],
    },
    {
      id: 4, name: "Ben White", no: 4, nat: "ENG", age: 27, ht: "1.86m",
      initials: "BW", pos: "RB",
      readiness: 72, rhr: 54, hrv: 33, vo2: 55.1, spo2: 98,
      hsrd: 3.1, sprints: 6, load: 55,
      concern: "Returning from knee surgery. HRV suppressed. Limit high-speed running to under 3km this session.",
      green: "Recovery trajectory confirmed. Full high-speed running volume cleared.",
      dexa: { bf: "9.4", fm: "8.0", lm: "76.8", ag: "0.83" },
      domains: [{ k:"Metabolic", p:71 },{ k:"Inflammatory", p:64 },{ k:"Hormonal", p:68 },{ k:"Cardiovascular", p:75 },{ k:"Endocrine", p:70 }],
    },
    {
      id: 5, name: "Gabriel Magalhães", no: 6, nat: "BRA", age: 27, ht: "1.90m",
      initials: "GM", pos: "CB",
      readiness: 68, rhr: 57, hrv: 28, vo2: 55.9, spo2: 97,
      hsrd: 2.8, sprints: 5, load: 48,
      concern: "Post-hamstring surgery. Elevated resting HR. Flag for clinical review before contact training.",
      green: "Hamstring load metrics normalised. Full contact training cleared.",
      dexa: { bf: "9.1", fm: "8.0", lm: "79.6", ag: "0.83" },
      domains: [{ k:"Metabolic", p:66 },{ k:"Inflammatory", p:58 },{ k:"Hormonal", p:62 },{ k:"Cardiovascular", p:72 },{ k:"Endocrine", p:65 }],
    },
    {
      id: 6, name: "Jurriën Timber", no: 12, nat: "NED", age: 24, ht: "1.79m",
      initials: "JT", pos: "RB/CB",
      readiness: 84, rhr: 47, hrv: 49, vo2: 58.4, spo2: 99,
      hsrd: 4.8, sprints: 11, load: 74,
      concern: "Zone 4–5 accumulation outpacing clearance this week. Reduce high-intensity interval volume.",
      green: "Zone balance healthy. High-speed capacity at season peak. Full pressing intensity available.",
      dexa: { bf: "8.6", fm: "7.2", lm: "76.5", ag: "0.81" },
      domains: [{ k:"Metabolic", p:86 },{ k:"Inflammatory", p:82 },{ k:"Hormonal", p:80 },{ k:"Cardiovascular", p:85 },{ k:"Endocrine", p:83 }],
    },
    {
      id: 7, name: "Jakub Kiwior", no: 15, nat: "POL", age: 25, ht: "1.89m",
      initials: "JK", pos: "CB/LB",
      readiness: 80, rhr: 50, hrv: 43, vo2: 56.2, spo2: 98,
      hsrd: 3.6, sprints: 7, load: 66,
      concern: "Mild inflammatory signal. Reduce set-piece aerial duel exposure this session.",
      green: "Inflammatory signal cleared. Full training load available.",
      dexa: { bf: "9.8", fm: "8.6", lm: "79.4", ag: "0.85" },
      domains: [{ k:"Metabolic", p:81 },{ k:"Inflammatory", p:76 },{ k:"Hormonal", p:78 },{ k:"Cardiovascular", p:82 },{ k:"Endocrine", p:79 }],
    },
    {
      id: 8, name: "Oleksandr Zinchenko", no: 17, nat: "UKR", age: 28, ht: "1.75m",
      initials: "OZ", pos: "LB/CM",
      readiness: 83, rhr: 49, hrv: 46, vo2: 57.1, spo2: 99,
      hsrd: 4.1, sprints: 9, load: 70,
      concern: "Sleep disruption flagged from wearable. Cognitive load from international schedule compounding.",
      green: "Sleep quality normalised. Inverted fullback pressing intensity fully available.",
      dexa: { bf: "8.2", fm: "6.5", lm: "72.4", ag: "0.80" },
      domains: [{ k:"Metabolic", p:84 },{ k:"Inflammatory", p:81 },{ k:"Hormonal", p:79 },{ k:"Cardiovascular", p:83 },{ k:"Endocrine", p:82 }],
    },
    {
      id: 9, name: "Riccardo Calafiori", no: 33, nat: "ITA", age: 23, ht: "1.88m",
      initials: "RC", pos: "LB/CB",
      readiness: 86, rhr: 46, hrv: 52, vo2: 58.1, spo2: 99,
      hsrd: 4.5, sprints: 10, load: 75,
      concern: "Calf issue flagged from last match. Limit sprinting volume to 80% ceiling this session.",
      green: "Calf markers clear. Carry intensity into match preparation.",
      dexa: { bf: "8.4", fm: "7.0", lm: "77.4", ag: "0.82" },
      domains: [{ k:"Metabolic", p:88 },{ k:"Inflammatory", p:85 },{ k:"Hormonal", p:82 },{ k:"Cardiovascular", p:87 },{ k:"Endocrine", p:84 }],
    },
    {
      id: 10, name: "Kieran Tierney", no: 3, nat: "SCO", age: 28, ht: "1.78m",
      initials: "KT", pos: "LB/LW",
      readiness: 76, rhr: 52, hrv: 36, vo2: 56.8, spo2: 98,
      hsrd: 3.2, sprints: 7, load: 58,
      concern: "HRV trending below personal baseline three days running. Rotation candidate this matchweek.",
      green: "HRV normalised. Overlapping run capacity available.",
      dexa: { bf: "9.2", fm: "7.4", lm: "73.2", ag: "0.83" },
      domains: [{ k:"Metabolic", p:77 },{ k:"Inflammatory", p:73 },{ k:"Hormonal", p:72 },{ k:"Cardiovascular", p:78 },{ k:"Endocrine", p:75 }],
    },
    {
      id: 11, name: "Takehiro Tomiyasu", no: 18, nat: "JPN", age: 26, ht: "1.87m",
      initials: "TT", pos: "RB/CB",
      readiness: 62, rhr: 60, hrv: 24, vo2: 54.4, spo2: 97,
      hsrd: 1.8, sprints: 3, load: 38,
      concern: "Post-knee surgery recovery. Autonomic stress signature active. Training restricted — no contact.",
      green: "Autonomic signature cleared. Begin progressive return protocol.",
      dexa: { bf: "9.6", fm: "8.1", lm: "76.2", ag: "0.84" },
      domains: [{ k:"Metabolic", p:60 },{ k:"Inflammatory", p:54 },{ k:"Hormonal", p:58 },{ k:"Cardiovascular", p:66 },{ k:"Endocrine", p:61 }],
    },
  ],
  MID: [
    {
      id: 12, name: "Martin Ødegaard", no: 8, nat: "NOR", age: 26, ht: "1.78m",
      initials: "MO", pos: "AM/CM", captain: true,
      readiness: 88, rhr: 45, hrv: 56, vo2: 60.1, spo2: 99,
      hsrd: 5.2, sprints: 12, load: 80,
      concern: "Ankle monitoring in place. Zone distribution healthy but manage pressing distance ceiling.",
      green: "Full green. Creative output metrics at season peak. Carry into camp.",
      dexa: { bf: "8.1", fm: "6.4", lm: "72.8", ag: "0.80" },
      domains: [{ k:"Metabolic", p:90 },{ k:"Inflammatory", p:87 },{ k:"Hormonal", p:85 },{ k:"Cardiovascular", p:89 },{ k:"Endocrine", p:86 }],
    },
    {
      id: 13, name: "Declan Rice", no: 41, nat: "ENG", age: 26, ht: "1.88m",
      initials: "DR2", pos: "CM/DM",
      readiness: 85, rhr: 47, hrv: 51, vo2: 59.3, spo2: 99,
      hsrd: 5.8, sprints: 14, load: 84,
      concern: "Top-end sprint accumulation high this block. Recovery debt signal borderline — monitor Z4+Z5.",
      green: "Zone balance clear. Engine room intensity fully available.",
      dexa: { bf: "8.8", fm: "7.6", lm: "78.4", ag: "0.82" },
      domains: [{ k:"Metabolic", p:87 },{ k:"Inflammatory", p:84 },{ k:"Hormonal", p:82 },{ k:"Cardiovascular", p:86 },{ k:"Endocrine", p:83 }],
    },
    {
      id: 14, name: "Thomas Partey", no: 5, nat: "GHA", age: 32, ht: "1.85m",
      initials: "TP", pos: "DM/CM",
      readiness: 74, rhr: 53, hrv: 35, vo2: 56.8, spo2: 98,
      hsrd: 3.4, sprints: 7, load: 58,
      concern: "Chronic load management — veteran physiology. HRV suppressed. Reduce physical duels this session.",
      green: "HRV and autonomic balance restored. Positional control and press-resistance available.",
      dexa: { bf: "10.1", fm: "8.8", lm: "78.3", ag: "0.85" },
      domains: [{ k:"Metabolic", p:75 },{ k:"Inflammatory", p:69 },{ k:"Hormonal", p:67 },{ k:"Cardiovascular", p:77 },{ k:"Endocrine", p:72 }],
    },
    {
      id: 15, name: "Mikel Merino", no: 23, nat: "ESP", age: 29, ht: "1.89m",
      initials: "MM", pos: "CM/AM",
      readiness: 87, rhr: 46, hrv: 53, vo2: 58.9, spo2: 99,
      hsrd: 5.0, sprints: 11, load: 78,
      concern: "Shoulder history — limit aerial contact in training. Load metrics otherwise clean.",
      green: "Full green. Box-to-box intensity and late-run capacity at peak.",
      dexa: { bf: "9.2", fm: "8.0", lm: "78.9", ag: "0.83" },
      domains: [{ k:"Metabolic", p:88 },{ k:"Inflammatory", p:85 },{ k:"Hormonal", p:83 },{ k:"Cardiovascular", p:87 },{ k:"Endocrine", p:84 }],
    },
    {
      id: 16, name: "Jorginho", no: 20, nat: "ITA", age: 33, ht: "1.80m",
      initials: "JO", pos: "DM/CM",
      readiness: 79, rhr: 51, hrv: 40, vo2: 55.2, spo2: 98,
      hsrd: 2.8, sprints: 5, load: 60,
      concern: "Veteran load profile — positional output excellent but athletic output declining. Manage pressing intensity.",
      green: "Press-resistance and distribution metrics stable. Rotation option if competition demands.",
      dexa: { bf: "11.4", fm: "9.4", lm: "73.2", ag: "0.86" },
      domains: [{ k:"Metabolic", p:78 },{ k:"Inflammatory", p:76 },{ k:"Hormonal", p:71 },{ k:"Cardiovascular", p:80 },{ k:"Endocrine", p:77 }],
    },
    {
      id: 17, name: "Oleksandr Zinchenko", no: 17, nat: "UKR", age: 28, ht: "1.75m",
      initials: "OZ2", pos: "CM",
      readiness: 83, rhr: 49, hrv: 46, vo2: 57.1, spo2: 99,
      hsrd: 4.1, sprints: 9, load: 70,
      concern: "Sleep disruption from international travel. Cognitive load compounding.",
      green: "Sleep normalised. Positional midfield role available at full intensity.",
      dexa: { bf: "8.2", fm: "6.5", lm: "72.4", ag: "0.80" },
      domains: [{ k:"Metabolic", p:84 },{ k:"Inflammatory", p:81 },{ k:"Hormonal", p:79 },{ k:"Cardiovascular", p:83 },{ k:"Endocrine", p:82 }],
    },
  ],
  FWD: [
    {
      id: 18, name: "Bukayo Saka", no: 7, nat: "ENG", age: 23, ht: "1.78m",
      initials: "BS", pos: "RW",
      readiness: 82, rhr: 48, hrv: 50, vo2: 61.2, spo2: 99,
      hsrd: 6.1, sprints: 18, load: 85,
      concern: "Returning post-hamstring surgery. Progressive load protocol in place — no more than 80% top speed.",
      green: "Return metrics confirmed. Full winger intensity and sprinting volume cleared.",
      dexa: { bf: "7.8", fm: "6.0", lm: "70.9", ag: "0.79" },
      domains: [{ k:"Metabolic", p:85 },{ k:"Inflammatory", p:80 },{ k:"Hormonal", p:82 },{ k:"Cardiovascular", p:84 },{ k:"Endocrine", p:81 }],
    },
    {
      id: 19, name: "Gabriel Martinelli", no: 11, nat: "BRA", age: 24, ht: "1.78m",
      initials: "GMR", pos: "LW/ST",
      readiness: 90, rhr: 44, hrv: 59, vo2: 62.1, spo2: 99,
      hsrd: 6.8, sprints: 20, load: 88,
      concern: "Zone 5 spike in mid-week training. Marginal recovery debt — protect from extra high-intensity work today.",
      green: "Peak of the block. Explosive output and sprint count at season high. Deploy fully.",
      dexa: { bf: "7.4", fm: "5.7", lm: "71.4", ag: "0.78" },
      domains: [{ k:"Metabolic", p:93 },{ k:"Inflammatory", p:90 },{ k:"Hormonal", p:88 },{ k:"Cardiovascular", p:92 },{ k:"Endocrine", p:89 }],
    },
    {
      id: 20, name: "Kai Havertz", no: 29, nat: "GER", age: 26, ht: "1.93m",
      initials: "KH", pos: "ST/AM",
      readiness: 78, rhr: 51, hrv: 39, vo2: 57.4, spo2: 98,
      hsrd: 4.2, sprints: 9, load: 64,
      concern: "Post-hamstring surgery return. Load tolerance improving but cap high-speed running at 4km this session.",
      green: "Return to full progressive load. Pressing and aerial target metrics available.",
      dexa: { bf: "9.8", fm: "8.6", lm: "79.8", ag: "0.84" },
      domains: [{ k:"Metabolic", p:79 },{ k:"Inflammatory", p:74 },{ k:"Hormonal", p:76 },{ k:"Cardiovascular", p:80 },{ k:"Endocrine", p:77 }],
    },
    {
      id: 21, name: "Leandro Trossard", no: 19, nat: "BEL", age: 30, ht: "1.72m",
      initials: "LT", pos: "LW/ST",
      readiness: 86, rhr: 47, hrv: 52, vo2: 59.8, spo2: 99,
      hsrd: 5.6, sprints: 15, load: 80,
      concern: "Slight adductor tightness flagged. Reduce lateral change-of-direction volume this session.",
      green: "Adductor markers clear. Full pressing and wide forward intensity available.",
      dexa: { bf: "8.3", fm: "6.2", lm: "68.4", ag: "0.81" },
      domains: [{ k:"Metabolic", p:88 },{ k:"Inflammatory", p:84 },{ k:"Hormonal", p:81 },{ k:"Cardiovascular", p:87 },{ k:"Endocrine", p:83 }],
    },
    {
      id: 22, name: "Gabriel Jesus", no: 9, nat: "BRA", age: 28, ht: "1.75m",
      initials: "GJ", pos: "ST/LW",
      readiness: 64, rhr: 59, hrv: 26, vo2: 56.1, spo2: 97,
      hsrd: 1.6, sprints: 2, load: 32,
      concern: "ACL rehabilitation ongoing. No contact training. Gym and pool work only this phase.",
      green: "ACL load metrics cleared for return to running protocol.",
      dexa: { bf: "8.9", fm: "6.8", lm: "69.4", ag: "0.81" },
      domains: [{ k:"Metabolic", p:62 },{ k:"Inflammatory", p:56 },{ k:"Hormonal", p:60 },{ k:"Cardiovascular", p:68 },{ k:"Endocrine", p:63 }],
    },
    {
      id: 23, name: "Raheem Sterling", no: 30, nat: "ENG", age: 30, ht: "1.72m",
      initials: "RS", pos: "RW/LW",
      readiness: 75, rhr: 52, hrv: 37, vo2: 58.6, spo2: 98,
      hsrd: 4.4, sprints: 12, load: 66,
      concern: "Knee issue from training. HRV suppressed. Precautionary limit on explosive acceleration runs.",
      green: "Knee markers cleared. Width and direct running intensity available.",
      dexa: { bf: "8.6", fm: "6.4", lm: "68.2", ag: "0.81" },
      domains: [{ k:"Metabolic", p:76 },{ k:"Inflammatory", p:71 },{ k:"Hormonal", p:73 },{ k:"Cardiovascular", p:78 },{ k:"Endocrine", p:74 }],
    },
  ],
};

// Flatten for easy lookup
const ALL_PLAYERS = [...SQUAD.GK, ...SQUAD.DEF, ...SQUAD.MID, ...SQUAD.FWD];

// ── Trajectory generator ──────────────────────────────────────────────────────
function makeTraj(base, mode, seed) {
  const pts = ["Apr 25","May 2","May 9","May 16","May 23","May 30","Jun 6","Jun 13","Jun 20","Jun 27","Jul 4","Jul 11","Jul 18"];
  const s = (n) => ((seed * 9301 + n * 49297) % 233280) / 233280;
  return pts.map((d, i) => {
    const actual   = i <= 9 ? Math.round(base + Math.sin(i * 0.7 + seed) * 7 + s(i*7) * 4 - 2) : null;
    const forecast = i >= 8 ? Math.round(mode === "concern" ? base - 8 + i * 0.5 : base + 3 + i * 0.7) : null;
    const bandRange = forecast ? (mode === "concern" ? 16 : 10) : 0;
    const bandLow   = forecast ? Math.max(40, forecast - bandRange / 2) : 0;
    return { d, actual, forecast, bandLow, bandRange };
  });
}

// ── Karvonen HR zone calc ─────────────────────────────────────────────────────
function getZones(rhr, age) {
  const maxHR = Math.round(208 - 0.7 * age);
  const hrr   = maxHR - rhr;
  const bpm   = (pct) => Math.round(rhr + pct * hrr);
  return [
    { id:1, label:"Z1", name:"Recovery",   lo:bpm(0.50), hi:bpm(0.60), color:C.jade   },
    { id:2, label:"Z2", name:"Aerobic",    lo:bpm(0.60), hi:bpm(0.70), color:C.brand  },
    { id:3, label:"Z3", name:"Tempo",      lo:bpm(0.70), hi:bpm(0.80), color:C.amber  },
    { id:4, label:"Z4", name:"Threshold",  lo:bpm(0.80), hi:bpm(0.90), color:"#FF8C42" },
    { id:5, label:"Z5", name:"Max",        lo:bpm(0.90), hi:maxHR,     color:C.coral  },
  ];
}

// ── Primitives ────────────────────────────────────────────────────────────────
const Mono = ({ children, style = {} }) => (
  <span style={{ fontFamily: "'Courier New',monospace", ...style }}>{children}</span>
);

function Ring({ value, size = 80 }) {
  const r = size * 0.38, circ = 2 * Math.PI * r, cx = size / 2, cy = size / 2;
  const color = sc(value);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.surfaceHi} strokeWidth={7} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={7}
        strokeDasharray={circ} strokeDashoffset={circ * (1 - value / 100)}
        strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition: "stroke-dashoffset .6s ease" }} />
      <text x={cx} y={cy - 2} textAnchor="middle" fill={color}
        style={{ fontFamily:"'Georgia',serif", fontSize: size * 0.22, fontWeight: 700 }}>
        {value}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill={C.faint}
        style={{ fontFamily:"'Courier New',monospace", fontSize: 7, letterSpacing: ".1em" }}>
        READINESS
      </text>
    </svg>
  );
}

function DomainBar({ label, p }) {
  const color = sc(p);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <Mono style={{ fontSize: 10, color: C.muted }}>{label}</Mono>
        <Mono style={{ fontSize: 10, color }}>{p}th</Mono>
      </div>
      <div style={{ background: C.surfaceHi, borderRadius: 2, height: 4 }}>
        <div style={{ width: `${p}%`, background: color, borderRadius: 2, height: 4, transition: "width .5s ease" }} />
      </div>
    </div>
  );
}

// ── CSS ───────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: ${C.ground}; font-family: 'EB Garamond', Georgia, serif;
               color: ${C.text}; min-height: 100vh; -webkit-tap-highlight-color: transparent; }
  button { font-family: inherit; cursor: pointer; border: none; background: none; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: ${C.line}; border-radius: 2px; }
`;

// ── Squad Home Screen ─────────────────────────────────────────────────────────
function SquadScreen({ week, setWeek, onSelect }) {
  const [activeFilter, setActiveFilter] = useState(null);

  const allPlayers = [...SQUAD.GK, ...SQUAD.DEF, ...SQUAD.MID, ...SQUAD.FWD];
  const rCount = allPlayers.filter(p => p.readiness >= 80).length;
  const wCount = allPlayers.filter(p => p.readiness >= 65 && p.readiness < 80).length;
  const fCount = allPlayers.filter(p => p.readiness < 65).length;

  const filterFn = (p) => {
    if (!activeFilter) return true;
    if (activeFilter === "ready")   return p.readiness >= 80;
    if (activeFilter === "monitor") return p.readiness >= 65 && p.readiness < 80;
    if (activeFilter === "reduced") return p.readiness < 65;
    return true;
  };

  const rawGroups = [
    { key: "GK",  label: "Goalkeepers", players: SQUAD.GK  },
    { key: "DEF", label: "Defenders",   players: SQUAD.DEF },
    { key: "MID", label: "Midfielders", players: SQUAD.MID },
    { key: "FWD", label: "Forwards",    players: SQUAD.FWD },
  ];
  const groups = rawGroups
    .map(g => ({ ...g, players: g.players.filter(filterFn) }))
    .filter(g => g.players.length > 0);

  return (
    <div style={{ maxWidth: 540, margin: "0 auto", paddingBottom: 40 }}>

      {/* Header */}
      <div style={{
        padding: "24px 20px 18px",
        borderBottom: `1px solid ${C.line}`,
        background: `linear-gradient(180deg, ${C.scarletLo} 0%, ${C.ground} 100%)`,
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
              <span style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 22,
                             fontWeight: 700, color: C.text, letterSpacing: "-.01em" }}>
                Velocity
              </span>
              <span style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 22,
                             fontWeight: 700, color: C.scarlet, letterSpacing: "-.01em" }}>
                · Arsenal FC
              </span>
            </div>
            <div style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 15,
                          fontWeight: 400, color: C.muted, letterSpacing: ".01em" }}>
              Digital Twin · 2024–25 First Team
            </div>
            <Mono style={{ fontSize: 10.5, color: C.faint, display: "block", marginTop: 3 }}>
              Coach & Trainer View · Internal Use Only
            </Mono>
          </div>
          {/* Arsenal cannon emblem placeholder */}
          <div style={{
            width: 44, height: 44, borderRadius: 8,
            background: `${C.scarlet}22`, border: `1.5px solid ${C.scarlet}44`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Shield size={22} color={C.scarlet} />
          </div>
        </div>

        {/* Clickable filter chips */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {[
            { id: "ready",   label: "Ready",   count: rCount, color: C.jade  },
            { id: "monitor", label: "Monitor", count: wCount, color: C.amber },
            { id: "reduced", label: "Reduced", count: fCount, color: C.coral },
          ].map(({ id, label, count, color }) => {
            const active = activeFilter === id;
            return (
              <button key={id}
                onClick={() => setActiveFilter(active ? null : id)}
                style={{
                  display: "flex", alignItems: "center", gap: 7, padding: "6px 13px",
                  background: active ? `${color}28` : `${color}10`,
                  border: `1.5px solid ${active ? color : color + "44"}`,
                  borderRadius: 99, cursor: "pointer",
                  transition: "all .15s ease",
                  outline: "none",
                }}>
                <div style={{
                  width: 7, height: 7, borderRadius: "50%", background: color,
                  boxShadow: active ? `0 0 6px ${color}` : "none",
                  transition: "box-shadow .15s ease",
                }} />
                <Mono style={{ fontSize: 11, color, fontWeight: active ? 600 : 400 }}>
                  {count} {label}
                </Mono>
                {active && (
                  <Mono style={{ fontSize: 9.5, color: color, marginLeft: 2, opacity: 0.7 }}>✕</Mono>
                )}
              </button>
            );
          })}
          {activeFilter && (
            <button onClick={() => setActiveFilter(null)} style={{
              padding: "6px 13px", background: "transparent",
              border: `1px solid ${C.line}`, borderRadius: 99, cursor: "pointer",
            }}>
              <Mono style={{ fontSize: 11, color: C.muted }}>All squad</Mono>
            </button>
          )}
        </div>

        {/* Week toggle */}
        <div style={{ display: "flex", gap: 5, padding: 4, background: C.surfaceHi,
                      border: `1px solid ${C.line}`, borderRadius: 8 }}>
          {[["concern", "Concern"], ["positive", "Green-light"]].map(([id, label]) => {
            const on = week === id;
            const oc = id === "positive" ? C.jade : C.amber;
            return (
              <button key={id} onClick={() => setWeek(id)} style={{
                flex: 1, padding: "8px 6px", borderRadius: 6,
                fontFamily: "'Courier New',monospace", fontSize: 11,
                background: on ? `${oc}1C` : "transparent",
                color: on ? oc : C.faint, transition: "all .16s ease",
              }}>
                {label} week
              </button>
            );
          })}
        </div>
      </div>

      {/* Positional groups */}
      {groups.map(({ key, label, players }) => (
        <div key={key}>
          {/* Group header */}
          <div style={{
            padding: "12px 20px 8px",
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <Mono style={{ fontSize: 9.5, color: C.scarlet, letterSpacing: ".12em",
                           textTransform: "uppercase", fontWeight: 600 }}>
              {label}
            </Mono>
            <div style={{ flex: 1, height: 1, background: `${C.scarlet}33` }} />
            <Mono style={{ fontSize: 9.5, color: C.faint }}>
              {players.length}{activeFilter ? ` / ${rawGroups.find(g => g.key === key)?.players?.length ?? players.length}` : ""}
            </Mono>
          </div>

          {/* Player cards */}
          <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 7 }}>
            {players.map(p => {
              const color = sc(p.readiness);
              const isConcern = week === "concern";
              return (
                <button key={p.id} onClick={() => onSelect(p.id)} style={{
                  width: "100%", textAlign: "left",
                  background: C.surface, border: `1px solid ${C.line}`,
                  borderRadius: 12, padding: "13px 15px",
                  display: "flex", alignItems: "center", gap: 13,
                  transition: "border-color .15s, background .15s",
                }}>
                  {/* Number badge */}
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: `${C.scarlet}1A`, border: `1px solid ${C.scarlet}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Mono style={{ fontSize: 11, color: C.scarlet, fontWeight: 600 }}>{p.no}</Mono>
                  </div>

                  {/* Name + meta */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: 15, fontWeight: 600, color: C.text,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      display: "flex", alignItems: "center", gap: 6,
                    }}>
                      {p.name}
                      {p.captain && <span style={{ fontSize: 10, color: C.gold, fontStyle: "italic" }}>(C)</span>}
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 2, flexWrap: "wrap" }}>
                      <Mono style={{ fontSize: 10, color: C.muted }}>{p.pos}</Mono>
                      <Mono style={{ fontSize: 10, color: C.faint }}>{p.nat} · {p.age}y</Mono>
                    </div>
                  </div>

                  {/* Readiness + chevron */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>
                      {p.readiness}
                    </div>
                    {isConcern && p.readiness < 75 && (
                      <Mono style={{ fontSize: 8.5, color: C.coral, letterSpacing: ".06em" }}>REDUCED</Mono>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div style={{ padding: "20px 20px 0", textAlign: "center" }}>
        <Mono style={{ fontSize: 8.5, color: C.faint, display: "block", lineHeight: 1.6 }}>
          Synthetic physiological data · Demonstration only · Velocity Health
        </Mono>
      </div>
    </div>
  );
}

// ── Player Detail Screen ──────────────────────────────────────────────────────
function PlayerScreen({ playerId, week, onBack }) {
  const A = ALL_PLAYERS.find(p => p.id === playerId);
  const traj = makeTraj(A.readiness, week, A.id * 13);
  const isConcern = week === "concern";
  const color = sc(A.readiness);
  const zones = getZones(A.rhr, A.age);

  const isGK = A.pos === "GK";

  return (
    <div style={{ maxWidth: 540, margin: "0 auto", paddingBottom: 48 }}>

      {/* Sticky nav */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 16px 14px",
        borderBottom: `1px solid ${C.line}`,
        background: C.ground, position: "sticky", top: 0, zIndex: 10,
      }}>
        <button onClick={onBack} style={{
          display: "flex", alignItems: "center", gap: 5,
          color: C.scarlet, padding: "5px 10px 5px 7px",
          background: `${C.scarlet}14`, border: `1px solid ${C.scarlet}33`,
          borderRadius: 99, fontSize: 13, fontWeight: 600,
        }}>
          <ChevronLeft size={15} color={C.scarlet} /> Squad
        </button>
        <Mono style={{ fontSize: 10, color: C.muted, letterSpacing: ".06em" }}>
          {isConcern ? "CONCERN WEEK" : "GREEN-LIGHT WEEK"}
        </Mono>
      </div>

      <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Identity */}
        <div style={{
          background: C.surface, border: `1px solid ${C.line}`,
          borderRadius: 16, padding: "18px 18px",
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <Mono style={{ fontSize: 8.5, color: C.scarlet, letterSpacing: ".14em",
                             textTransform: "uppercase", display: "block", marginBottom: 5 }}>
                Arsenal FC · Digital Twin
              </Mono>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.text, lineHeight: 1.1, display: "flex", alignItems: "center", gap: 8 }}>
                {A.name}
                {A.captain && <span style={{ fontSize: 12, color: C.gold, fontStyle: "italic", fontWeight: 400 }}>(C)</span>}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 6, flexWrap: "wrap" }}>
                <Mono style={{ fontSize: 11, color: C.muted }}>#{A.no} · {A.pos}</Mono>
                <Mono style={{ fontSize: 11, color: C.faint }}>{A.nat} · {A.age}y · {A.ht}</Mono>
              </div>
            </div>
            <Ring value={A.readiness} size={84} />
          </div>
        </div>

        {/* Engine call */}
        <div style={{
          background: isConcern ? `${C.amber}0D` : `${C.jade}0D`,
          border: `1px solid ${isConcern ? C.amber : C.jade}40`,
          borderRadius: 14, padding: "15px 17px",
        }}>
          <Mono style={{
            fontSize: 9, letterSpacing: ".1em", textTransform: "uppercase",
            color: isConcern ? C.amber : C.jade, display: "block", marginBottom: 7,
          }}>
            Engine call · {isConcern ? "Concern week" : "Green-light week"}
          </Mono>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.text, marginBottom: 7, lineHeight: 1.3 }}>
            {isConcern
              ? "Reduce training intensity. Monitor before next session."
              : "Full intensity available. Deploy without restriction."}
          </div>
          <div style={{ fontFamily: "'Courier New',monospace", fontSize: 12.5, color: C.muted, lineHeight: 1.65 }}>
            {isConcern ? A.concern : A.green}
          </div>
        </div>

        {/* Vitals */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          {[
            { label: "Resting HR", value: A.rhr,  unit: "bpm",        icon: <Heart size={13} color={C.coral} /> },
            { label: "HRV",        value: A.hrv,  unit: "ms",         icon: <Activity size={13} color={C.brand} /> },
            { label: "VO₂ Max",    value: A.vo2,  unit: "ml/kg/min",  icon: <Wind size={13} color={C.jade} /> },
            { label: "SpO₂",       value: A.spo2, unit: "%",          icon: <Droplet size={13} color={C.brand} /> },
          ].map(v => (
            <div key={v.label} style={{
              background: C.surface, border: `1px solid ${C.line}`,
              borderRadius: 12, padding: "13px 14px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <Mono style={{ fontSize: 10, color: C.muted }}>{v.label}</Mono>
                {v.icon}
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: C.text, lineHeight: 1, fontFamily: "'EB Garamond',Georgia,serif" }}>
                {v.value}
                <span style={{ fontSize: 10, color: C.faint, marginLeft: 3, fontWeight: 400, fontFamily: "'Courier New',monospace" }}>{v.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Football-specific metrics */}
        {!isGK && (
          <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 16px" }}>
            <Mono style={{ fontSize: 9.5, color: C.scarlet, letterSpacing: ".1em",
                           textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              Match load metrics · last session
            </Mono>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { label: "HSRD", value: A.hsrd, unit: "km", icon: <Zap size={12} color={C.amber} /> },
                { label: "Sprints", value: A.sprints, unit: "runs", icon: <Activity size={12} color={C.jade} /> },
                { label: "Load Index", value: A.load, unit: "AU", icon: <Shield size={12} color={C.brand} /> },
              ].map(m => (
                <div key={m.label} style={{
                  background: C.surfaceHi, border: `1px solid ${C.line}`,
                  borderRadius: 10, padding: "10px 12px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                    <Mono style={{ fontSize: 9, color: C.muted }}>{m.label}</Mono>
                    {m.icon}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: C.text, lineHeight: 1 }}>
                    {m.value}
                    <span style={{ fontSize: 9, color: C.faint, marginLeft: 2, fontWeight: 400, fontFamily: "'Courier New',monospace" }}>{m.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trajectory */}
        <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 14px" }}>
          <Mono style={{ fontSize: 9.5, color: C.brand, letterSpacing: ".1em",
                         textTransform: "uppercase", display: "block", marginBottom: 12 }}>
            Readiness trajectory · 21-day window
          </Mono>
          <div style={{ height: 170 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={traj} margin={{ top: 4, right: 4, bottom: 0, left: -26 }}>
                <XAxis dataKey="d" interval={2}
                  tick={{ fill: C.faint, fontSize: 9, fontFamily: "'Courier New',monospace" }}
                  axisLine={false} tickLine={false} />
                <YAxis domain={[40, 100]}
                  tick={{ fill: C.faint, fontSize: 9, fontFamily: "'Courier New',monospace" }}
                  axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{
                  background: C.surface, border: `1px solid ${C.lineHi}`,
                  borderRadius: 6, fontSize: 11,
                }} labelStyle={{ color: C.muted }} />
                <Area type="monotone" dataKey="bandLow" stackId="b" stroke="none" fill="transparent" />
                <Area type="monotone" dataKey="bandRange" stackId="b" stroke="none"
                  fill={isConcern ? `${C.coral}16` : `${C.jade}16`} />
                <Line type="monotone" dataKey="actual" stroke={C.brand} strokeWidth={2.5}
                  dot={{ fill: C.brand, r: 3 }} connectNulls={false} />
                <Line type="monotone" dataKey="forecast"
                  stroke={isConcern ? C.coral : C.jade}
                  strokeWidth={2} strokeDasharray="5 4" dot={false} connectNulls={false} />
                <ReferenceLine x="Jul 4" stroke={C.lineHi} strokeDasharray="3 3"
                  label={{ value: "Today", fill: C.faint, fontSize: 9,
                           fontFamily: "'Courier New',monospace", position: "insideTopRight" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* HR Zones — Karvonen + Seiler */}
        <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 16px" }}>
          <Mono style={{ fontSize: 9.5, color: C.brand, letterSpacing: ".1em",
                         textTransform: "uppercase", display: "block", marginBottom: 6 }}>
            HR zones · Karvonen HRR · Seiler 5-zone
          </Mono>
          <Mono style={{ fontSize: 9, color: C.faint, display: "block", marginBottom: 12, lineHeight: 1.5 }}>
            MaxHR {Math.round(208 - 0.7 * A.age)} bpm · HRR {Math.round(208 - 0.7 * A.age) - A.rhr} bpm · Individual calibration
          </Mono>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
            {zones.map(z => (
              <span key={z.id} style={{
                fontFamily: "'Courier New',monospace", fontSize: 9.5, padding: "3px 8px",
                borderRadius: 4, color: z.color,
                border: `1px solid ${z.color}50`, background: `${z.color}12`,
              }}>
                {z.label} {z.lo}–{z.hi}
              </span>
            ))}
          </div>
          {/* Session zone bars — synthetic for 3 recent sessions */}
          {[
            { day: "Mon", z: [18, 26, 22, 10, 4] },
            { day: "Wed", z: [14, 20, 25, 14, 7] },
            { day: "Fri", z: [20, 28, 18, 9, 5] },
          ].map((sess, i) => {
            const total = sess.z.reduce((a, b) => a + b, 0);
            const debt = (sess.z[3] + sess.z[4]) > (sess.z[0] + sess.z[1]) * 0.6;
            return (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <Mono style={{ fontSize: 10, color: C.muted }}>{sess.day}</Mono>
                  <Mono style={{ fontSize: 10, color: debt ? C.amber : C.jade }}>
                    {debt ? "debt" : "clear"}
                  </Mono>
                </div>
                <div style={{ display: "flex", height: 8, borderRadius: 2, overflow: "hidden", gap: 1 }}>
                  {sess.z.map((mins, zi) => (
                    <div key={zi} style={{
                      width: `${(mins / total) * 100}%`,
                      background: zones[zi].color, opacity: 0.9,
                    }} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* DEXA */}
        <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <Mono style={{ fontSize: 9.5, color: C.brand, letterSpacing: ".1em", textTransform: "uppercase" }}>
              Body composition · DEXA
            </Mono>
            <Mono style={{
              fontSize: 9, padding: "3px 8px", borderRadius: 4,
              color: C.gold, border: `1px solid ${C.gold}55`, background: `${C.gold}12`,
            }}>
              AFC PROFILE
            </Mono>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
            {[
              { l: "Body fat",  v: A.dexa.bf, u: "%" },
              { l: "Fat mass",  v: A.dexa.fm, u: "kg" },
              { l: "Lean mass", v: A.dexa.lm, u: "kg" },
              { l: "A/G ratio", v: A.dexa.ag, u: "" },
            ].map(t => (
              <div key={t.l} style={{
                background: C.surfaceHi, border: `1px solid ${C.line}`,
                borderRadius: 9, padding: "10px 12px",
              }}>
                <Mono style={{ fontSize: 10, color: C.muted, display: "block", marginBottom: 4 }}>{t.l}</Mono>
                <div style={{ fontSize: 21, fontWeight: 700, color: C.text, lineHeight: 1 }}>
                  {t.v}
                  <span style={{ fontSize: 9, color: C.faint, marginLeft: 2, fontWeight: 400, fontFamily: "'Courier New',monospace" }}>{t.u}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Biomarker domains */}
        <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 16px" }}>
          <Mono style={{ fontSize: 9.5, color: C.brand, letterSpacing: ".1em",
                         textTransform: "uppercase", display: "block", marginBottom: 12 }}>
            Biomarker domains · current panel
          </Mono>
          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {A.domains.map(d => <DomainBar key={d.k} label={d.k} p={d.p} />)}
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", paddingTop: 6 }}>
          <Mono style={{ fontSize: 8.5, color: C.faint, display: "block", lineHeight: 1.6 }}>
            Synthetic physiological data · Demonstration only · Velocity Health
          </Mono>
        </div>

      </div>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [week, setWeek] = useState("concern");
  const selected = ALL_PLAYERS.find(p => p.id === selectedId);

  return (
    <>
      <style>{CSS}</style>
      <div style={{ minHeight: "100vh", background: C.ground }}>
        {selected
          ? <PlayerScreen playerId={selectedId} week={week} onBack={() => setSelectedId(null)} />
          : <SquadScreen week={week} setWeek={setWeek} onSelect={setSelectedId} />
        }
      </div>
    </>
  );
}