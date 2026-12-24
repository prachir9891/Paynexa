import React from 'react';
import { Link } from 'react-router-dom';

export function PayNexaMark({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top-left to top-right Royal Purple curved arrow */}
      <path
        d="M14 78V45C14 27.3269 28.3269 13 46 13H76V4L103 22.5L76 41V32H46C38.8203 32 33 37.8203 33 45V66L14 78Z"
        fill="#4D06A6"
      />
      {/* Bottom-right to bottom-left Coral Orange curved arrow */}
      <path
        d="M106 34V67C106 84.6731 91.6731 99 74 99H44V108L17 89.5L44 71V80H74C81.1797 80 87 74.1797 87 67V46L106 34Z"
        fill="#F15A29"
      />
      {/* Central Royal Purple Padlock */}
      <path
        d="M47 51V44C47 36.8203 52.8203 31 60 31C67.1797 31 73 36.8203 73 44V51"
        stroke="#4D06A6"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <rect x="41" y="49" width="38" height="30" rx="7" fill="#4D06A6" />
      <circle cx="60" cy="61.5" r="3.8" fill="#FFFFFF" />
      <path d="M58.4 63H61.6L62.4 71.5H57.6L58.4 63Z" fill="#FFFFFF" />
    </svg>
  );
}

export default function BrandLogo({ size = 'md', showTagline = true, asLink = true }) {
  const sizes = {
    sm: { icon: 'w-9 h-9', title: 'text-xl', sub: 'text-[9px] tracking-[0.18em]' },
    md: { icon: 'w-11 h-11', title: 'text-2xl', sub: 'text-[10px] tracking-[0.2em]' },
    lg: { icon: 'w-14 h-14', title: 'text-3xl', sub: 'text-xs tracking-[0.22em]' },
  };
  const s = sizes[size] || sizes.md;

  const content = (
    <div className="inline-flex items-center gap-3 group select-none">
      <div className="relative transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-[#4D06A6]/15 to-[#F15A29]/15 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
        <PayNexaMark className={`${s.icon} relative drop-shadow-sm`} />
      </div>
      <div className="flex flex-col leading-none">
        <div className={`font-display font-extrabold tracking-tight ${s.title}`}>
          <span className="text-[#4D06A6]">Pay</span>
          <span className="text-[#F15A29]">Nexa</span>
        </div>
        {showTagline && (
          <div className={`mt-1 font-bold uppercase text-[#4D06A6] flex items-center gap-1.5 ${s.sub}`}>
            <span>Lock</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F15A29] inline-block" />
            <span>Pay</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F15A29] inline-block" />
            <span>Protect</span>
          </div>
        )}
      </div>
    </div>
  );

  if (!asLink) return content;
  return (
    <Link to="/" aria-label="PayNexa Home" className="focus:outline-none">
      {content}
    </Link>
  );
}
