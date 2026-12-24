import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-white border-t border-[#4D06A6]/12 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#4D06A6]/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="md" showTagline />
            <p className="text-sm text-[#4A4366] leading-relaxed max-w-sm">
              Smart EMI device governance built for India’s financed Android smartphone ecosystem—empowering distributors, retail counters, NBFCs, and everyday smartphone buyers.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#FAF8FF] px-3.5 py-2 border border-[#4D06A6]/12 text-xs font-bold text-[#4D06A6]">
              <ShieldCheck className="w-4 h-4 text-[#F15A29]" />
              <span>Android Enterprise & RBI-Aligned Consent Flow</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#140E29] mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-[#4A4366]">
              <li>
                <Link to="/" className="hover:text-[#4D06A6] transition-colors font-medium">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#4D06A6] transition-colors font-medium">
                  About PayNexa
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#4D06A6] transition-colors font-medium">
                  EMI Locker Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#4D06A6] transition-colors font-medium">
                  Knowledge & Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#4D06A6] transition-colors font-medium">
                  Partner Onboarding
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#140E29] mb-4">
              Who We Serve
            </h4>
            <ul className="space-y-2.5 text-sm text-[#4A4366]">
              <li>
                <Link to="/services#distributors" className="hover:text-[#F15A29] transition-colors font-medium">
                  Bulk Distributor Key Vaults
                </Link>
              </li>
              <li>
                <Link to="/services#retailers" className="hover:text-[#F15A29] transition-colors font-medium">
                  45-Sec Retailer Checkout
                </Link>
              </li>
              <li>
                <Link to="/services#lenders" className="hover:text-[#F15A29] transition-colors font-medium">
                  NBFC & FinTech API Rails
                </Link>
              </li>
              <li>
                <Link to="/about#faq" className="hover:text-[#F15A29] transition-colors font-medium">
                  Customer EMI Transparency
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Desk */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#140E29] mb-4">
              Partner Support Desk
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-[#4A4366]">
              <Mail className="w-4 h-4 text-[#4D06A6] mt-0.5 shrink-0" />
              <span>partners@paynexa.in</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#4A4366]">
              <Phone className="w-4 h-4 text-[#F15A29] mt-0.5 shrink-0" />
              <span>+91 80 4568 9200 (Mon–Sat, 9 AM – 8 PM IST)</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#4A4366]">
              <MapPin className="w-4 h-4 text-[#4D06A6] mt-0.5 shrink-0" />
              <span>HSR Layout Sector 2, Bengaluru, Karnataka 560102</span>
            </div>
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F15A29] hover:text-[#4D06A6] transition-colors"
            >
              Book a Live Platform Demo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#787094]">
          <p>
            © {year} PayNexa Technologies Pvt. Ltd. All rights reserved.{' '}
            <span className="font-semibold text-[#4D06A6]">Lock • Pay • Protect</span>
          </p>
          <div className="flex items-center gap-5 font-medium">
            <Link to="/about" className="hover:text-[#4D06A6]">
              Privacy & Device Policy
            </Link>
            <Link to="/services" className="hover:text-[#4D06A6]">
              SLA & Uptime
            </Link>
            <Link to="/contact" className="hover:text-[#4D06A6]">
              Distributor Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
