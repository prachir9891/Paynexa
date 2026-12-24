import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Send,
  Store,
  Users,
} from 'lucide-react';
import ThreeBackground from '../../components/ThreeBackground';
import Tilt3DCard from '../../components/Tilt3DCard';

const PARTNER_ROLES = [
  { id: 'Distributor', label: 'Regional Distributor', icon: Building2, volumeHint: 'e.g. 500–5,000 keys/month' },
  { id: 'Retailer', label: 'Mobile Retail Store', icon: Store, volumeHint: 'e.g. 20–250 EMI sales/month' },
  { id: 'NBFC / Lender', label: 'Lender / NBFC Partner', icon: Landmark, volumeHint: 'API & LOS integration' },
  { id: 'Buyer Support', label: 'Customer EMI Help', icon: Users, volumeHint: 'Payment or unlock query' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    role: 'Distributor',
    fullName: '',
    businessName: '',
    phone: '',
    email: '',
    cityState: '',
    monthlyVolume: '100 - 500 Devices / Month',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="overflow-hidden">
      {/* Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-[#F4F0FC] py-16 lg:py-20 border-b border-[#4D06A6]/10">
        <ThreeBackground variant="subpage" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1EC] px-4 py-1.5 text-xs font-bold text-[#F15A29] mb-4">
              <Send className="w-3.5 h-3.5" />
              Partner Onboarding & Support
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#140E29] tracking-tight">
              Connect With the{' '}
              <span className="text-gradient-paynexa">PayNexa Onboarding Desk</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A4366]">
              Ready to procure bulk locking keys, activate your mobile retail counter, or integrate NBFC lending APIs? Share your details below and our regional specialist will respond within 4 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7">
            <Tilt3DCard intensity={4} className="rounded-[32px]">
              <div className="rounded-[32px] bg-white p-7 sm:p-10 border border-[#4D06A6]/12 shadow-3d-card">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-[#4D06A6] to-[#F15A29] text-white flex items-center justify-center shadow-lg">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#140E29]">
                      Onboarding Inquiry Received!
                    </h2>
                    <p className="text-sm sm:text-base text-[#4A4366] max-w-md mx-auto">
                      Thank you, <span className="font-bold text-[#140E29]">{formData.fullName || 'Partner'}</span>. Your request under{' '}
                      <span className="font-bold text-[#4D06A6]">{formData.role}</span> has been logged for{' '}
                      <span className="font-bold text-[#F15A29]">{formData.cityState || 'your region'}</span>. Our desk will reach out shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          role: 'Distributor',
                          fullName: '',
                          businessName: '',
                          phone: '',
                          email: '',
                          cityState: '',
                          monthlyVolume: '100 - 500 Devices / Month',
                          message: '',
                        });
                      }}
                      className="mt-4 btn-paynexa-primary rounded-xl px-6 py-3 text-sm font-bold"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#4A4366] mb-3">
                        Select Your Role
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PARTNER_ROLES.map((r) => {
                          const Icon = r.icon;
                          const active = formData.role === r.id;
                          return (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => setFormData((prev) => ({ ...prev, role: r.id }))}
                              className={`text-left rounded-2xl p-3.5 border transition-all flex items-center gap-3 ${
                                active
                                  ? 'bg-[#F3ECFF] border-[#4D06A6] shadow-sm'
                                  : 'bg-[#FAF8FF] border-[#4D06A6]/10 hover:border-[#4D06A6]/30'
                              }`}
                            >
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                  active ? 'bg-[#4D06A6] text-white' : 'bg-white text-[#F15A29]'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-extrabold text-[#140E29]">{r.label}</p>
                                <p className="text-[11px] text-[#787094]">{r.volumeHint}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-bold text-[#140E29] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Rajesh Sharma"
                          className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                        />
                      </div>

                      <div>
                        <label htmlFor="businessName" className="block text-xs font-bold text-[#140E29] mb-1.5">
                          Shop / Firm / NBFC Name *
                        </label>
                        <input
                          id="businessName"
                          name="businessName"
                          type="text"
                          required
                          value={formData.businessName}
                          onChange={handleChange}
                          placeholder="Mahalaxmi Mobile Hub"
                          className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold text-[#140E29] mb-1.5">
                          Mobile / WhatsApp Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-bold text-[#140E29] mb-1.5">
                          Business Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="owner@mobilehub.in"
                          className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cityState" className="block text-xs font-bold text-[#140E29] mb-1.5">
                          City & State *
                        </label>
                        <input
                          id="cityState"
                          name="cityState"
                          type="text"
                          required
                          value={formData.cityState}
                          onChange={handleChange}
                          placeholder="Indore, Madhya Pradesh"
                          className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                        />
                      </div>

                      <div>
                        <label htmlFor="monthlyVolume" className="block text-xs font-bold text-[#140E29] mb-1.5">
                          Estimated Monthly EMI Volume
                        </label>
                        <select
                          id="monthlyVolume"
                          name="monthlyVolume"
                          value={formData.monthlyVolume}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                        >
                          <option>Under 100 Devices / Month</option>
                          <option>100 - 500 Devices / Month</option>
                          <option>500 - 2,000 Devices / Month</option>
                          <option>2,000+ Enterprise / NBFC Volume</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-bold text-[#140E29] mb-1.5">
                        Requirements or Questions
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your retail store count, preferred Android brands, or API integration goals..."
                        className="w-full rounded-xl bg-[#FAF8FF] px-4 py-3 text-sm text-[#140E29] border border-[#4D06A6]/15 focus:outline-none focus:ring-2 focus:ring-[#4D06A6]/30"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-paynexa-coral w-full inline-flex items-center justify-center gap-2 rounded-2xl py-4 text-sm sm:text-base font-extrabold"
                    >
                      Submit Partner Request
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Direct Desks */}
          <div className="lg:col-span-5 space-y-6">
            <Tilt3DCard intensity={7} className="rounded-3xl">
              <div className="rounded-3xl bg-white p-7 border border-[#4D06A6]/12 shadow-3d-card space-y-5">
                <h2 className="font-display text-xl font-extrabold text-[#140E29]">
                  Direct Partner Channels
                </h2>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F3ECFF] text-[#4D06A6] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#787094]">
                      Distributor & Retailer Desk
                    </p>
                    <p className="text-sm font-extrabold text-[#140E29]">+91 80 4568 9200</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#F15A29] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#787094]">
                      Partnerships & NBFC APIs
                    </p>
                    <p className="text-sm font-extrabold text-[#140E29]">partners@paynexa.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F3ECFF] text-[#4D06A6] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#787094]">
                      Support Hours
                    </p>
                    <p className="text-sm font-extrabold text-[#140E29]">
                      Monday – Saturday, 9:00 AM – 8:00 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#F15A29] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#787094]">
                      Headquarters
                    </p>
                    <p className="text-sm font-semibold text-[#4A4366]">
                      PayNexa Technologies Pvt. Ltd., 27th Main Road, HSR Layout Sector 2, Bengaluru 560102
                    </p>
                  </div>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={7} className="rounded-3xl">
              <div className="rounded-3xl bg-gradient-to-br from-[#4D06A6] to-[#6E27D9] p-7 text-white shadow-3d-purple">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-3">
                  24-Hour Activation Guarantee
                </span>
                <h3 className="font-display text-xl font-extrabold">
                  Need Urgent Key Top-Ups or Store Training?
                </h3>
                <p className="mt-2 text-sm text-white/85 leading-relaxed">
                  Verified distributors receive instant GST-invoiced key wallet credits and live onboarding walkthroughs in Hindi, English, Marathi, Gujarati, Tamil, and Telugu.
                </p>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>
    </div>
  );
}
