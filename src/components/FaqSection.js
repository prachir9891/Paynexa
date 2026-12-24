import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/platformData';

export default function FaqSection({ title = 'Frequently Asked Questions', limit }) {
  const [openIndex, setOpenIndex] = useState(0);
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F3ECFF] px-4 py-1.5 text-xs font-bold text-[#4D06A6] mb-3">
            <HelpCircle className="w-4 h-4 text-[#F15A29]" />
            Partner & Buyer Clarity
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#140E29] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-base text-[#4A4366]">
            Clear answers about Android protection, emergency safeguards, UPI unlock speed, and distributor key wallets.
          </p>
        </div>

        <div className="space-y-3.5">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'bg-white border-[#4D06A6]/25 shadow-3d-card'
                    : 'bg-white/80 border-[#4D06A6]/10 hover:border-[#4D06A6]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-bold text-[#140E29]">{item.question}</span>
                  <span
                    className={`w-8 h-8 shrink-0 rounded-xl flex items-center justify-center transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#4D06A6] text-white rotate-180'
                        : 'bg-[#F3ECFF] text-[#4D06A6]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[#4A4366] leading-relaxed border-t border-[#4D06A6]/8 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
