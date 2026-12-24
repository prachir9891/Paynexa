import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Landmark,
  Lock,
  ShieldCheck,
  Smartphone,
  Store,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Tilt3DCard from '../components/Tilt3DCard';
import BlogCard from '../components/BlogCard';
import FaqSection from '../components/FaqSection';
import {
  ECOSYSTEM_METRICS,
  PILLARS,
  STAKEHOLDERS,
  WORKFLOW_STEPS,
} from '../data/platformData';
import { BLOG_POSTS } from '../data/blogData';

const ROLE_ICONS = {
  distributors: Building2,
  retailers: Store,
  lenders: Landmark,
  customers: Users,
};

export default function HomePage() {
  const [selectedRole, setSelectedRole] = useState('distributors');
  const [monthlyPhones, setMonthlyPhones] = useState(180);
  const [avgTicket, setAvgTicket] = useState(16500);

  const activeStakeholder =
    STAKEHOLDERS.find((s) => s.id === selectedRole) || STAKEHOLDERS[0];

  // Recovery Estimator Math (illustrative operational projection)
  const monthlyFinancedVolume = monthlyPhones * avgTicket;
  const legacyDefaultRisk = Math.round(monthlyFinancedVolume * 0.085);
  const protectedAnnualCapital = Math.round(legacyDefaultRisk * 0.78 * 12);
  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="overflow-hidden">
      {/* 1. 3D Hero Section */}
      <HeroSection />

      {/* 2. Ecosystem Proof Metrics */}
      <section className="relative z-20 mt-8 lg:-mt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ECOSYSTEM_METRICS.map((item, idx) => {
              const isCoral = item.accent === 'coral';
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <Tilt3DCard
                    intensity={10}
                    glowColor={isCoral ? 'rgba(241, 90, 41, 0.16)' : 'rgba(77, 6, 166, 0.14)'}
                    className="rounded-3xl h-full"
                  >
                    <div className="h-full rounded-3xl bg-white p-6 border border-[#4D06A6]/10 shadow-3d-card">
                      <p
                        className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${
                          isCoral ? 'text-[#F15A29]' : 'text-[#4D06A6]'
                        }`}
                      >
                        {item.value}
                      </p>
                      <h3 className="mt-2 text-sm font-extrabold text-[#140E29]">{item.label}</h3>
                      <p className="mt-1 text-xs text-[#787094] leading-relaxed">{item.detail}</p>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Lock • Pay • Protect Architecture */}
      <section className="py-16 lg:py-24 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1EC] px-4 py-1.5 text-xs font-bold text-[#F15A29] mb-4">
              <Lock className="w-3.5 h-3.5" />
              Core Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#140E29] tracking-tight leading-tight">
              Three Synchronized Layers:{' '}
              <span className="text-[#4D06A6]">Lock</span> •{' '}
              <span className="text-[#F15A29]">Pay</span> •{' '}
              <span className="text-[#4D06A6]">Protect</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A4366]">
              Designed specifically for India’s financed Android market—eliminating manual collection friction while treating every smartphone buyer fairly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PILLARS.map((pillar, idx) => {
              const isCoral = pillar.color === 'coral';
              return (
                <motion.div
                  key={pillar.tag}
                  initial={{ opacity: 0, y: 28, rotateX: 8 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Tilt3DCard
                    intensity={10}
                    glowColor={isCoral ? 'rgba(241, 90, 41, 0.16)' : 'rgba(77, 6, 166, 0.15)'}
                    className="h-full rounded-3xl"
                  >
                    <div className="h-full flex flex-col justify-between rounded-3xl bg-white p-7 sm:p-8 border border-[#4D06A6]/12 shadow-3d-card">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span
                            className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold tracking-widest ${
                              isCoral
                                ? 'bg-[#FFF1EC] text-[#F15A29]'
                                : 'bg-[#F3ECFF] text-[#4D06A6]'
                            }`}
                          >
                            {pillar.step} / {pillar.tag}
                          </span>
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-md ${
                              isCoral
                                ? 'bg-gradient-to-br from-[#F15A29] to-[#FF7D52]'
                                : 'bg-gradient-to-br from-[#4D06A6] to-[#6E27D9]'
                            }`}
                          >
                            {pillar.tag === 'LOCK' ? (
                              <Lock className="w-5 h-5" />
                            ) : pillar.tag === 'PAY' ? (
                              <Wallet className="w-5 h-5" />
                            ) : (
                              <ShieldCheck className="w-5 h-5" />
                            )}
                          </div>
                        </div>

                        <p className="text-xs font-bold uppercase tracking-wider text-[#787094]">
                          {pillar.subtitle}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-extrabold text-[#140E29]">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#4A4366] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>

                      <ul className="mt-6 pt-5 border-t border-[#4D06A6]/10 space-y-2.5">
                        {pillar.highlights.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#140E29]">
                            <CheckCircle2
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isCoral ? 'text-[#F15A29]' : 'text-[#4D06A6]'
                              }`}
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Built for Every Ecosystem Role */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-[#F4F0FC]/70 via-[#FAF8FF] to-white border-y border-[#4D06A6]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F3ECFF] px-4 py-1.5 text-xs font-bold text-[#4D06A6] mb-3">
                <Users className="w-3.5 h-3.5 text-[#F15A29]" />
                Unified Stakeholder Experience
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29] tracking-tight">
                One Connected Platform. Four Empowered Perspectives.
              </h2>
            </div>

            {/* Interactive Role Switcher */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 rounded-2xl bg-white p-1.5 border border-[#4D06A6]/12 shadow-sm w-full lg:w-auto">
              {STAKEHOLDERS.map((role) => {
                const Icon = ROLE_ICONS[role.id];
                const isSelected = role.id === selectedRole;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#4D06A6] to-[#6E27D9] text-white shadow-md'
                        : 'text-[#4A4366] hover:text-[#4D06A6] hover:bg-[#F3ECFF]/70'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{role.badge.replace('For ', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Role Showcase Card */}
          <Tilt3DCard intensity={5} className="rounded-[32px]">
            <motion.div
              key={activeStakeholder.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-[32px] bg-white p-7 sm:p-10 lg:p-12 border border-[#4D06A6]/12 shadow-3d-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block rounded-full bg-[#FFF1EC] px-3.5 py-1 text-xs font-extrabold text-[#F15A29]">
                  {activeStakeholder.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29] leading-snug">
                  {activeStakeholder.headline}
                </h3>
                <p className="text-base text-[#4A4366] leading-relaxed">
                  {activeStakeholder.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeStakeholder.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2.5 rounded-2xl bg-[#FAF8FF] p-3.5 border border-[#4D06A6]/8"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#4D06A6] mt-0.5 shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold text-[#140E29]">{cap}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="btn-paynexa-coral inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
                  >
                    Onboard as {activeStakeholder.badge.replace('For ', '')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                {activeStakeholder.metrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={`rounded-2xl p-5 border transition-transform hover:-translate-y-0.5 ${
                      idx === 1
                        ? 'bg-gradient-to-r from-[#4D06A6] to-[#6E27D9] text-white border-transparent shadow-3d-purple'
                        : 'bg-[#FAF8FF] text-[#140E29] border-[#4D06A6]/12'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        idx === 1 ? 'text-white/80' : 'text-[#787094]'
                      }`}
                    >
                      {m.label}
                    </p>
                    <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </Tilt3DCard>
        </div>
      </section>

      {/* 5. 3D Operational Flow & Live Recovery ROI Calculator */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 4-Stage Operational Timeline */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F3ECFF] px-4 py-1.5 text-xs font-bold text-[#4D06A6] mb-3">
                <Smartphone className="w-3.5 h-3.5 text-[#F15A29]" />
                Counter-to-Closure Lifecycle
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29] tracking-tight">
                How PayNexa Simplifies EMI Recovery End-to-End
              </h2>
              <p className="mt-3 text-base text-[#4A4366] max-w-xl">
                Every device follows an automated, audit-ready path from distributor key allocation to final loan NOC release.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WORKFLOW_STEPS.map((item, idx) => (
                  <Tilt3DCard
                    key={item.step}
                    intensity={9}
                    glowColor={idx % 2 === 0 ? 'rgba(77, 6, 166, 0.14)' : 'rgba(241, 90, 41, 0.15)'}
                    className="rounded-3xl"
                  >
                    <div className="h-full rounded-3xl bg-white p-6 border border-[#4D06A6]/12 shadow-3d-card">
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`font-display text-2xl font-extrabold ${
                            idx % 2 === 0 ? 'text-[#4D06A6]' : 'text-[#F15A29]'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="rounded-full bg-[#FAF8FF] px-3 py-1 text-[11px] font-bold text-[#4A4366] border border-[#4D06A6]/10">
                          {item.role}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#140E29]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A4366] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Tilt3DCard>
                ))}
              </div>
            </div>

            {/* Right: Interactive 3D Recovery Impact Calculator */}
            <div className="lg:col-span-5">
              <Tilt3DCard intensity={7} className="rounded-[32px]">
                <div className="rounded-[32px] bg-gradient-to-br from-white via-[#FAF8FF] to-[#FFF6F2] p-7 sm:p-8 border border-[#4D06A6]/15 shadow-3d-card">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#4D06A6] to-[#F15A29] text-white flex items-center justify-center shadow-md">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-[#140E29]">
                        Portfolio Protection Estimator
                      </h3>
                      <p className="text-xs text-[#787094]">
                        Slide your monthly EMI volume to project protected capital
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm font-bold mb-2">
                        <span className="text-[#4A4366]">Monthly Financed Smartphones</span>
                        <span className="text-[#4D06A6] font-extrabold">{monthlyPhones} units</span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={2000}
                        step={20}
                        value={monthlyPhones}
                        onChange={(e) => setMonthlyPhones(Number(e.target.value))}
                        className="w-full accent-[#4D06A6] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm font-bold mb-2">
                        <span className="text-[#4A4366]">Avg. Financed Ticket Value</span>
                        <span className="text-[#F15A29] font-extrabold">{formatINR(avgTicket)}</span>
                      </div>
                      <input
                        type="range"
                        min={7000}
                        max={45000}
                        step={500}
                        value={avgTicket}
                        onChange={(e) => setAvgTicket(Number(e.target.value))}
                        className="w-full accent-[#F15A29] cursor-pointer"
                      />
                    </div>

                    <div className="rounded-2xl bg-white p-5 border border-[#4D06A6]/12 space-y-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#787094]">
                        <span>Monthly Financed Book</span>
                        <span className="text-[#140E29] font-bold">{formatINR(monthlyFinancedVolume)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#787094]">
                        <span>Unprotected Delinquency Exposure</span>
                        <span className="text-rose-600 font-bold">{formatINR(legacyDefaultRisk)} / mo</span>
                      </div>
                      <div className="pt-3 border-t border-[#4D06A6]/10">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4D06A6]">
                          <TrendingUp className="w-4 h-4 text-[#F15A29]" />
                          Projected Annual Capital Protected
                        </div>
                        <p className="mt-1 font-display text-3xl font-extrabold text-gradient-paynexa">
                          {formatINR(protectedAnnualCapital)}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="btn-paynexa-primary w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold"
                    >
                      Get Custom Distributor Key Pricing
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Knowledge Hub Preview */}
      <section className="py-16 lg:py-24 bg-[#F4F0FC]/60 border-y border-[#4D06A6]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#4D06A6] border border-[#4D06A6]/10 mb-3">
                Knowledge & Support Hub
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29] tracking-tight">
                Playbooks for Smarter Mobile Financing
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#F15A29] hover:text-[#4D06A6] transition-colors"
            >
              View All Insights
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <FaqSection title="Answers for Distributors, Retailers & Buyers" limit={4} />

      {/* 8. High-Impact Partner CTA Banner */}
      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Tilt3DCard intensity={4} className="rounded-[36px]">
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-[#4D06A6] via-[#5E16C2] to-[#F15A29] p-8 sm:p-12 lg:p-16 text-white shadow-3d-purple">
              <div className="relative z-10 max-w-3xl">
                <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur-sm mb-4">
                  Ready to Scale Safely?
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  Launch PayNexa Across Your Mobile Retail Network Today
                </h2>
                <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                  Whether you allocate 500 keys a month as a regional distributor or finance 25 smartphones a week at your store counter, our onboarding desk gets your portal live within 24 hours.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm sm:text-base font-extrabold text-[#4D06A6] shadow-lg hover:bg-[#FAF8FF] transition-colors"
                  >
                    Request Distributor / Retailer Demo
                    <ArrowRight className="w-4 h-4 text-[#F15A29]" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-7 py-4 text-sm sm:text-base font-bold text-white border border-white/25 backdrop-blur-sm hover:bg-white/25 transition-colors"
                  >
                    Review Full Feature Suite
                  </Link>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>
    </div>
  );
}
