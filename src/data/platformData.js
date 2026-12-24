export const ECOSYSTEM_METRICS = [
  {
    value: '99.4%',
    label: 'Automated EMI Recovery Rate',
    detail: 'Across active Android retail portfolios',
    accent: 'purple',
  },
  {
    value: '< 45 Sec',
    label: 'Zero-Touch Checkout Enrollment',
    detail: 'QR-led binding right at the counter',
    accent: 'coral',
  },
  {
    value: '28+ States',
    label: 'Pan-India Partner Coverage',
    detail: 'Built for Tier-1 to Tier-4 credit hubs',
    accent: 'purple',
  },
  {
    value: 'Instant',
    label: 'UPI Payment Verification Unlock',
    detail: 'Zero manual support tickets post-payment',
    accent: 'coral',
  },
];

export const PILLARS = [
  {
    step: '01',
    tag: 'LOCK',
    title: 'Zero-Touch Counter Protection',
    subtitle: 'Tamper-Resistant Android Enrollment',
    description:
      'From the exact moment a smartphone leaves the counter on credit, PayNexa binds the device IMEI to a policy-driven Android Enterprise profile. Hard resets, bootloader tampering, and unauthorized SIM swaps stay governed automatically.',
    highlights: [
      '45-second QR & Zero-Touch provisioning at sale',
      'Factory Reset Protection (FRP) lock enforcement',
      'Offline policy resilience even without mobile data',
    ],
    color: 'purple',
  },
  {
    step: '02',
    tag: 'PAY',
    title: 'Frictionless Vernacular Collection',
    subtitle: 'Automated Nudges & One-Tap UPI Rails',
    description:
      'Eliminate awkward follow-up calls. PayNexa schedules proactive SMS, WhatsApp, and on-screen alerts in regional Indian languages ahead of every EMI due date—complete with embedded UPI QR and payment links.',
    highlights: [
      'Pre-due T-3, T-1, and due-day smart alerts',
      'Direct UPI / e-NACH settlement reconciliation',
      'Transparent installment calendar on buyer screen',
    ],
    color: 'coral',
  },
  {
    step: '03',
    tag: 'PROTECT',
    title: 'Predictable Portfolio Scaling',
    subtitle: 'Policy-Safe Lock & Instant Restore',
    description:
      'When an installment slips past the grace window, PayNexa triggers staged restrictions while keeping emergency dialing active. As soon as the overdue EMI clears, full phone access restores within seconds.',
    highlights: [
      'Emergency 112 & lender helpline always accessible',
      'Sub-5-second automated unlock after payment verification',
      'Real-time ageing ledger for distributors & NBFCs',
    ],
    color: 'purple',
  },
];

