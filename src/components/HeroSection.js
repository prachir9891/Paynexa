import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import ThreeBackground from './ThreeBackground';
import HeroOrbital3D from './HeroOrbital3D';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAF8FF] to-[#F4F0FC] pt-10 pb-20 lg:pt-16 lg:pb-28 border-b border-[#4D06A6]/10">
      {/* Real-time 3D WebGL Particle & Orbital Ring Canvas */}
      <ThreeBackground variant="hero" />

      {/* Subtle light grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-light opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT SIDE: Simple & Unique 3D Orbital Lock • Pay • Protect Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1"
          >
            <HeroOrbital3D />
          </motion.div>

          {/* RIGHT SIDE: Headline, Value Proposition & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-2 text-center lg:text-left"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#4D06A6] shadow-glass-light border border-[#4D06A6]/15 mb-6">
              <Sparkles className="w-4 h-4 text-[#F15A29]" />
              <span>India’s Smart EMI Device Governance Ecosystem</span>
              <span className="hidden sm:inline-block rounded-full bg-[#FFF1EC] text-[#F15A29] px-2.5 py-0.5 text-[11px]">
                Android 10–15 Ready
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-[#140E29] leading-[1.09]">
              <span className="text-[#4D06A6]">Lock</span> Risk Out.{' '}
              <span className="text-[#F15A29]">Pay</span> Effortlessly.{' '}
              <span className="block mt-1">
                <span className="text-gradient-paynexa">Protect</span> Every Smartphone EMI.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-[#4A4366] leading-relaxed">
              PayNexa unifies regional distributors, mobile retail counters, and NBFC lending partners on one intelligent platform—turning financed Android smartphones into predictable, high-recovery credit portfolios from the first swipe at checkout.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/contact"
                className="btn-paynexa-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-bold"
              >
                Activate Partner Account
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-sm sm:text-base font-bold text-[#140E29] border border-[#4D06A6]/15 shadow-sm hover:border-[#F15A29]/50 hover:text-[#4D06A6] transition-all"
              >
                Explore 6 Core Capabilities
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl mx-auto lg:mx-0">
              <div className="surface-3d-glass rounded-2xl p-3.5 flex items-center gap-3 text-left">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F3ECFF] text-[#4D06A6] flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#140E29]">Bulk Key Vault</p>
                  <p className="text-xs text-[#787094]">Instant dealer allocation</p>
                </div>
              </div>

              <div className="surface-3d-glass rounded-2xl p-3.5 flex items-center gap-3 text-left">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#FFF1EC] text-[#F15A29] flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#140E29]">45-Sec Binding</p>
                  <p className="text-xs text-[#787094]">Zero-Touch QR setup</p>
                </div>
              </div>

              <div className="surface-3d-glass rounded-2xl p-3.5 flex items-center gap-3 text-left">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F3ECFF] text-[#4D06A6] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#140E29]">UPI Auto-Unlock</p>
                  <p className="text-xs text-[#787094]">Under 5 seconds live</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-semibold text-[#4A4366]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F15A29]" />
                Zero Personal Data Wipe
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#4D06A6]" />
                Emergency 112 Always Open
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F15A29]" />
                Auto-Release on Final EMI
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
