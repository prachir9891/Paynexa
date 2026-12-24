import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import ThreeBackground from '../../components/ThreeBackground';
import Tilt3DCard from '../../components/Tilt3DCard';
import FaqSection from '../../components/FaqSection';

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Dignity-First Recovery',
    description:
      'Financed smartphone protection should encourage timely repayment without shaming borrowers or deleting personal memories. Emergency 112 calling and verified payment links stay accessible at every moment.',
    accent: 'purple',
  },
  {
    icon: Layers,
    title: 'Channel-Grade Architecture',
    description:
      'Built from the ground up for Indian distribution realities: multi-tier dealer key wallets, GST-ready invoicing, offline lock resilience, and regional language nudges.',
    accent: 'coral',
  },
  {
    icon: LockKeyhole,
    title: 'Consent & Compliance Core',
    description:
      'Every device binding captures timestamped borrower disclosure, exact EMI schedule clarity, and automatic permanent unbinding the instant the final installment clears.',
    accent: 'purple',
  },
  {
    icon: HeartHandshake,
    title: 'Zero-Friction Retail Speed',
    description:
      'Store executives shouldn’t spend 20 minutes configuring MDM tools. Our QR Zero-Touch flow locks in protection in under 45 seconds before the customer steps out.',
    accent: 'coral',
  },
];

const MILESTONES = [
  {
    phase: 'Foundation',
    title: 'Solving Neighborhood Retail Risk',
    detail:
      'Born from conversations with regional mobile distributors across Maharashtra, Rajasthan, and Uttar Pradesh struggling with manual recovery tracking.',
  },
  {
    phase: 'Automation',
    title: 'UPI Webhook Instant Unlock',
    detail:
      'Eliminated midnight screenshot verification by connecting lock-screen payment intents directly to verified UPI settlement callbacks.',
  },
  {
    phase: 'Enterprise Scale',
    title: 'Unified NBFC & Distributor Rails',
    detail:
      'Launched multi-level key allocation vaults, real-time DPD heatmaps, and API webhooks for digital-first lenders across 28+ Indian states.',
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Header Hero with 3D Canvas */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-[#F4F0FC] py-16 lg:py-24 border-b border-[#4D06A6]/10">
        <ThreeBackground variant="subpage" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F3ECFF] px-4 py-1.5 text-xs font-bold text-[#4D06A6] mb-4">
              <Compass className="w-4 h-4 text-[#F15A29]" />
              About PayNexa
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#140E29] tracking-tight leading-tight">
              Rebuilding Trust in{' '}
              <span className="text-gradient-paynexa">India’s Smartphone Credit Ecosystem</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4A4366] leading-relaxed">
              PayNexa exists to bridge the gap between smartphone aspiration and credit confidence. By combining intelligent Android device governance with transparent payment reminders, we help distributors, retailers, and NBFCs expand responsible device financing without operational chaos.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Impact Dual 3D Cards */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Tilt3DCard intensity={8} className="rounded-3xl">
            <div className="h-full rounded-3xl bg-white p-8 sm:p-10 border border-[#4D06A6]/12 shadow-3d-card">
              <span className="inline-block rounded-xl bg-[#F3ECFF] px-3.5 py-1.5 text-xs font-extrabold text-[#4D06A6] mb-4">
                OUR MISSION
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29]">
                Make Financed Smartphone Sales Predictable From Day Zero
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A4366] leading-relaxed">
                Across India, millions of citizens rely on monthly EMIs to upgrade to productive 4G and 5G smartphones. Yet traditional recovery relies on exhausting manual phone calls and high default buffers that shrink retailer margins. PayNexa replaces guesswork with clean automation—ensuring commitments are respected transparently on both sides of the counter.
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={8} glowColor="rgba(241, 90, 41, 0.16)" className="rounded-3xl">
            <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#FFF9F6] to-[#FFF1EC] p-8 sm:p-10 border border-[#F15A29]/20 shadow-3d-card">
              <span className="inline-block rounded-xl bg-[#FFF1EC] px-3.5 py-1.5 text-xs font-extrabold text-[#F15A29] mb-4">
                OUR PROMISE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29]">
                Lock • Pay • Protect With Complete Ethical Clarity
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  'Explicit customer agreement and EMI calendar preview before enrollment',
                  'Zero data erasure—personal photos, contacts, and chats stay untouched',
                  'Always-open emergency 112 dialing and store helpline access',
                  'Automated permanent device release upon final installment clearance',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm font-semibold text-[#140E29]">
                    <CheckCircle2 className="w-4 h-4 text-[#F15A29] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* Core Engineering & Operational Principles */}
      <section className="py-16 lg:py-24 bg-[#F4F0FC]/60 border-y border-[#4D06A6]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29]">
              The Principles Behind PayNexa
            </h2>
            <p className="mt-3 text-base text-[#4A4366]">
              Every line of policy logic is engineered for reliability in real-world Indian retail conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              const isCoral = item.accent === 'coral';
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <Tilt3DCard intensity={9} className="h-full rounded-3xl">
                    <div className="h-full rounded-3xl bg-white p-6 sm:p-7 border border-[#4D06A6]/10 shadow-3d-card flex flex-col sm:flex-row gap-4 sm:gap-5">
                      <div
                        className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-white shadow-md ${
                          isCoral
                            ? 'bg-gradient-to-br from-[#F15A29] to-[#FF7D52]'
                            : 'bg-gradient-to-br from-[#4D06A6] to-[#6E27D9]'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-[#140E29]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#4A4366] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Milestones */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1EC] px-4 py-1.5 text-xs font-bold text-[#F15A29] mb-3">
                <Award className="w-4 h-4" />
                Platform Evolution
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29]">
                Built With Indian Distributors, Tested at Scale
              </h2>
            </div>
            <Link
              to="/contact"
              className="btn-paynexa-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold self-start"
            >
              Partner With Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {MILESTONES.map((m, idx) => (
              <Tilt3DCard key={m.phase} intensity={9} className="rounded-3xl">
                <div className="h-full rounded-3xl bg-white p-7 border border-[#4D06A6]/12 shadow-3d-card">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#F15A29]">
                    0{idx + 1} • {m.phase}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#140E29]">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#4A4366] leading-relaxed">{m.detail}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title="Complete Platform & Compliance FAQs" />
    </div>
  );
}
