import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  QrCode,
  ShieldCheck,
  Store,
} from 'lucide-react';
import ThreeBackground from '../../components/ThreeBackground';
import Tilt3DCard from '../../components/Tilt3DCard';
import { CORE_SERVICES, STAKEHOLDERS } from '../../data/platformData';

const SERVICE_ICONS = {
  'bulk-keys': KeyRound,
  'fast-activation': QrCode,
  'smart-alerts': BellRing,
  'auto-lock': Lock,
  telemetry: Activity,
  'centralized-ops': Layers,
};

export default function ServicesPage() {
  const [activeServiceId, setActiveServiceId] = useState(CORE_SERVICES[0].id);
  const activeService =
    CORE_SERVICES.find((s) => s.id === activeServiceId) || CORE_SERVICES[0];

  return (
    <div className="overflow-hidden">
      {/* Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-[#F4F0FC] py-16 lg:py-24 border-b border-[#4D06A6]/10">
        <ThreeBackground variant="subpage" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1EC] px-4 py-1.5 text-xs font-bold text-[#F15A29] mb-4">
              <ShieldCheck className="w-4 h-4" />
              Platform Capabilities
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#140E29] tracking-tight leading-tight">
              Purpose-Built Infrastructure for{' '}
              <span className="text-gradient-paynexa">Zero-Default Smartphone Financing</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4A4366] leading-relaxed">
              Every PayNexa module is engineered to eliminate manual recovery labor—connecting bulk key vaults, 45-second checkout activation, smart reminders, policy lock/unlock, and live telemetry in one unified workspace.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Service Inspector */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29]">
              Interactive Capability Explorer
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A4366]">
              Select any capability below to inspect how PayNexa operates across your network.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Selector List */}
            <div className="lg:col-span-5 space-y-2.5">
              {CORE_SERVICES.map((svc) => {
                const Icon = SERVICE_ICONS[svc.id] || ShieldCheck;
                const selected = svc.id === activeServiceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all flex items-center gap-4 ${
                      selected
                        ? 'bg-gradient-to-r from-[#4D06A6] to-[#6E27D9] text-white border-transparent shadow-3d-purple'
                        : 'bg-white text-[#140E29] border-[#4D06A6]/10 hover:border-[#4D06A6]/30'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${
                        selected
                          ? 'bg-white/20 text-white'
                          : svc.accent === 'coral'
                          ? 'bg-[#FFF1EC] text-[#F15A29]'
                          : 'bg-[#F3ECFF] text-[#4D06A6]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          selected ? 'text-white/80' : 'text-[#787094]'
                        }`}
                      >
                        {svc.category}
                      </p>
                      <p className="text-sm sm:text-base font-extrabold">{svc.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 3D Detail Panel */}
            <div className="lg:col-span-7">
              <Tilt3DCard intensity={6} className="rounded-[32px]">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[32px] bg-white p-8 sm:p-10 border border-[#4D06A6]/12 shadow-3d-card"
                >
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold mb-4 ${
                      activeService.accent === 'coral'
                        ? 'bg-[#FFF1EC] text-[#F15A29]'
                        : 'bg-[#F3ECFF] text-[#4D06A6]'
                    }`}
                  >
                    {activeService.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29]">
                    {activeService.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#F15A29]">{activeService.tagline}</p>
                  <p className="mt-4 text-base text-[#4A4366] leading-relaxed">
                    {activeService.description}
                  </p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeService.specs.map((sp) => (
                      <div
                        key={sp}
                        className="flex items-center gap-2.5 rounded-2xl bg-[#FAF8FF] p-4 border border-[#4D06A6]/10"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#4D06A6] shrink-0" />
                        <span className="text-sm font-bold text-[#140E29]">{sp}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#4D06A6]/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#787094]">
                      Included in Distributor, Retailer & Enterprise NBFC plans
                    </span>
                    <Link
                      to="/contact"
                      className="btn-paynexa-coral inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                    >
                      Request Module Demo
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 6-Card Grid Overview */}
      <section className="py-16 lg:py-24 bg-[#F4F0FC]/60 border-y border-[#4D06A6]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29]">
              Every Feature Engineered for Recovery Velocity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {CORE_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.id] || ShieldCheck;
              const isCoral = svc.accent === 'coral';
              return (
                <Tilt3DCard
                  key={svc.id}
                  intensity={9}
                  glowColor={isCoral ? 'rgba(241, 90, 41, 0.16)' : 'rgba(77, 6, 166, 0.15)'}
                  className="rounded-3xl"
                >
                  <div className="h-full rounded-3xl bg-white p-7 border border-[#4D06A6]/10 shadow-3d-card flex flex-col justify-between">
                    <div>
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-5 shadow-md ${
                          isCoral
                            ? 'bg-gradient-to-br from-[#F15A29] to-[#FF7D52]'
                            : 'bg-gradient-to-br from-[#4D06A6] to-[#6E27D9]'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#787094]">
                        {svc.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold text-[#140E29]">
                        {svc.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A4366] leading-relaxed">
                        {svc.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#4D06A6]/10 flex flex-wrap gap-2">
                      {svc.specs.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#FAF8FF] px-2.5 py-1 text-[11px] font-bold text-[#4D06A6] border border-[#4D06A6]/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role-Specific Deployment Solutions */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29]">
              Tailored Deployments by Partner Tier
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {STAKEHOLDERS.slice(0, 3).map((tier, idx) => {
              const Icon = idx === 0 ? Building2 : idx === 1 ? Store : Landmark;
              return (
                <div key={tier.id} id={tier.id} className="scroll-mt-24">
                  <Tilt3DCard intensity={8} className="h-full rounded-3xl">
                    <div
                      className={`h-full rounded-3xl p-8 border flex flex-col justify-between ${
                        idx === 1
                          ? 'bg-gradient-to-b from-[#4D06A6] to-[#36037A] text-white border-transparent shadow-3d-purple'
                          : 'bg-white text-[#140E29] border-[#4D06A6]/12 shadow-3d-card'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <span
                            className={`rounded-full px-3.5 py-1 text-xs font-extrabold ${
                              idx === 1
                                ? 'bg-[#F15A29] text-white'
                                : 'bg-[#F3ECFF] text-[#4D06A6]'
                            }`}
                          >
                            {tier.badge}
                          </span>
                          <Icon className={`w-6 h-6 ${idx === 1 ? 'text-[#FF9D7D]' : 'text-[#F15A29]'}`} />
                        </div>
                        <h3 className="font-display text-2xl font-extrabold leading-snug">
                          {tier.headline}
                        </h3>
                        <p
                          className={`mt-3 text-sm leading-relaxed ${
                            idx === 1 ? 'text-white/85' : 'text-[#4A4366]'
                          }`}
                        >
                          {tier.summary}
                        </p>

                        <ul className="mt-6 space-y-2.5">
                          {tier.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2.5 text-sm font-medium">
                              <CheckCircle2
                                className={`w-4 h-4 mt-0.5 shrink-0 ${
                                  idx === 1 ? 'text-[#FF9D7D]' : 'text-[#4D06A6]'
                                }`}
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to="/contact"
                        className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all ${
                          idx === 1
                            ? 'bg-white text-[#4D06A6] hover:bg-[#FAF8FF]'
                            : 'btn-paynexa-primary'
                        }`}
                      >
                        Start {tier.badge.replace('For ', '')} Onboarding
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