export const STAKEHOLDERS = [
  {
    id: 'distributors',
    badge: 'For Distributors',
    headline: 'Command Your Entire Retail Network From One Key Vault',
    summary:
      'Purchase EMI locking keys in bulk, allocate quotas to hundreds of sub-retailers in real time, and track activation velocity across districts without spreadsheet chaos.',
    metrics: [
      { label: 'Key Transfer Speed', value: 'Instant Wallet Sync' },
      { label: 'Margin Control', value: 'Tiered Sub-Dealer Pricing' },
      { label: 'Audit Visibility', value: '100% Live IMEI Ledger' },
    ],
    capabilities: [
      'Bulk key procurement with GST-compliant digital invoicing',
      'Instant key recall & reallocation across retail counters',
      'District-wise overdue heatmaps & retailer health scores',
      'Role-based sub-distributor hierarchy with custom credit caps',
    ],
  },
  {
    id: 'retailers',
    badge: 'For Mobile Retailers',
    headline: 'Approve More Walk-In EMI Sales Without Default Anxiety',
    summary:
      'Close financed Android sales in under a minute at your store counter. Let automated reminders and policy locks handle follow-ups while you focus on moving inventory.',
    metrics: [
      { label: 'Counter Setup Time', value: 'Under 45 Seconds' },
      { label: 'Manual Follow-Ups', value: 'Reduced by 86%' },
      { label: 'Customer Clarity', value: 'On-Screen EMI Passbook' },
    ],
    capabilities: [
      'Single-scan QR onboarding for Android 10–15 smartphones',
      'Automated reminder pop-ups before grace period expiry',
      'One-click temporary extension or grace override for loyal buyers',
      'Instant unlock receipt synced automatically via UPI webhook',
    ],
  },
  {
    id: 'lenders',
    badge: 'For Lenders & NBFCs',
    headline: 'Turn Unsecured Device Credit Into Policy-Protected Portfolios',
    summary:
      'Equip underwriting and collections teams with API-first device governance, real-time DPD bucket alerts, and compliance-ready borrower disclosures.',
    metrics: [
      { label: 'API Integration', value: 'REST + Webhooks' },
      { label: 'Early Delinquency Drop', value: 'Up to 74% Lower' },
      { label: 'Compliance Posture', value: 'Consent-First Audit Log' },
    ],
    capabilities: [
      'LOS / LMS webhook integration for automatic schedule sync',
      'Automated DPD-0 to DPD-30 escalation policy orchestration',
      'Complete digital consent trail & timestamped notice history',
      'Permanent device release automation upon loan closure NOC',
    ],
  },
  {
    id: 'customers',
    badge: 'For Smartphone Buyers',
    headline: 'Clear Due Dates, Zero Hidden Surprises, Instant Access',
    summary:
      'Buy the smartphone you need with transparent EMI visibility. View upcoming due dates, pay securely via any UPI app, and regain uninterrupted access within seconds.',
    metrics: [
      { label: 'Emergency Access', value: 'Always On (112 / Calls)' },
      { label: 'Payment Channels', value: 'GPay, PhonePe, Paytm, BHIM' },
      { label: 'Auto-Release', value: 'Permanent Upon Final EMI' },
    ],
    capabilities: [
      'Clear digital agreement and EMI calendar visible from day one',
      'Gentle advance reminders so you never miss a payment by mistake',
      'Zero data wipe—personal photos and apps stay untouched during lock',
      'Automatic uninstallation & release certificate after final payment',
    ],
  },
];

