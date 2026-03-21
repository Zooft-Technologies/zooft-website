"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const phases = [
  {
    num: "01",
    title: "Discovery",
    tagline: "We listen before we build.",
    color: "#4ade80",
    dimColor: "rgba(74,222,128,0.18)",
    description:
      "Every project begins with understanding — not assumptions. We map your users, your goals, and your constraints before a line of code exists.",
    details: [
      "Stakeholder interviews & user research",
      "Requirements mapping & gap analysis",
      "Success metrics agreed upfront",
      "Architecture possibilities explored",
    ],
  },
  {
    num: "02",
    title: "Planning",
    tagline: "We map every step before we move.",
    color: "#60a5fa",
    dimColor: "rgba(96,165,250,0.18)",
    description:
      "A detailed roadmap agreed with you — sprint breakdowns, architecture decisions, tech stack choices, and realistic timelines. No surprises mid-project.",
    details: [
      "System architecture & tech stack decision",
      "Sprint plan with clear milestones",
      "Timeline & budget sign-off",
      "Test strategy defined (TDD approach)",
    ],
  },
  {
    num: "03",
    title: "Development",
    tagline: "We build in the open, test constantly.",
    color: "#fb923c",
    dimColor: "rgba(251,146,60,0.18)",
    description:
      "Two-week agile sprints. You see working software regularly. Tests written first (TDD), code reviewed every sprint, and feedback loops keep you in full control.",
    details: [
      "Test-driven: Red → Green → Refactor",
      "2-week sprints with live demos",
      "Continuous integration & automated testing",
      "Security reviews built into every sprint",
    ],
  },
  {
    num: "04",
    title: "Launch & Support",
    tagline: "We ship — then the cycle continues.",
    color: "#c084fc",
    dimColor: "rgba(192,132,252,0.18)",
    description:
      "Deployment, monitoring, and handover — then the loop restarts. New features feed back into Discovery, keeping your product evolving rather than stagnating.",
    details: [
      "Production deployment & monitoring",
      "Team handover & documentation",
      "Ongoing support plan",
      "New features re-enter Discovery → cycle repeats",
    ],
  },
];

// ─── SVG arc helper ───────────────────────────────────────────────────────────
// Converts polar (cx, cy, r, angleDeg) → cartesian x, y
function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

