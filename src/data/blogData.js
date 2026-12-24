export const BLOG_CATEGORIES = [
  'All Insights',
  'Risk & Recovery',
  'Retailer Playbooks',
  'Distributor Growth',
  'NBFC & Compliance',
  'Buyer Transparency',
];

export const BLOG_POSTS = [
  {
    slug: 'zero-touch-emi-enrollment-tier2-india',
    title: 'Why 45-Second Zero-Touch Enrollment Is Reshaping Tier-2 Smartphone Credit',
    excerpt:
      'Manual paper agreements and multi-step MDM setups slow down festive retail counters. Discover how QR-led binding eliminates checkout friction while protecting every financed handset.',
    category: 'Retailer Playbooks',
    readTime: '6 min read',
    publishedAt: 'December 18, 2026',
    author: {
      name: 'Raghavendra Kulkarni',
      role: 'VP of Retail Ecosystem, PayNexa',
    },
    accent: 'purple',
    coverTag: 'POS Velocity & Security',
    keyTakeaways: [
      'Retailers lose up to 22% of walk-in EMI conversions when onboarding takes longer than 10 minutes.',
      'Zero-touch QR enrollment binds IMEI, borrower consent, and schedule in under 45 seconds.',
      'Clean Day-0 device binding lowers early-stage 30-DPD delinquency by over 70%.',
    ],
    sections: [
      {
        heading: 'The Counter Bottleneck in Indian Smartphone Retail',
        body: [
          'Walk into any busy mobile store in Jaipur, Surat, or Patna during a weekend rush and you will witness the same friction point: a customer is ready to buy a ₹18,000 5G smartphone on EMI, yet the paperwork, app sideloading, and verification calls stretch past twenty minutes.',
          'When store staff feel rushed, shortcuts happen. Permissions are skipped, IMEI entries are mistyped, or recovery apps are installed after the customer leaves—creating blind spots that expose both the retailer and lender to preventable payment defaults.',
        ],
      },
      {
        heading: 'How QR-First Device Binding Changes Store Economics',
        body: [
          'PayNexa replaces fragmented manual setup with a single deterministic checkout flow. During unboxing, the store executive scans a dynamic PayNexa provisioning QR code. Within 45 seconds, Android Enterprise Device Owner controls, Factory Reset Protection, and the buyer’s exact installment calendar are cryptographically paired to the hardware IMEI.',
          'Because the workflow happens natively before the home screen even loads for the first time, there is zero room for skipped permissions or accidental misconfiguration.',
        ],
      },
      {
        heading: 'Higher Approval Confidence Without Heavy Collections Overhead',
        body: [
          'When retailers know every financed device carries reliable automated nudges and policy-based safeguards, they can confidently serve first-time credit buyers who lack traditional credit card histories—expanding store turnover while keeping receivables predictable.',
        ],
      },
    ],
  },
  {
    slug: 'automated-upi-unlock-psychology-of-repayment',
    title: 'The Sub-5-Second Unlock: How Instant UPI Reconciliation Builds Repayment Trust',
    excerpt:
      'Delayed manual unlocks frustrate borrowers and flood retailer WhatsApp chats. Here is how event-driven UPI webhooks turn overdue resolution into a self-service habit.',
    category: 'Risk & Recovery',
    readTime: '5 min read',
    publishedAt: 'December 10, 2026',
    author: {
      name: 'Ananya Deshmukh',
      role: 'Head of Payment Architecture, PayNexa',
    },
    accent: 'coral',
    coverTag: 'Payment Automation',
    keyTakeaways: [
      'Waiting hours for a store owner to manually verify a screenshot damages borrower goodwill.',
      'Real-time UPI intent links on the PayNexa lock screen restore access in under 5 seconds.',
      'Self-service settlement cuts retailer support calls by more than 80%.',
    ],
    sections: [
      {
        heading: 'Why Manual Unlock Workflows Break Down at Scale',
        body: [
          'In legacy EMI locker setups, a customer whose phone gets restricted at 9:30 PM transfers their overdue installment via UPI, takes a screenshot, and sends it to the shopkeeper on WhatsApp. If the shop is closed, the customer stays locked out until the next afternoon.',
          'That unnecessary delay creates hostility—even when the customer genuinely wanted to pay and stay current.',
        ],
      },
      {
        heading: 'Event-Driven Lock, Pay, and Protect Loops',
        body: [
          'PayNexa connects the payment screen directly to verified UPI settlement webhooks. The borrower taps Pay Now right on the restricted display, completes payment in Google Pay, PhonePe, or Paytm, and PayNexa receives an automated cryptographic confirmation.',
          'Within seconds, the cloud policy engine lifts the restriction silently—no phone calls, no screenshot verification, and zero manual dashboard clicks from the retailer.',
        ],
      },
    ],
  },
  {
    slug: 'distributor-key-vault-inventory-economics',
    title: 'Scaling From 50 to 1,500 Retail Counters: Mastering EMI Key Allocation',
    excerpt:
      'Regional smartphone distributors need tighter governance over digital key distribution. Learn how structured wallet hierarchies prevent key leakage and boost dealer retention.',
    category: 'Distributor Growth',
    readTime: '7 min read',
    publishedAt: 'November 29, 2026',
    author: {
      name: 'Vikramjit Singh Gill',
      role: 'Director of Channel Partnerships, PayNexa',
    },
    accent: 'purple',
    coverTag: 'Channel Operations',
    keyTakeaways: [
      'Spreadsheet-tracked activation codes cause reconciliation disputes at month-end.',
      'Hierarchical key vaults allow instant allocation and one-click recall of dormant keys.',
      'Live activation velocity metrics help distributors reward high-performing counters.',
    ],
    sections: [
      {
        heading: 'Moving Beyond Static Activation Codes',
        body: [
          'Many regional distributors still manage EMI locking licenses like prepaid scratch cards—mailing lists of alphanumeric codes to sub-dealers and losing track of which keys were actually consumed versus sitting idle in unverified accounts.',
          'PayNexa replaces static key lists with a live digital key ledger. Master distributors allocate credits directly into sub-distributor or store wallets, and can recall unused inventory whenever a counter becomes inactive.',
        ],
      },
      {
        heading: 'Turning Telemetry Into Channel Advantage',
        body: [
          'With PayNexa’s central analytics console, distributors see which retail territories generate steady activations versus where overdue rates are creeping up—enabling smarter credit limits and faster dealer support.',
        ],
      },
    ],
  },
  {
    slug: 'consent-first-device-governance-nbfc-compliance',
    title: 'Consent-First Device Governance: Designing EMI Locking for RBI-Aligned Lending',
    excerpt:
      'Effective recovery never compromises borrower dignity. Explore how transparent disclosures, data preservation, and automatic final-EMI release create compliant lending rails.',
    category: 'NBFC & Compliance',
    readTime: '6 min read',
    publishedAt: 'November 18, 2026',
    author: {
      name: 'Meera Krishnan',
      role: 'Lead Policy & Risk Strategist, PayNexa',
    },
    accent: 'coral',
    coverTag: 'Governance & Trust',
    keyTakeaways: [
      'Explicit digital consent capture at sale protects lenders during compliance audits.',
      'PayNexa never wipes user data and always keeps emergency dialing accessible.',
      'Automated NOC device unbinding guarantees clean ownership transfer after payoff.',
    ],
    sections: [
      {
        heading: 'Balancing Portfolio Security With Borrower Fairness',
        body: [
          'For NBFCs and fintech lenders financing entry- and mid-tier Android smartphones, default risk is real—but heavy-handed or opaque device controls create reputational and regulatory exposure.',
          'PayNexa is architected around clear, audit-ready fairness: borrowers view exact schedule terms, grace windows, and restriction policies before activation, and every notification is logged with timestamps.',
        ],
      },
      {
        heading: 'Clean Exit Upon Loan Closure',
        body: [
          'Just as important as Day-0 protection is Day-N release. Once the final EMI settles, PayNexa executes an automatic unbinding sequence that restores complete unencumbered ownership to the customer without needing a store visit.',
        ],
      },
    ],
  },
  {
    slug: 'festive-season-emi-default-prevention-checklist',
    title: 'The Festive Rush Playbook: Protecting High-Volume Diwali & Wedding EMI Sales',
    excerpt:
      'Festive spikes bring 3x financed smartphone volumes—and delayed first-installment risks. Use this operational checklist to keep post-festive recovery above 99%.',
    category: 'Retailer Playbooks',
    readTime: '5 min read',
    publishedAt: 'November 04, 2026',
    author: {
      name: 'Saurabh Tiwari',
      role: 'Channel Success Lead, PayNexa',
    },
    accent: 'purple',
    coverTag: 'Seasonal Strategy',
    keyTakeaways: [
      'Pre-allocate distributor key buffers 14 days prior to peak festive weekends.',
      'Enforce mandatory Day-0 test sync before handing over the retail invoice.',
      'Activate T-3 bilingual reminders to catch first-installment forgetfulness early.',
    ],
    sections: [
      {
        heading: 'Why First-EMI Delinquency Spikes After Peak Sales',
        body: [
          'During festive campaigns, retail teams onboard hundreds of first-time EMI buyers in days. Thirty days later, many customers forget their exact debit date simply because store staff were too busy to explain the schedule clearly.',
          'PayNexa’s automated welcome message and T-3 countdown banner ensure the customer’s first due date is unmistakable—dramatically lifting first-cycle collection rates.',
        ],
      },
    ],
  },
  {
    slug: 'transparent-emi-passbook-for-smartphone-buyers',
    title: 'Why Every EMI Smartphone Buyer Deserves a Live On-Device Payment Passbook',
    excerpt:
      'Confusion over remaining balance and due dates triggers avoidable friction. See how PayNexa empowers buyers with complete installment clarity right inside their device.',
    category: 'Buyer Transparency',
    readTime: '4 min read',
    publishedAt: 'October 21, 2026',
    author: {
      name: 'Neha Chaturvedi',
      role: 'Product Experience Lead, PayNexa',
    },
    accent: 'coral',
    coverTag: 'Customer Experience',
    keyTakeaways: [
      'Buyers can check paid EMIs, remaining balance, and next due date in one tap.',
      'Clear grace-period visibility removes panic and builds repeat store loyalty.',
      'Zero intrusive ads or data harvesting—strictly finance schedule governance.',
    ],
    sections: [
      {
        heading: 'Clarity Creates Better Repayers',
        body: [
          'Most missed EMIs in neighborhood mobile retail are not intentional defaults—they happen when customers lose paper slips or forget which UPI ID to pay.',
          'By giving buyers a clean, read-only EMI Passbook inside their device with verified store support contacts and instant receipts, PayNexa turns financed smartphone ownership into a transparent, dignified experience.',
        ],
      },
    ],
  },
];