export const CORE_SERVICES = [
  {
    id: 'bulk-keys',
    category: 'Distribution Infrastructure',
    title: 'Bulk Key Allocation & Hierarchy Vault',
    tagline: 'Precision inventory control for regional distributors',
    description:
      'Distribute, transfer, pause, or reclaim activation keys across your entire retail footprint in seconds. Every key movement leaves an immutable audit trail.',
    specs: ['Instant Sub-Wallet Transfers', 'Unused Key Recall', 'GST-Ready Billing Logs', 'Role-Based Access'],
    accent: 'purple',
  },
  {
    id: 'fast-activation',
    category: 'Retail Point-of-Sale',
    title: '45-Second Zero-Touch Device Binding',
    tagline: 'Seamless counter activation without slowing down footfall',
    description:
      'Pair any new financed Android handset with its EMI schedule during unboxing using QR provisioning or IMEI sync—supporting major OEMs across India.',
    specs: ['Android 10–15 Support', 'QR + Zero-Touch Flow', 'Auto IMEI Capture', 'Consent Timestamping'],
    accent: 'coral',
  },
  {
    id: 'smart-alerts',
    category: 'Payment Orchestration',
    title: 'Smart Omnichannel EMI Reminders',
    tagline: 'Proactive nudges that prevent accidental missed dues',
    description:
      'Send non-intrusive countdown banners, WhatsApp reminders, and voice-friendly alerts with direct UPI pay links before late fees ever accumulate.',
    specs: ['T-3 & T-1 Pre-Due Alerts', 'Multilingual Templates', 'Embedded UPI Intent', 'Grace Window Timer'],
    accent: 'purple',
  },
  {
    id: 'auto-lock',
    category: 'Policy Enforcement',
    title: 'Automated Policy Lock & Instant Unlock',
    tagline: 'Firm recovery protection with respectful borrower safeguards',
    description:
      'Restrict non-essential device access automatically on overdue status while preserving emergency calls and payment screens. Restores immediately once payment clears.',
    specs: ['Tamper & FRP Guard', 'Emergency Call Whitelist', 'Sub-5s Payment Unlock', 'Offline Lock Fallback'],
    accent: 'coral',
  },
  {
    id: 'telemetry',
    category: 'Intelligence & Risk',
    title: 'Real-Time Fleet Telemetry & Ageing Reports',
    tagline: 'Every active device, overdue bucket, and store scorecard live',
    description:
      'Monitor collection health across districts, spot high-risk retail counters early, and export settlement-ready CSV/API reports in a single click.',
    specs: ['Live Portfolio Dashboard', 'DPD Ageing Buckets', 'Retailer Risk Scoring', 'Automated Reconciliation'],
    accent: 'purple',
  },
  {
    id: 'centralized-ops',
    category: 'Unified Ecosystem',
    title: 'Centralized Partner & Lifecycle Governance',
    tagline: 'One control plane connecting NBFCs, distributors, and shops',
    description:
      'Manage onboarding KYC, custom lock-screen branding, loan tenure extensions, and automatic final-EMI permanent unbinding from one cloud console.',
    specs: ['White-Label Lock Screen', 'API & Webhook Bridge', 'NOC Auto-Release', '24/7 Partner Helpdesk'],
    accent: 'coral',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Bulk Keys Provisioned',
    role: 'Distributor Portal',
    description: 'Distributor loads PayNexa key vault and assigns activation credits to verified retail outlets.',
  },
  {
    step: '02',
    title: '45-Sec Counter Binding',
    role: 'Retail Store App',
    description: 'Salesperson scans QR during unboxing, capturing IMEI, borrower consent, and EMI calendar.',
  },
  {
    step: '03',
    title: 'Smart Pre-Due Alerts',
    role: 'Automation Engine',
    description: 'Buyer receives crisp T-3 and T-1 reminders with one-tap UPI payment links directly on screen.',
  },
  {
    step: '04',
    title: 'Policy Lock & Instant Unlock',
    role: 'Device Shield',
    description: 'Missed dues trigger safe lock mode; instant UPI verification restores full access in under 5 seconds.',
  },
];

export const FAQS = [
  {
    question: 'Does PayNexa wipe personal photos or data when a phone is locked for an overdue EMI?',
    answer:
      'Never. PayNexa applies a reversible policy overlay that restricts app usage until the overdue installment is cleared. All personal photos, contacts, and files remain completely intact and untouched.',
  },
  {
    question: 'Can a customer still make emergency calls or pay their EMI while the device is locked?',
    answer:
      'Yes. Emergency numbers (such as 112), designated retailer/lender support helplines, and the embedded UPI payment gateway remain accessible on the lock screen so the borrower can settle the due amount immediately.',
  },
  {
    question: 'How fast does the smartphone unlock after an overdue EMI is paid?',
    answer:
      'Once payment is confirmed via UPI webhook, e-NACH, or manual retailer receipt approval, PayNexa pushes an unlock command that restores full access typically within 3 to 5 seconds.',
  },
  {
    question: 'What happens if someone tries to factory reset or flash the smartphone?',
    answer:
      'PayNexa enforces Android Enterprise Device Owner controls combined with Factory Reset Protection (FRP) and tamper guardrails. Even after a hard reset, the device re-syncs with its active finance policy upon network connection.',
  },
  {
    question: 'How do distributors manage keys across multiple mobile shops?',
    answer:
      'Distributors receive a tiered master dashboard where they can purchase key packs, transfer keys instantaneously to sub-distributors or individual retailers, reclaim unused keys, and audit every activation by IMEI.',
  },
  {
    question: 'Is the PayNexa lock removed permanently once all EMIs are completed?',
    answer:
      'Yes. Immediately after the final installment is reconciled, PayNexa automatically triggers a permanent unbind & release command, cleanly removing management controls and issuing a completion confirmation.',
  },
];