// Builds an SVG arc path string for an annular segment
function arcPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
) {
  const s = polar(cx, cy, r, startDeg);
  const e = polar(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

// Midpoint of an arc — used to place the label
function arcMid(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  return polar(cx, cy, r, (startDeg + endDeg) / 2);
}

// ─── Cycle diagram ────────────────────────────────────────────────────────────
const CX = 200;
const CY = 200;
const R_OUTER = 170;
const R_INNER = 110;
const GAP = 10; // degrees gap between segments

const segments = phases.map((_, i) => {
  const segAngle = 90 - GAP;
  const start = i * 90 + GAP / 2;
  const end = start + segAngle;
  return { start, end };
});

function CycleDiagram({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-[400px] mx-auto">
      {/* Subtle background ring */}
      <circle
        cx={CX}
        cy={CY}
        r={(R_OUTER + R_INNER) / 2}
        fill="none"
        stroke="rgba(74,222,128,0.06)"
        strokeWidth={R_OUTER - R_INNER}
      />

      {/* Arc segments */}
      {phases.map((phase, i) => {
        const seg = segments[i];
        const isActive = i === active;
        const mid = arcMid(CX, CY, (R_OUTER + R_INNER) / 2 + 4, seg.start, seg.end);
        const labelR = R_OUTER + 22;
        const labelPos = arcMid(CX, CY, labelR, seg.start, seg.end);

        return (
          <g key={i} style={{ cursor: "pointer" }} onClick={() => onSelect(i)}>
            {/* Arc stroke — active is wider + full opacity */}
            <motion.path
              d={arcPath(CX, CY, (R_OUTER + R_INNER) / 2, seg.start, seg.end)}
              fill="none"
              stroke={isActive ? phase.color : phase.dimColor}
              strokeWidth={isActive ? R_OUTER - R_INNER : (R_OUTER - R_INNER) * 0.65}
              strokeLinecap="round"
              animate={{
                stroke: isActive ? phase.color : phase.dimColor,
                strokeWidth: isActive
                  ? R_OUTER - R_INNER
                  : (R_OUTER - R_INNER) * 0.65,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Arrow tip at end of arc */}
            {isActive && (
              <motion.circle
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                cx={polar(CX, CY, (R_OUTER + R_INNER) / 2, seg.end - 3).x}
                cy={polar(CX, CY, (R_OUTER + R_INNER) / 2, seg.end - 3).y}
                r={5}
                fill={phase.color}
              />
            )}

            {/* Number label on the arc */}
            <text
              x={mid.x}
              y={mid.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={isActive ? 13 : 11}
              fontWeight={isActive ? 700 : 500}
              fill={isActive ? "#0a1a0a" : phase.color}
              style={{ userSelect: "none", transition: "font-size 0.2s" }}
            >
              {phase.num}
            </text>

            {/* Outer label */}
            <text
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={10}
              fontWeight={isActive ? 600 : 400}
              fill={isActive ? phase.color : "rgba(255,255,255,0.35)"}
              style={{ userSelect: "none", transition: "fill 0.2s" }}
            >
              {phase.title}
            </text>
          </g>
        );
      })}

      {/* Centre circle */}
      <circle
        cx={CX}
        cy={CY}
        r={R_INNER - 12}
        fill="rgba(8,14,8,0.95)"
        stroke="rgba(74,222,128,0.12)"
        strokeWidth={1}
      />

      {/* Centre content — animated phase number */}
      <AnimatePresence mode="wait">
        <motion.g key={active}>
          <motion.text
            x={CX}
            y={CY - 14}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={32}
            fontWeight={700}
            fill={phases[active].color}
            initial={{ opacity: 0, y: CY - 6 }}
            animate={{ opacity: 1, y: CY - 14 }}
            exit={{ opacity: 0, y: CY - 22 }}
            transition={{ duration: 0.3 }}
            style={{ userSelect: "none" }}
          >
            {phases[active].num}
          </motion.text>
          <motion.text
            x={CX}
            y={CY + 12}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={11}
            fontWeight={500}
            fill="rgba(255,255,255,0.60)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ userSelect: "none" }}
          >
            {phases[active].title}
          </motion.text>
        </motion.g>
      </AnimatePresence>

      {/* "ITERATIVE" badge below centre */}
      <text
        x={CX}
        y={CY + 32}
        textAnchor="middle"
        fontSize={8}
        fontWeight={600}
        fill="rgba(74,222,128,0.35)"
        letterSpacing="0.18em"
        style={{ userSelect: "none" }}
      >
        ITERATIVE
      </text>
    </svg>
  );
}

// ─── Detail panel ─────────────────────────────────────────────────────────────
function DetailPanel({ phase, index }: { phase: (typeof phases)[0]; index: number }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col h-full"
      >
        {/* Phase label */}
        <div className="flex items-center gap-3 mb-5">
          <span
            className="text-[10px] font-bold uppercase"
            style={{ letterSpacing: "0.22em", color: "rgba(255,255,255,0.35)" }}
          >
            Phase {phase.num} of 04
          </span>
          <span className="h-px flex-1" style={{ background: "rgba(255,255,255,0.08)" }} />
        </div>

        {/* Title + tagline */}
        <h3
          className="font-extrabold mb-1"
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            letterSpacing: "-0.025em",
            color: phase.color,
            lineHeight: 1.1,
          }}
        >
          {phase.title}
        </h3>
        <p className="text-sm italic mb-5" style={{ color: "rgba(255,255,255,0.45)", letterSpacing: "0.03em" }}>
          {phase.tagline}
        </p>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-6" style={{ lineHeight: 1.85, wordSpacing: "0.03em" }}>
          {phase.description}
        </p>

        {/* Detail list */}
        <ul className="flex flex-col gap-2.5 flex-1">
          {phase.details.map((d, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-3 text-sm text-gray-400"
              style={{ lineHeight: 1.6 }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                style={{ background: phase.color }}
              />
              {d}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function ProcessTimeline() {
  const [active, setActive] = useState(0);

  function next() {
    setActive((v) => (v + 1) % phases.length);
  }
  function prev() {
    setActive((v) => (v - 1 + phases.length) % phases.length);
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* Left: cycle SVG */}
        <div>
          <CycleDiagram active={active} onSelect={setActive} />

          {/* Navigation dots + buttons */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 bg-white/4 text-gray-400 hover:text-white hover:border-green-800/60 hover:bg-green-500/10 transition-all duration-200"
              aria-label="Previous phase"
            >
              <ArrowRight size={14} className="rotate-180" />
            </button>

            <div className="flex items-center gap-2">
              {phases.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === active ? 22 : 8,
                    height: 8,
                    background: i === active ? phases[i].color : "rgba(255,255,255,0.12)",
                  }}
                  aria-label={`Go to phase ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 bg-white/4 text-gray-400 hover:text-white hover:border-green-800/60 hover:bg-green-500/10 transition-all duration-200"
              aria-label="Next phase"
            >
              {active === phases.length - 1 ? (
                <RotateCcw size={14} />
              ) : (
                <ArrowRight size={14} />
              )}
            </button>
          </div>
        </div>

        {/* Right: detail panel */}
        <div
          className="relative rounded-3xl overflow-hidden border border-green-900/50 p-8 md:p-10 min-h-[380px] flex flex-col"
          style={{
            background: "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)",
            boxShadow: "0 8px 48px rgba(0,0,0,0.50)",
          }}
        >
          {/* Top accent bar coloured per active phase */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-0.5"
            animate={{ background: `linear-gradient(to right, transparent, ${phases[active].color}, transparent)` }}
            transition={{ duration: 0.4 }}
          />

          {/* Corner glow */}
          <motion.div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
            animate={{
              background: `radial-gradient(circle, ${phases[active].color}28 0%, transparent 70%)`,
            }}
            transition={{ duration: 0.4 }}
            style={{ filter: "blur(24px)" }}
          />

          <DetailPanel phase={phases[active]} index={active} />
        </div>
      </div>

      {/* Cycle label strip */}
      <motion.div
        className="mt-10 flex items-center justify-center gap-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <span className="h-px w-12 bg-green-900" />
        <span className="text-[10px] font-semibold uppercase text-green-800" style={{ letterSpacing: "0.22em" }}>
          Each phase feeds back into the next — continuously
        </span>
        <span className="h-px w-12 bg-green-900" />
      </motion.div>
    </div>
  );
}