'use client';

import { useEffect, useState } from 'react';
import Lights from '@/components/xmas/Lights';
import SantaHat from '@/components/xmas/SantaHat';
import { meetup } from '@/lib/content';

// Rögzített +01:00 eltolás: bárhonnan nézik, a budapesti 18:00-ig számol
const START = new Date(meetup.departs).getTime();
const TARGET = new Date(meetup.arrives).getTime();
const pad = (n: number) => String(n).padStart(2, '0');

function Tile({ value }: { value: string }) {
  return (
    <span className="relative grid h-[1.35em] w-[0.86em] place-items-center overflow-hidden rounded-[0.12em] border border-line bg-ink-3 text-signal">
      <span key={value} className="flap-char">
        {value}
      </span>
      <span className="absolute inset-x-0 top-1/2 h-[2px] bg-ink" />
    </span>
  );
}

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-[0.06em] text-[clamp(1.9rem,min(9.2vw,14svh),8rem)] font-black leading-none [font-stretch:100%]">
        {value.split('').map((c, i) => (
          <Tile key={i} value={c} />
        ))}
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60 sm:text-sm">{label}</span>
    </div>
  );
}

function Pine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 90" className={className} aria-hidden>
      <rect x="26" y="74" width="8" height="16" fill="#4a3222" />
      <path d="M30 4 46 32H14ZM30 20 52 54H8ZM30 38 58 78H2Z" fill="#1d5a3c" />
      <path d="M30 4 38 18 31 15 24 19ZM30 38 41 54 31 49 20 54Z" fill="#f2eee4" opacity=".85" />
    </svg>
  );
}

function Pub() {
  return (
    <svg viewBox="0 0 200 150" className="block w-full" aria-hidden>
      <rect x="18" y="52" width="164" height="98" fill="#4a2a1c" />
      <path d="M4 56 34 14H166L196 56Z" fill="#2b1a13" />
      <path d="M4 56 34 14H166L196 56C186 62 180 50 168 56S146 62 134 55 110 62 98 56 72 62 60 55 38 62 26 56 12 62 4 56Z" fill="#f2eee4" />
      <rect x="44" y="66" width="112" height="24" rx="3" fill="#0b0b0a" />
      <text x="100" y="84" textAnchor="middle" fontFamily="monospace" fontSize="17" fontWeight="700" fill="#ffd000" letterSpacing="4">
        GURI
      </text>
      <rect x="32" y="100" width="42" height="30" rx="2" fill="#ffd97a" />
      <path d="M53 100V130M32 115H74" stroke="#2b1a13" strokeWidth="3" />
      <rect x="126" y="100" width="42" height="30" rx="2" fill="#ffd97a" />
      <path d="M147 100V130M126 115H168" stroke="#2b1a13" strokeWidth="3" />
      <rect x="86" y="100" width="28" height="50" rx="2" fill="#a3182a" />
      <circle cx="100" cy="116" r="7" fill="none" stroke="#3f9a63" strokeWidth="4" />
    </svg>
  );
}

function Bus() {
  return (
    <div className="relative">
      <SantaHat className="absolute -top-[36%] right-[1%] w-[30%] rotate-[10deg]" />
      <svg viewBox="0 0 180 84" className="block w-full" aria-hidden>
        <rect x="2" y="4" width="174" height="66" rx="12" fill="#ffd000" />
        <rect x="12" y="14" width="126" height="26" rx="4" fill="#17222c" />
        <path d="M43 14V40M75 14V40M107 14V40" stroke="#ffd000" strokeWidth="4" />
        <rect x="146" y="14" width="24" height="44" rx="4" fill="#17222c" />
        <rect x="2" y="48" width="138" height="6" fill="#c8202f" />
        <circle cx="174" cy="62" r="4" fill="#fffbe8" />
        <circle cx="40" cy="70" r="13" fill="#0b0b0a" stroke="#8b877d" strokeWidth="4" />
        <circle cx="132" cy="70" r="13" fill="#0b0b0a" stroke="#8b877d" strokeWidth="4" />
      </svg>
    </div>
  );
}

// Karácsonyi különjárat: visszaszámláló a találkozóig. A busz annyira
// jár közel a sörözőhöz, amennyi idő már eltelt az indulás óta.
export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const arrived = now !== null && now >= TARGET;
  const left = now === null ? null : Math.max(0, Math.ceil((TARGET - now) / 1000));
  const units = [
    { label: 'nap', value: left === null ? '--' : pad(Math.floor(left / 86400)) },
    { label: 'óra', value: left === null ? '--' : pad(Math.floor(left / 3600) % 24) },
    { label: 'perc', value: left === null ? '--' : pad(Math.floor(left / 60) % 60) },
    { label: 'mp', value: left === null ? '--' : pad(left % 60) },
  ];
  const progress = now === null ? 0 : Math.min(1, Math.max(0, (now - START) / (TARGET - START)));

  return (
    <section id="guri" className="relative overflow-hidden bg-[linear-gradient(to_bottom,var(--color-ink),#0d2a1d_70%)] pt-24 sm:pt-28">
      <Lights className="absolute inset-x-0 top-10" />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/70 sm:text-sm">Karácsonyi különjárat</p>
        <h2 className="mt-5 text-[clamp(2.3rem,min(8.6vw,14svh),8rem)] font-black uppercase leading-[0.9] tracking-tight [font-stretch:120%]">
          {meetup.place}
        </h2>
        <p className="mt-4 text-lg font-medium text-paper/80 sm:text-2xl">
          <time dateTime={meetup.arrives}>{meetup.when}</time>
        </p>

        {arrived ? (
          <p className="mt-12 text-[clamp(1.8rem,6vw,5rem)] font-black uppercase leading-none text-signal [font-stretch:115%]">
            Megérkeztünk. Igyunk!
          </p>
        ) : (
          <div role="timer" aria-label={`Visszaszámlálás: ${meetup.place}, ${meetup.when}`} className="mt-10 flex justify-center gap-[clamp(0.6rem,2.4vw,2.5rem)] sm:mt-10">
            {units.map((u) => (
              <Unit key={u.label} {...u} />
            ))}
          </div>
        )}
      </div>

      {/* havas út: a busz a találkozó felé tart */}
      <div aria-hidden className="relative mt-10 h-[170px] [--bus:92px] [--pub:120px] sm:mt-4 sm:h-[230px] sm:[--bus:170px] sm:[--pub:220px]">
        <Pine className="absolute bottom-[42px] left-[6%] w-10 sm:w-20" />
        <Pine className="absolute bottom-[46px] left-[24%] w-7 sm:w-14" />
        <Pine className="absolute bottom-[42px] left-[45%] w-9 sm:w-16" />
        <Pine className="absolute bottom-[46px] left-[58%] w-6 sm:w-12" />
        <div className="absolute bottom-[38px] right-[4%] w-[var(--pub)]">
          <Pub />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[44px] bg-paper" />
        <div
          className="absolute bottom-[26px] w-[var(--bus)] transition-[left] duration-1000 ease-linear"
          style={{ left: `calc(2% + (94% - var(--pub) - var(--bus) - 8px) * ${progress.toFixed(5)})` }}
        >
          <Bus />
        </div>
      </div>
    </section>
  );
}
