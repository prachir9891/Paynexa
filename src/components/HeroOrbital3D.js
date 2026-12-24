import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, IndianRupee, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import { PayNexaMark } from './BrandLogo';

const TRIAD_MODES = [
  {
    id: 'lock',
    step: '01',
    label: 'Lock',
    title: 'Zero-Touch Checkout Lock',
    detail: 'IMEI binds in 45 seconds at retail counter with FRP & tamper guard.',
    stat: '< 45s Setup',
    icon: Lock,
    accent: 'purple',
  },
  {
    id: 'pay',
    step: '02',
    label: 'Pay',
    title: 'Smart UPI EMI Alerts',
    detail: 'Bilingual T-3 & T-1 reminders with one-tap Google Pay, PhonePe & Paytm links.',
    stat: '3.2s Auto-Unlock',
    icon: IndianRupee,
    accent: 'coral',
  },
  {
    id: 'protect',
    step: '03',
    label: 'Protect',
    title: 'Portfolio & Buyer Safeguard',
    detail: 'Emergency 112 stays open; zero data wipe and automatic release on final EMI.',
    stat: '99.4% Recovery',
    icon: ShieldCheck,
    accent: 'purple',
  },
];

export default function HeroOrbital3D() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TRIAD_MODES[activeIdx];
  const Icon = current.icon;
  const isCoral = current.accent === 'coral';

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      {/* Floating 3D Container */}
      <Tilt3DCard
        intensity={10}
        glowColor={isCoral ? 'rgba(241, 90, 41, 0.16)' : 'rgba(77, 6, 166, 0.15)'}
        className="w-full max-w-[430px] rounded-[36px]"
      >
        <div className="relative overflow-hidden rounded-[36px] bg-white/90 backdrop-blur-xl p-6 sm:p-8 border border-[#4D06A6]/12 shadow-3d-card preserve-3d">
          {/* Top Subtle Status Row */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8FF] px-3 py-1 text-[11px] font-bold text-[#4D06A6] border border-[#4D06A6]/12">
              <Sparkles className="w-3.5 h-3.5 text-[#F15A29]" />
              PayNexa Core Engine
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                isCoral ? 'bg-[#FFF1EC] text-[#F15A29]' : 'bg-[#F3ECFF] text-[#4D06A6]'
              }`}
            >
              {current.stat}
            </span>
          </div>

          {/* 3D Orbital Core Centerpiece */}
          <div className="relative mx-auto my-2 flex h-56 w-56 items-center justify-center preserve-3d">
            {/* Ambient Soft Aura */}
            <div
              aria-hidden="true"
              className={`absolute inset-4 rounded-full blur-2xl transition-colors duration-500 ${
                isCoral ? 'bg-[#F15A29]/20' : 'bg-[#4D06A6]/18'
              }`}
            />

            {/* Outer Slow-Rotating 3D Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-[#4D06A6]/25"
              style={{ transform: 'translateZ(15px)' }}
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#4D06A6] shadow-md" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F15A29] shadow-md" />
            </motion.div>

            {/* Inner Counter-Rotating Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-6 rounded-full border border-[#F15A29]/30"
              style={{ transform: 'translateZ(28px)' }}
            >
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#F15A29]" />
            </motion.div>

            {/* Center Levitating PayNexa 3D Medallion */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transform: 'translateZ(50px)' }}
              className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-3xl bg-white shadow-[0_22px_50px_-12px_rgba(77,6,166,0.28)] border border-[#4D06A6]/12"
            >
              <PayNexaMark className="w-14 h-14" />
              <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#4D06A6]">
                <Icon className={`w-3 h-3 ${isCoral ? 'text-[#F15A29]' : 'text-[#4D06A6]'}`} />
                {current.label}
              </span>
            </motion.div>
          </div>

          {/* Simple Dynamic Step Caption */}
          <div className="mt-4 min-h-[76px] text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-lg font-extrabold text-[#140E29]">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A4366] leading-relaxed">
                  {current.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3-Step Interactive Selector Pills */}
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF8FF] p-1.5 border border-[#4D06A6]/10">
            {TRIAD_MODES.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-xl py-2.5 px-2 text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
                    selected
                      ? item.accent === 'coral'
                        ? 'bg-[#F15A29] text-white shadow-md'
                        : 'bg-[#4D06A6] text-white shadow-md'
                      : 'text-[#4A4366] hover:text-[#4D06A6] hover:bg-white'
                  }`}
                >
                  <span className="opacity-75">{item.step}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Clean Bottom Verification Strip */}
          <div className="mt-4 flex items-center justify-center gap-4 text-[11px] font-semibold text-[#787094]">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4D06A6]" />
              Android Enterprise
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F15A29]" />
              UPI Webhook Sync
            </span>
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
}
