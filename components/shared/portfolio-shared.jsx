'use client';

// import {
//   InteractiveOrbitalGraphic,
//   ServicesTicker,
//   BeyondTheScreenSection
// } from '@/components/shared/portfolio-shared';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Compass, Code2, Bike, Trees, ArrowUpRight, ArrowRight, Sparkles, Layers, Cpu, Globe, CheckCircle2, AlertCircle, Menu, X, Terminal, Mountain, Clock, MapPin, Mail, ChevronRight, Sliders, Activity, Gauge, BookOpen, Send, ExternalLink, Filter, Sun, Wind, Zap, ShieldCheck, Workflow } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_PROJECTS, JOURNAL_POSTS, RIDE_LOGS, TICKER_ITEMS } from '@/data/portfolio-data';
function StudioPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1250; // Crisp ~1.25s load so it delights without blocking

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => {
          onComplete();
        }, 380);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 180);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#0B0F0E] text-[#F3F1EC] px-6 py-8 md:px-12 transition-all duration-500 ${
        exiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
      aria-label="Loading Pixels & Pedals Studio"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-[#9AA69F]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#B8F34D] animate-pulse" />
          pixpedal.com // initializing telemetry
        </span>
        <button
          onClick={handleSkip}
          className="text-[#9AA69F] hover:text-[#B8F34D] underline underline-offset-4 transition-colors cursor-pointer"
        >
          Skip Intro →
        </button>
      </div>

      {/* Center Minimalist Bicycle-Spoke + Pixel-Grid Emblem */}
      <div className="flex flex-col items-center justify-center my-auto">
        <div className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className="w-full h-full"
            style={{ transform: `rotate(${progress * 2.4}deg)`, transition: 'transform 60ms linear' }}
          >
            {/* Outer Rim */}
            <circle
              cx="70"
              cy="70"
              r="62"
              fill="none"
              stroke="#24302C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="70"
              cy="70"
              r="54"
              fill="none"
              stroke="#B8F34D"
              strokeWidth="2"
              strokeDasharray={339}
              strokeDashoffset={339 - (339 * progress) / 100}
              strokeLinecap="round"
            />
            {/* Bicycle Wheel Spokes */}
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <line
                key={deg}
                x1="70"
                y1="18"
                x2="70"
                y2="122"
                stroke="#2D3D37"
                strokeWidth="1"
                transform={`rotate(${deg} 70 70)`}
              />
            ))}
            {/* Center Hub */}
            <circle cx="70" cy="70" r="14" fill="#0B0F0E" stroke="#E58C4A" strokeWidth="2" />
          </svg>
          {/* Stationary Pixel Cluster Core */}
          <div className="absolute grid grid-cols-2 gap-1">
            <span className="w-2 h-2 bg-[#B8F34D] rounded-[1px]" />
            <span className="w-2 h-2 bg-[#E58C4A] rounded-[1px]" />
            <span className="w-2 h-2 bg-[#F3F1EC] rounded-[1px]" />
            <span className="w-2 h-2 bg-[#B8F34D]/40 rounded-[1px]" />
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-lg md:text-xl font-semibold tracking-tight text-[#F3F1EC]">
            Pixels <span className="text-[#B8F34D]">&amp;</span> Pedals
          </p>
          <p className="mt-1.5 text-xs md:text-sm font-mono text-[#9AA69F]">
            Curiosity, Clean Code &amp; Open Roads
          </p>
        </div>
      </div>

      {/* Bottom Progress Counter */}
      <div className="w-full max-w-xl mx-auto">
        <div className="flex items-end justify-between mb-2">
          <span className="text-xs font-mono text-[#9AA69F]">
            CALIBRATING ORBITAL &amp; STUDIO ROUTES
          </span>
          <span className="text-3xl md:text-4xl font-mono font-bold text-[#B8F34D]">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-1 w-full bg-[#1A2420] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#B8F34D] via-[#8CE563] to-[#E58C4A] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function InteractiveOrbitalGraphic() {
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState('craft');

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    setMouse({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setMouse({ x: 0, y: 0 });
  };

  
const satellites = [
  {
    id: 'pixels',
    label: 'PIXELS // WORDPRESS & NEXT.JS',
    metric: 'DIGITAL EXPERIENCES',
    color: '#B8F34D',
    posClass: 'top-4 left-2 sm:left-6',
    factor: 18
  },
  {
    id: 'pedals',
    label: 'PEDALS // ROAD EXPLORATION',
    metric: 'RIDE • DISCOVER • REPEAT',
    color: '#E58C4A',
    posClass: 'bottom-8 right-2 sm:right-4',
    factor: -22
  },
  {
    id: 'craft',
    label: 'LARAVEL & PHP',
    metric: 'CLEAN ARCHITECTURE',
    color: '#6EE7B7',
    posClass: 'top-14 right-0 sm:right-2',
    factor: 14
  }
];


  const bearing = Math.round(((Math.atan2(mouse.y, mouse.x) * 180) / Math.PI + 360) % 360);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[500px] aspect-square mx-auto select-none flex items-center justify-center group"
    >
      {/* Ambient Radial Glow */}
      <div
        className="absolute inset-10 rounded-full blur-3xl opacity-25 pointer-events-none transition-transform duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(184,243,77,0.45) 0%, rgba(229,140,74,0.2) 55%, transparent 75%)',
          transform: `translate3d(${mouse.x * 24}px, ${mouse.y * 24}px, 0)`
        }}
      />

      {/* Parallax 3D-Tilted Orbital SVG */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(900px) rotateY(${mouse.x * 14}deg) rotateX(${-mouse.y * 14}deg)`
        }}
      >
        <svg viewBox="0 0 440 440" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="orbitLime" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8F34D" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#E58C4A" stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1B2823" />
              <stop offset="100%" stopColor="#0E1412" />
            </radialGradient>
          </defs>

          {/* Outer Compass Degree Ring */}
          <g
            style={{
              transform: `translate(${mouse.x * -8}px, ${mouse.y * -8}px)`,
              transition: 'transform 180ms ease-out'
            }}
          >
            <circle
              cx="220"
              cy="220"
              r="195"
              fill="none"
              stroke="#202C28"
              strokeWidth="1"
            />
            {Array.from({ length: 36 }).map((_, idx) => {
              const deg = idx * 10;
              const isMajor = deg % 90 === 0;
              return (
                <line
                  key={deg}
                  x1="220"
                  y1={isMajor ? '18' : '23'}
                  x2="220"
                  y2="28"
                  stroke={isMajor ? '#B8F34D' : '#354841'}
                  strokeWidth={isMajor ? '2' : '1'}
                  transform={`rotate(${deg} 220 220)`}
                />
              );
            })}
          </g>

          {/* Middle Rotating Telemetry Ring */}
          <g className="origin-center animate-[spin_38s_linear_infinite]">
            <circle
              cx="220"
              cy="220"
              r="158"
              fill="none"
              stroke="url(#orbitLime)"
              strokeWidth="1.5"
              strokeDasharray="10 8 2 8"
            />
            {/* Orbiting Pixel Satellite 1 */}
            <rect
              x="215"
              y="57"
              width="10"
              height="10"
              rx="2"
              fill="#B8F34D"
            />
            {/* Orbiting Trail Amber Satellite 2 */}
            <circle cx="378" cy="220" r="5" fill="#E58C4A" />
          </g>

          {/* Tilted Elliptical Orbit Path */}
          <g
            style={{
              transform: `translate(${mouse.x * 12}px, ${mouse.y * 12}px) rotate(-24deg)`,
              transformOrigin: '220px 220px',
              transition: 'transform 160ms ease-out'
            }}
          >
            <ellipse
              cx="220"
              cy="220"
              rx="176"
              ry="92"
              fill="none"
              stroke="#2E4039"
              strokeWidth="1.25"
            />
            <ellipse
              cx="220"
              cy="220"
              rx="176"
              ry="92"
              fill="none"
              stroke="#B8F34D"
              strokeWidth="1.75"
              strokeDasharray="70 420"
              className="animate-[pulse_4s_ease-in-out_infinite]"
            />
          </g>

          {/* Counter-Tilted Elliptical Orbit Path (Bicycle Cadence Wave) */}
          <g
            style={{
              transform: `translate(${mouse.x * -12}px, ${mouse.y * 10}px) rotate(32deg)`,
              transformOrigin: '220px 220px',
              transition: 'transform 160ms ease-out'
            }}
          >
            <ellipse
              cx="220"
              cy="220"
              rx="145"
              ry="76"
              fill="none"
              stroke="#E58C4A"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </g>

          {/* Inner Spoke Wheel & Elevation Wave Hub */}
          <g
            style={{
              transform: `translate(${mouse.x * 16}px, ${mouse.y * 16}px)`,
              transition: 'transform 140ms ease-out'
            }}
          >
            <circle
              cx="220"
              cy="220"
              r="96"
              fill="url(#coreGlow)"
              stroke="#2C3E37"
              strokeWidth="1.5"
            />
            {/* Delicate Bicycle Spokes */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="220"
                y1="126"
                x2="220"
                y2="168"
                stroke="#293A33"
                strokeWidth="1"
                transform={`rotate(${angle} 220 220)`}
              />
            ))}

            {/* Elevation Contour Line Across Core */}
            <path
              d="M 145 232 Q 170 205, 190 218 T 228 192 T 265 215 T 295 228"
              fill="none"
              stroke="#B8F34D"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 145 242 Q 175 225, 198 232 T 236 212 T 295 238"
              fill="none"
              stroke="#E58C4A"
              strokeWidth="1.25"
              strokeOpacity="0.7"
              strokeLinecap="round"
            />

            {/* Pixel Matrix Mark */}
            <g transform="translate(204, 162)">
              <rect x="0" y="0" width="8" height="8" rx="1.5" fill="#B8F34D" />
              <rect x="12" y="0" width="8" height="8" rx="1.5" fill="#F3F1EC" />
              <rect x="24" y="0" width="8" height="8" rx="1.5" fill="#E58C4A" />
            </g>

            {/* Live Coordinate Readout inside Orbital Core */}
            <text
              x="220"
              y="262"
              textAnchor="middle"
              fill="#9AA69F"
              fontSize="10"
              fontFamily="monospace"
              letterSpacing="1.8"
            >
              AZIMUTH {String(bearing).padStart(3, '0')}°
            </text>
          </g>
        </svg>

        {/* Interactive Floating Telemetry Pills */}
        {satellites.map((sat) => (
          <button
            key={sat.id}
            type="button"
            onMouseEnter={() => setActiveNode(sat.id)}
            onClick={() => setActiveNode(sat.id)}
            style={{
              transform: `translate3d(${mouse.x * sat.factor}px, ${mouse.y * sat.factor}px, 25px)`
            }}
            className={`absolute ${sat.posClass} px-3.5 py-2 rounded-xl border backdrop-blur-md text-left transition-all duration-200 cursor-pointer shadow-lg ${
              activeNode === sat.id
                ? 'bg-[#151F1C]/95 border-[#B8F34D]/60 scale-105'
                : 'bg-[#101715]/85 border-[#25332E] hover:border-[#3D534B]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: sat.color }}
              />
              <span className="text-[10px] font-mono tracking-wider text-[#9AA69F]">
                {sat.label}
              </span>
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#F3F1EC] font-mono">
              {sat.metric}
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Cursor Hint */}
      {/* <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#121A17] border border-[#22302B] text-[11px] font-mono text-[#8B9992] flex items-center gap-2 whitespace-nowrap">
        <Compass className="w-3.5 h-3.5 text-[#B8F34D]" />
        <span>Move cursor to tilt orbital telemetry</span>
      </div> */}
    </div>
  );
}

function ServicesTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative w-full overflow-hidden border-y border-[#1F2B27] bg-[#0E1412] py-4 select-none">
      <style>{`
        @keyframes pixpedalMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .pixpedal-marquee-track {
          display: flex;
          width: max-content;
          animation: pixpedalMarquee 32s linear infinite;
        }
        .pixpedal-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="pixpedal-marquee-track items-center">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="px-6 text-sm md:text-base font-medium tracking-wide text-[#E4E2DC] whitespace-nowrap">
              {item}
            </span>
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                idx % 2 === 0 ? 'bg-[#B8F34D]' : 'bg-[#E58C4A]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function BeyondTheScreenSection({ onNavigate }) {
  const [selectedRideIdx, setSelectedRideIdx] = useState(0);
  const [hoverPoint, setHoverPoint] = useState(null);
  const activeRide = RIDE_LOGS[selectedRideIdx];

  // Build SVG path from elevation points
  const svgPath = useMemo(() => {
    const pts = activeRide.points;
    const width = 520;
    const height = 140;
    const step = width / (pts.length - 1);

    const coords = pts.map((val, i) => ({
      x: i * step,
      y: height - (val / 100) * (height - 24) - 12,
      val
    }));

    const line = coords
      .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L ${width} ${height} L 0 ${height} Z`;

    return { line, area, coords };
  }, [activeRide]);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl border border-[#22302B] bg-gradient-to-br from-[#111916] via-[#0E1412] to-[#151B16] p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        {/* Subtle Topographic Accent */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#202D28]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#192420] border border-[#2B3D36] text-xs font-mono text-[#E58C4A] mb-4">
              <Bike className="w-3.5 h-3.5" />
              <span>BEYOND THE SCREEN // CYCLING &amp; NATURE IDENTITY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F3F1EC] max-w-2xl leading-[1.12]">
              Better software begins miles away from a keyboard.
            </h2>
          </div>
          <p className="text-[#A5B0AA] max-w-md text-sm sm:text-base leading-relaxed">
            Pixels &amp; Pedals isn&apos;t a metaphor chosen in a boardroom. Morning gravel kilometers, quiet forest trails, and patient endurance shape how we architect systems and design calm interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-start">
          {/* Left: Ride Selector & Philosophy Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#8D9B94]">
              Recent Studio Field Logs (Select Route)
            </p>
            <div className="space-y-2.5">
              {RIDE_LOGS.map((ride, idx) => {
                const isSelected = idx === selectedRideIdx;
                return (
                  <button
                    key={ride.id}
                    type="button"
                    onClick={() => {
                      setSelectedRideIdx(idx);
                      setHoverPoint(null);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#17221E] border-[#B8F34D]/60 shadow-md'
                        : 'bg-[#0F1614]/70 border-[#1F2C27] hover:border-[#32463E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#F3F1EC]">
                        {ride.name}
                      </span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#B8F34D] text-[#0B0F0E] font-semibold'
                            : 'bg-[#1A2521] text-[#9AA69F]'
                        }`}
                      >
                        {ride.distance}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-3 text-xs font-mono text-[#8B9992]">
                      <span>↑ {ride.elevation}</span>
                      <span>•</span>
                      <span>{ride.duration}</span>
                      <span>•</span>
                      <span>{ride.cadence}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-[#121A17] border border-[#22312B] flex items-start gap-3">
              <Trees className="w-5 h-5 text-[#6EE7B7] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#B5C0BA] leading-relaxed">
                <strong className="text-[#F3F1EC]">Creative Clarity Note:</strong>{' '}
                {activeRide.insight}
              </div>
            </div>
          </div>

          {/* Right: Interactive Elevation Profile Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B100E] border border-[#22302B] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8D9B94]">
                  Interactive Elevation Telemetry
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-[#F3F1EC] mt-0.5">
                  {activeRide.surface}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#B8F34D] bg-[#15201B] px-3 py-1.5 rounded-lg border border-[#273B32]">
                <Activity className="w-3.5 h-3.5" />
                <span>
                  {hoverPoint !== null
                    ? `KM ${((hoverPoint / (activeRide.points.length - 1)) * parseFloat(activeRide.distance)).toFixed(1)} • Grade ${(activeRide.points[hoverPoint] * 0.11).toFixed(1)}%`
                    : 'Hover profile nodes to inspect climb'}
                </span>
              </div>
            </div>

            {/* SVG Elevation Chart */}
            <div className="relative w-full overflow-hidden">
              <svg viewBox="0 0 520 150" className="w-full h-36 sm:h-44 overflow-visible">
                <defs>
                  <linearGradient id="elevFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#B8F34D" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#B8F34D" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Guide Gridlines */}
                {[30, 70, 110].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="520"
                    y2={y}
                    stroke="#1B2622"
                    strokeDasharray="3 5"
                  />
                ))}

                <path d={svgPath.area} fill="url(#elevFill)" />
                <path
                  d={svgPath.line}
                  fill="none"
                  stroke="#B8F34D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Interactive Telemetry Points */}
                {svgPath.coords.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoverPoint === idx ? 6 : 3.5}
                      fill={hoverPoint === idx ? '#E58C4A' : '#0B100E'}
                      stroke={hoverPoint === idx ? '#F3F1EC' : '#B8F34D'}
                      strokeWidth="2"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoverPoint(idx)}
                      onClick={() => setHoverPoint(idx)}
                    />
                  </g>
                ))}
              </svg>
            </div>

            {/* Telemetry Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 mt-4 border-t border-[#1C2824]">
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">DISTANCE</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#F3F1EC] mt-0.5">
                  {activeRide.distance}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">ELEV GAIN</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#B8F34D] mt-0.5">
                  {activeRide.elevation}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">MOVING TIME</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#F3F1EC] mt-0.5">
                  {activeRide.duration}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">AVG CADENCE</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#E58C4A] mt-0.5">
                  {activeRide.cadence}
                </p>
              </div>
            </div>

            {onNavigate && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#8D9B94]">
                  Curious how endurance mindset shapes our code?
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#B8F34D] hover:text-[#d1ff7a] cursor-pointer"
                >
                  Read Cycling &amp; Code Essays <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose, onInquire }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#101715] border border-[#293A34] text-[#F3F1EC] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#202E29]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                style={{ backgroundColor: project.accent }}
              >
                {project.category}
              </span>
              <span className="text-xs font-mono text-[#9AA69F]">
                {project.secondaryTag} • {project.year}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-[#9AA69F] mt-1">Partner: {project.client}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[#18221F] border border-[#293933] text-[#A9B5AE] hover:text-white cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Metrics Banner */}
        {Array.isArray(project.metrics) && project.metrics.length > 0 && (
        <div className="grid grid-cols-3 gap-3 my-6">
          {project.metrics.map((m, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[#0B100E] border border-[#1E2B26]"
            >
              <p
                className="text-lg sm:text-2xl font-mono font-bold"
                style={{ color: project.accent }}
              >
                {m.value}
              </p>
              <p className="text-xs text-[#9AA69F] mt-1">{m.label}</p>
            </div>
          ))}
        </div>
        )}

        <div className="space-y-6 text-sm sm:text-base text-[#C6CFC9] leading-relaxed">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#8E9C95] mb-2">
              Overview
            </h4>
            <p>{project.summary}</p>
          </div>
          {project.challenge && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#E58C4A] mb-2">The Challenge</h4>
              <p>{project.challenge}</p>
            </div>
          )}
          {project.architecture && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#B8F34D] mb-2">Studio Architecture &amp; Craft</h4>
              <p>{project.architecture}</p>
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-[#202E29] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono text-[#8A9891]">
            Domain Preview: {project.url}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#2A3A34] text-sm text-[#C8D0CA] hover:bg-[#192420] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#B8F34D] text-[#0B0F0E] text-sm font-semibold hover:bg-[#c8f772] inline-flex items-center gap-2 cursor-pointer"
            >
              Build Something Similar <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArticleReaderModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#101715] border border-[#293A34] text-[#F3F1EC] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <span
            className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
            style={{ backgroundColor: post.accent }}
          >
            {post.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[#18221F] border border-[#293933] text-[#A9B5AE] hover:text-white cursor-pointer"
            aria-label="Close article"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs font-mono text-[#8E9C95] flex flex-wrap items-center gap-3 mb-3">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span>•</span>
          <span>{post.location}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-[#F3F1EC]">
          {post.title}
        </h2>

        <div className="mt-6 space-y-5 text-[#C9D2CC] text-base leading-relaxed border-t border-[#202E29] pt-6">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#202E29] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-[#16201D] border border-[#263630] text-xs font-mono text-[#9AA69F]"
              >
                #{tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1B2723] text-sm text-[#F3F1EC] hover:bg-[#253530] cursor-pointer"
          >
            ← Back to Journal
          </button>
        </div>
      </article>
    </div>
  );
}

function ValidatedContactForm({ compact = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Web Design',
    budget: '$5k – $12k',
    timeline: '1–2 Months',
    details: ''
  });

  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = [
    'Web Design',
    'WordPress',
    'Laravel',
    'Full Studio Partner'
  ];

  const budgetOptions = ['$3k – $5k', '$5k – $12k', '$12k – $25k', '$25k+'];

  const validate = (values) => {
    const errs = {};
    if (!values.name || values.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!values.email || !emailRegex.test(values.email.trim())) {
      errs.email = 'Please provide a valid email address (e.g., alex@studio.com).';
    }
    if (!values.service) {
      errs.service = 'Please choose a primary discipline.';
    }
    if (!values.details || values.details.trim().length < 20) {
      const remaining = Math.max(0, 20 - (values.details ? values.details.trim().length : 0));
      errs.details = `Tell us a bit more about your project (${remaining} more character${remaining === 1 ? '' : 's'} minimum).`;
    }
    return errs;
  };

  const errors = validate(formData);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      service: true,
      details: true
    });

    if (!isValid) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 850);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-[#101815] border border-[#B8F34D]/50 p-8 sm:p-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#B8F34D]/15 border border-[#B8F34D]/40 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7 text-[#B8F34D]" />
        </div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#B8F34D]">
          DISPATCH RECEIVED // PIXPEDAL.COM
        </span>
        <h3 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mt-2">
          Thank you, {formData.name.trim()}!
        </h3>
        <p className="text-[#A8B3AD] max-w-md mx-auto mt-3 text-sm sm:text-base leading-relaxed">
          Your inquiry regarding <strong className="text-[#F3F1EC]">{formData.service}</strong> ({formData.budget}) is in our studio logbook. We review every note personally—usually right after our morning ride—and reply within 1 business day.
        </p>
        <div className="mt-7 pt-6 border-t border-[#1F2C27] flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setTouched({});
              setFormData({
                name: '',
                email: '',
                company: '',
                service: 'Web Design',
                budget: '$5k – $12k',
                timeline: '1–2 Months',
                details: ''
              });
            }}
            className="px-5 py-2.5 rounded-xl bg-[#1A2621] border border-[#2C3E37] text-sm text-[#F3F1EC] hover:border-[#B8F34D] cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#101715] border border-[#22302B] p-6 sm:p-9 space-y-6"
    >
      {/* Service Discipline Pills */}
      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-3">
          01. What are we exploring together? *
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {serviceOptions.map((srv) => {
            const active = formData.service === srv;
            return (
              <button
                key={srv}
                type="button"
                onClick={() => handleChange('service', srv)}
                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold shadow-sm'
                    : 'bg-[#0C1210] text-[#C5CEC8] border-[#22312B] hover:border-[#3A5248]'
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      {/* Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2"
          >
            02. Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            placeholder="Ariana Rahman"
            className={`w-full px-4 py-3 rounded-xl bg-[#0B100E] border text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none transition-colors ${
              touched.name && errors.name
                ? 'border-[#F87171] focus:border-[#F87171]'
                : touched.name && !errors.name
                ? 'border-[#B8F34D]/60'
                : 'border-[#23322C] focus:border-[#B8F34D]'
            }`}
          />
          {touched.name && errors.name && (
            <p className="mt-1.5 text-xs text-[#F87171] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2"
          >
            03. Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="ariana@company.com"
            className={`w-full px-4 py-3 rounded-xl bg-[#0B100E] border text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none transition-colors ${
              touched.email && errors.email
                ? 'border-[#F87171] focus:border-[#F87171]'
                : touched.email && !errors.email
                ? 'border-[#B8F34D]/60'
                : 'border-[#23322C] focus:border-[#B8F34D]'
            }`}
          />
          {touched.email && errors.email && (
            <p className="mt-1.5 text-xs text-[#F87171] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Optional Organization & Budget Selector */}
      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2"
            >
              04. Organization / Brand (Optional)
            </label>
            <input
              id="contact-company"
              type="text"
              value={formData.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="VeloTrail / Independent"
              className="w-full px-4 py-3 rounded-xl bg-[#0B100E] border border-[#23322C] focus:border-[#B8F34D] text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2">
              05. Estimated Investment
            </label>
            <div className="grid grid-cols-2 gap-2">
              {budgetOptions.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => handleChange('budget', b)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono border transition-colors cursor-pointer ${
                    formData.budget === b
                      ? 'bg-[#1D2B25] border-[#E58C4A] text-[#F3F1EC]'
                      : 'bg-[#0B100E] border-[#23322C] text-[#9AA69F] hover:border-[#354B42]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Project Details */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="contact-details"
            className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F]"
          >
            {compact ? '04.' : '06.'} Project Story, Goals &amp; Timeline *
          </label>
          <span
            className={`text-[11px] font-mono ${
              formData.details.trim().length >= 20 ? 'text-[#B8F34D]' : 'text-[#7C8A83]'
            }`}
          >
            {formData.details.trim().length} / 20+ chars
          </span>
        </div>
        <textarea
          id="contact-details"
          rows={4}
          value={formData.details}
          onChange={(e) => handleChange('details', e.target.value)}
          onBlur={() => handleBlur('details')}
          placeholder="Share what you're building, any current bottlenecks with WordPress, Laravel, or your UI, and when you'd love to launch..."
          className={`w-full px-4 py-3 rounded-xl bg-[#0B100E] border text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none transition-colors resize-y ${
            touched.details && errors.details
              ? 'border-[#F87171] focus:border-[#F87171]'
              : touched.details && !errors.details
              ? 'border-[#B8F34D]/60'
              : 'border-[#23322C] focus:border-[#B8F34D]'
          }`}
        />
        {touched.details && errors.details && (
          <p className="mt-1.5 text-xs text-[#F87171] flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.details}</span>
          </p>
        )}
      </div>

      {/* Submit Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#8A9891] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B8F34D]" />
          Direct studio reply from <span className="font-mono text-[#D0D7D2]">hello@pixpedal.com</span>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-7 py-3.5 rounded-xl bg-[#B8F34D] hover:bg-[#c8f96b] disabled:opacity-60 text-[#0B0F0E] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#B8F34D]/10"
        >
          {isSubmitting ? (
            <>
              <span className="w-4 h-4 border-2 border-[#0B0F0E] border-t-transparent rounded-full animate-spin" />
              <span>Dispatching Note...</span>
            </>
          ) : (
            <>
              <span>Send Studio Inquiry</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export { StudioPreloader, InteractiveOrbitalGraphic, ServicesTicker, BeyondTheScreenSection, ProjectModal, ArticleReaderModal, ValidatedContactForm };
