/**
 * Loan product content. Static for now; the shape mirrors what a future CMS or
 * database table would return, so pages will not need to change when it moves.
 *
 * Content is general, educational information. It makes no claims about specific
 * rates or approvals: those are decided by the lending institution.
 */

export interface QA {
  q: string
  a: string
}

export interface DocGroup {
  group: string
  items: string[]
}

export interface LoanProduct {
  slug: string
  name: string
  /** Name used in enquiry forms and WhatsApp messages */
  enquiryName: string
  icon: IconName
  tagline: string
  summary: string
  intro: string
  what: string[]
  whoCanApply: string[]
  eligibility: string[]
  documents: DocGroup[]
  benefits: { title: string; text: string }[]
  rateFactors: string[]
  faqs: QA[]
  calculatorSlug: string
  related: string[]
}

export type IconName =
  | 'home'
  | 'landmark'
  | 'building'
  | 'user'
  | 'briefcase'
  | 'key'
  | 'repeat'
  | 'trendingUp'
  | 'building2'
  | 'hardHat'

// ---------- shared building blocks ----------

const KYC: DocGroup = {
  group: 'Identity & address (KYC)',
  items: [
    'PAN card',
    'Aadhaar card or other officially valid address proof',
    'Recent passport-size photographs',
  ],
}

const SALARIED: DocGroup = {
  group: 'Income – salaried',
  items: [
    'Salary slips for the last 3 months',
    'Bank statements for the last 6 months (salary account)',
    'Form 16 / ITR for the last 2 years',
    'Employment proof or appointment letter, where asked',
  ],
}

const SELF_EMPLOYED: DocGroup = {
  group: 'Income – self-employed',
  items: [
    'ITR with computation of income for the last 2–3 years',
    'Audited / CA-certified balance sheet and P&L, where applicable',
    'Business bank statements for the last 6–12 months',
    'Business proof: GST registration, trade licence, Udyam or shop & establishment certificate',
  ],
}

const PROPERTY: DocGroup = {
  group: 'Property documents',
  items: [
    'Title deed / sale deed and previous chain of documents',
    'Encumbrance certificate (EC)',
    'Patta / chitta and latest property tax receipt',
    'Approved building plan and layout approval, where applicable',
  ],
}

export const COMMON_RATE_FACTORS = [
  'Your credit score and repayment history',
  'Income level, stability of income and type of employment or business',
  'Existing EMIs and overall debt-to-income ratio',
  'Loan amount and tenure requested',
  'Fixed or floating rate choice, and the lender’s benchmark (such as repo-linked rates)',
  'Each lender’s internal policy and current pricing',
]

export const LOAN_PROCESS = [
  { title: 'Share your requirement', text: 'Call or WhatsApp us with what the loan is for and roughly how much you need.' },
  { title: 'Free initial assessment', text: 'We look at income, existing loans and documents to understand what lenders are likely to consider.' },
  { title: 'We shortlist lenders', text: 'Your case is matched against our panel of banks and finance companies for the best fit on eligibility, turnaround and terms.' },
  { title: 'Documentation', text: 'We help prepare and submit the paperwork correctly the first time, through our authorised DSA channel.' },
  { title: 'Lender verification', text: 'The lender carries out its credit appraisal, and for secured loans, legal and technical checks on the property.' },
  { title: 'Sanction & disbursal', text: 'We follow up with the lender on your behalf until the loan is sanctioned and disbursed.' },
]

export const LOAN_DISCLAIMER =
  'Perumal Associates is an authorised DSA (direct selling agent) and does not lend money itself. Actual eligibility, loan amount, interest rate, fees and approval are decided solely by the respective bank or finance company, based on its own policies and assessment. Information on this page is general and for guidance only.'

// ---------- products ----------

export const loans: LoanProduct[] = [
  {
    slug: 'home-loans',
    name: 'Home Loans',
    enquiryName: 'Home Loan',
    icon: 'home',
    tagline: 'Purchase, construction or extension, matched to the right lender.',
    summary:
      'Buy a ready home, a flat under construction, or extend the home you already own, with the bank or housing finance company that fits your case.',
    intro:
      'A home loan is often the largest financial commitment a family makes. Perumal Associates helps you compare options across our panel of banks and housing finance companies, so your file goes to the lender offering the right eligibility and terms for your situation, not just the nearest branch.',
    what: [
      'A home loan is a secured loan used to buy, build or improve a residential property. The property itself is mortgaged to the lender until the loan is repaid.',
      'It is repaid through monthly instalments (EMIs) over a long tenure, typically up to 30 years depending on the lender and your age at maturity.',
      'Home loans can cover purchase of a new or resale house or flat, plot plus construction, self-construction on owned land, and extension or improvement of an existing home.',
    ],
    whoCanApply: [
      'Salaried employees in government, public sector or private companies',
      'Self-employed professionals such as doctors, CAs, engineers and consultants',
      'Self-employed business owners, traders and shop owners',
      'Co-applicants such as spouse or parents, to combine income and improve eligibility',
      'Non-resident Indians (subject to individual lender policy)',
    ],
    eligibility: [
      'Age typically between 21 and 65–70 years at loan maturity (varies by lender)',
      'Stable, verifiable income with continuity of employment or business',
      'A healthy credit score and clean repayment history',
      'Property with clear, marketable title and the required approvals',
      'Own contribution (margin money) towards the property cost, as lenders finance only a portion of the value',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED, PROPERTY],
    benefits: [
      { title: 'Wide lender choice', text: 'One file, compared across banks and housing finance companies on our panel.' },
      { title: 'Long tenures', text: 'Longer repayment periods keep the monthly EMI manageable.' },
      { title: 'Tax benefits', text: 'Principal and interest repayments may qualify for deductions under the Income-tax Act, subject to current rules and your tax regime.' },
      { title: 'Guided paperwork', text: 'We help prepare documents correctly the first time to avoid delays.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Loan-to-value ratio: how much you borrow compared with the property’s value'],
    faqs: [
      { q: 'How much home loan can I get?', a: 'Lenders look at your net income, existing EMIs, age, credit score and the property value. Use our Loan Eligibility Calculator for an indicative figure, then talk to us for a lender-specific assessment.' },
      { q: 'Can I add my spouse as a co-applicant?', a: 'Yes. Adding an earning co-applicant combines incomes, which can improve eligibility. Many lenders also require co-owners of the property to be co-applicants.' },
      { q: 'Does the lender finance the full property cost?', a: 'No. Lenders finance a percentage of the property value based on regulatory limits and their own policy. The balance is your own contribution.' },
      { q: 'Can I prepay my home loan?', a: 'Generally yes. For floating-rate home loans taken by individuals, lenders typically do not charge prepayment penalties, but confirm the terms in your sanction letter.' },
    ],
    calculatorSlug: 'home-loan-emi-calculator',
    related: ['construction-loans', 'balance-transfer', 'home-loan-top-up'],
  },
  {
    slug: 'mortgage-loans',
    name: 'Mortgage Loans',
    enquiryName: 'Mortgage Loan',
    icon: 'landmark',
    tagline: 'Unlock funds against property you already own.',
    summary:
      'A secured loan against residential or commercial property you own, for business, education, medical, wedding or other personal needs.',
    intro:
      'If you own property, a mortgage loan lets you raise larger funds than an unsecured loan, usually over a longer tenure. We help you understand how much the property can support and which lender on our panel suits the purpose and your income profile.',
    what: [
      'A mortgage loan is a loan given against the security of property you own. You keep using the property while it is mortgaged to the lender.',
      'The loan amount depends on the market value of the property, the lender’s loan-to-value limit and your repayment capacity.',
      'Funds can usually be used for any legitimate personal or business purpose, subject to the lender’s policy.',
    ],
    whoCanApply: [
      'Salaried individuals who own residential or commercial property',
      'Self-employed professionals and business owners',
      'Property co-owners, who usually join as co-applicants',
    ],
    eligibility: [
      'Clear and marketable title to the property offered as security',
      'Property acceptable to the lender’s legal and technical evaluation',
      'Steady income to support the EMI',
      'Satisfactory credit history',
      'Age and tenure within the lender’s limits',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED, PROPERTY],
    benefits: [
      { title: 'Higher loan amounts', text: 'Secured against property, so amounts are typically larger than unsecured loans.' },
      { title: 'Longer tenure', text: 'Spreads repayment over more years for a comfortable EMI.' },
      { title: 'Flexible end use', text: 'Business, education, medical, wedding or consolidating costlier debts.' },
      { title: 'Keep using your property', text: 'Ownership and use stay with you while the loan runs.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Type of property: residential, commercial or mixed use', 'Purpose of the loan'],
    faqs: [
      { q: 'What is the difference between a mortgage loan and loan against property?', a: 'The terms are often used interchangeably. Both are loans secured by property you own; lenders may name products differently and apply different policies for residential and commercial property.' },
      { q: 'Can I mortgage property that is jointly owned?', a: 'Yes, but all co-owners normally need to be part of the loan as co-applicants or consenting mortgagors.' },
      { q: 'How long does processing take?', a: 'Secured loans need legal and technical verification of the property, so they take longer than personal loans. Clean documents help considerably.' },
    ],
    calculatorSlug: 'mortgage-loan-emi-calculator',
    related: ['loan-against-property', 'commercial-property-loans', 'business-loans'],
  },
  {
    slug: 'loan-against-property',
    name: 'Loan Against Property (LAP)',
    enquiryName: 'Loan Against Property',
    icon: 'building',
    tagline: 'Put your property to work for business or personal goals.',
    summary:
      'Raise funds against your residential or commercial property, typically at lower rates than unsecured credit, with longer tenures.',
    intro:
      'Loan Against Property (LAP) is a popular way for business owners and families to fund expansion, working capital, education or large expenses. We help you compare LAP offerings across banks and NBFCs on our panel.',
    what: [
      'LAP is a secured loan where residential, commercial or (with some lenders) industrial property is mortgaged as collateral.',
      'Lenders sanction a percentage of the property’s market value, subject to your income and repayment capacity.',
      'Many lenders also offer LAP balance transfer and top-up options.',
    ],
    whoCanApply: [
      'Self-employed business owners and traders',
      'Self-employed professionals',
      'Salaried individuals with owned property',
      'Partnership firms and companies, through their partners or directors (subject to lender policy)',
    ],
    eligibility: [
      'Owned property with clear title, free of disputes',
      'Proof of income or business turnover supporting the EMI',
      'Business vintage (for self-employed applicants) as required by the lender',
      'Good credit score for applicants and co-applicants',
    ],
    documents: [KYC, SELF_EMPLOYED, SALARIED, PROPERTY],
    benefits: [
      { title: 'Cost-effective funding', text: 'Usually priced below unsecured business or personal loans.' },
      { title: 'Large amounts', text: 'Loan size is linked to property value and income.' },
      { title: 'Long repayment window', text: 'Longer tenures reduce the monthly burden.' },
      { title: 'Multiple lender options', text: 'Banks and NBFCs on our panel have different policies, so more cases find a fit.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Property type, location and marketability', 'Business vintage and turnover for self-employed applicants'],
    faqs: [
      { q: 'Can I get LAP if my income is mainly from business?', a: 'Yes. Self-employed applicants are a large share of LAP borrowers. Lenders assess ITRs, bank statements and business stability.' },
      { q: 'Can I use LAP to repay other loans?', a: 'Many lenders allow debt consolidation as an end use. Policies differ, so tell us your purpose up front.' },
      { q: 'Is a vacant plot accepted for LAP?', a: 'Some lenders accept certain plots; many prefer constructed property. We can tell you which lenders may consider your property type.' },
    ],
    calculatorSlug: 'loan-against-property-emi-calculator',
    related: ['mortgage-loans', 'business-loans', 'commercial-property-loans'],
  },
  {
    slug: 'personal-loans',
    name: 'Personal Loans',
    enquiryName: 'Personal Loan',
    icon: 'user',
    tagline: 'Quick, collateral-free funds for life’s needs.',
    summary:
      'For a wedding, medical need or any short-term expense, with straightforward paperwork and a lender that can move quickly.',
    intro:
      'A personal loan is an unsecured loan that does not need property or other collateral. Because approval depends mostly on your income and credit profile, choosing a lender whose policy fits you matters. We help you find one that can move quickly.',
    what: [
      'An unsecured loan for personal needs such as weddings, medical expenses, travel, education or home renovation.',
      'Repaid in fixed EMIs over a shorter tenure, typically 1 to 5 years depending on the lender.',
      'Since no collateral is involved, interest rates are generally higher than secured loans.',
    ],
    whoCanApply: [
      'Salaried individuals with a regular monthly income',
      'Self-employed individuals with stable, documented income',
    ],
    eligibility: [
      'Minimum monthly income as defined by the lender',
      'Minimum work experience or business vintage',
      'Good credit score and limited existing debt',
      'Age within the lender’s range',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED],
    benefits: [
      { title: 'No collateral', text: 'No property or security needs to be pledged.' },
      { title: 'Fast processing', text: 'Simpler documentation means quicker decisions with suitable lenders.' },
      { title: 'Use as you need', text: 'Funds can be used for most personal purposes.' },
      { title: 'Fixed EMIs', text: 'Predictable repayments over a defined tenure.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Employer category (for salaried applicants)'],
    faqs: [
      { q: 'How quickly can a personal loan be disbursed?', a: 'With complete documents and a good credit profile, some lenders disburse within a few working days. Timelines depend on the lender.' },
      { q: 'Can I get a personal loan with a low credit score?', a: 'It is harder and usually costlier. We can review your profile and tell you honestly what is realistic, including steps to improve your score.' },
      { q: 'Are there prepayment charges?', a: 'Policies vary. Some lenders allow part-prepayment after a lock-in period, sometimes with charges. Check your loan agreement.' },
    ],
    calculatorSlug: 'personal-loan-emi-calculator',
    related: ['business-loans', 'home-loan-top-up', 'loan-against-property'],
  },
  {
    slug: 'business-loans',
    name: 'Business Loans',
    enquiryName: 'Business Loan',
    icon: 'briefcase',
    tagline: 'Working capital and expansion funding for growing businesses.',
    summary:
      'Working capital or expansion funding for shops, traders and small businesses, structured against what your business can realistically repay.',
    intro:
      'Whether you need stock for the festive season, new machinery or a second outlet, a business loan sized to your real cash flows is easier to repay. We work with the NBFCs and banks on our panel to structure funding that suits your business.',
    what: [
      'Business loans fund working capital, inventory, equipment, expansion or other business needs.',
      'They may be unsecured (based on business financials) or secured against property or assets.',
      'Tenure and amount depend on turnover, profitability, banking history and the lender’s policy.',
    ],
    whoCanApply: [
      'Proprietors, shop owners and traders',
      'Partnership firms and LLPs',
      'Private limited companies',
      'Self-employed professionals',
    ],
    eligibility: [
      'Minimum business vintage, commonly 2–3 years (varies by lender)',
      'Consistent turnover and profitability shown in ITRs and bank statements',
      'Good credit score of the business and its promoters',
      'Valid business registration',
    ],
    documents: [KYC, SELF_EMPLOYED, { group: 'Business entity (if applicable)', items: ['Partnership deed or MOA/AOA and certificate of incorporation', 'GST returns for the last 12 months', 'List of directors/partners with KYC'] }],
    benefits: [
      { title: 'Funding that fits cash flow', text: 'Structured against what the business can realistically repay.' },
      { title: 'Secured and unsecured options', text: 'Choose between collateral-free and property-backed funding.' },
      { title: 'Wide NBFC & bank panel', text: 'More lender policies to match different business profiles.' },
      { title: 'Support through the file', text: 'We help present your financials clearly to lenders.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Business vintage, turnover and profitability', 'Secured or unsecured structure'],
    faqs: [
      { q: 'Can a new business get a loan?', a: 'Most lenders require a minimum vintage. Newer businesses may be better served by secured options such as loan against property.' },
      { q: 'Is GST registration mandatory?', a: 'Not always, but GST returns are a strong proof of turnover and many lenders ask for them.' },
      { q: 'What can business loan funds be used for?', a: 'Working capital, inventory, equipment, expansion, renovation of premises and similar business purposes, as allowed by the lender.' },
    ],
    calculatorSlug: 'business-loan-emi-calculator',
    related: ['loan-against-property', 'commercial-property-loans', 'personal-loans'],
  },
  {
    slug: 'property-purchase-loans',
    name: 'Property Purchase Loans',
    enquiryName: 'Property Purchase Loan',
    icon: 'key',
    tagline: 'Finance a plot, house or flat you have already picked out.',
    summary:
      'Funding to buy residential property or a plot, including resale property, with the documentation checked before you commit.',
    intro:
      'Found the property and need finance to close the deal? Property purchase loans cover ready homes, resale flats and, with many lenders, residential plots. We help you understand eligibility early so you can negotiate with confidence.',
    what: [
      'A loan to purchase residential property such as a house, flat or residential plot, secured by the property being bought.',
      'Plot loans usually have different loan-to-value limits and conditions from home loans, and may require construction within a set period.',
      'Resale property purchases need careful title and approval checks, which the lender carries out before disbursal.',
    ],
    whoCanApply: [
      'Salaried and self-employed individuals buying property',
      'Joint buyers applying together as co-applicants',
    ],
    eligibility: [
      'Income sufficient for the EMI on the required amount',
      'Property with clear title and valid approvals',
      'Own contribution available for the portion not financed',
      'Satisfactory credit history',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED, { group: 'Purchase documents', items: ['Sale agreement / agreement to sell', 'Title documents of the seller and parent documents', 'Encumbrance certificate', 'Approved plan / layout approval', 'Receipts of advance paid to the seller'] }],
    benefits: [
      { title: 'Know your budget early', text: 'Assess eligibility before you sign the agreement.' },
      { title: 'Lender’s legal check', text: 'The lender’s legal and technical verification adds a layer of due diligence.' },
      { title: 'Plots and resale covered', text: 'Options beyond new projects, subject to lender policy.' },
      { title: 'Panel comparison', text: 'Different lenders treat plots and resale differently; we know who fits.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Whether the property is a plot, resale or new home'],
    faqs: [
      { q: 'Can I get a loan for a plot?', a: 'Many lenders offer plot loans, often with lower loan-to-value limits than home loans and conditions about construction. Location and approvals matter.' },
      { q: 'Should I pay a large advance before the loan is sanctioned?', a: 'It is safer to check eligibility and the property’s legal standing first. Talk to us before committing large amounts.' },
    ],
    calculatorSlug: 'home-loan-emi-calculator',
    related: ['home-loans', 'construction-loans', 'mortgage-loans'],
  },
  {
    slug: 'balance-transfer',
    name: 'Balance Transfer',
    enquiryName: 'Balance Transfer',
    icon: 'repeat',
    tagline: 'Move your existing loan to a lender with better terms.',
    summary:
      'Transfer your outstanding home loan or LAP to another lender offering better terms, and optionally add a top-up.',
    intro:
      'If your current loan rate is higher than what other lenders offer for your profile, a balance transfer can reduce your EMI or total interest. We help you check whether the savings outweigh the switching costs before you move.',
    what: [
      'A balance transfer moves the outstanding principal of an existing loan to a new lender, which pays off the old lender.',
      'You then repay the new lender on its terms. Many lenders also offer an additional top-up loan at the time of transfer.',
      'It is most useful early in the loan tenure, when a larger share of the EMI goes towards interest.',
    ],
    whoCanApply: [
      'Existing home loan or LAP borrowers with a good repayment track record',
      'Borrowers whose current rate is noticeably higher than market offers for their profile',
    ],
    eligibility: [
      'Regular EMI repayment history on the existing loan (lenders often look at the last 12 months)',
      'Good credit score',
      'Property and documents acceptable to the new lender',
      'Sufficient remaining tenure for the transfer to be worthwhile',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED, { group: 'Existing loan documents', items: ['Sanction letter of the existing loan', 'Loan account statement / repayment track', 'List of documents held by the current lender', 'Foreclosure / outstanding letter from the current lender'] }],
    benefits: [
      { title: 'Lower EMI or interest', text: 'A better rate can cut monthly outgo or total interest.' },
      { title: 'Top-up option', text: 'Many lenders add extra funds at the time of transfer.' },
      { title: 'Honest comparison', text: 'We factor in processing fees and charges, not just the rate.' },
      { title: 'Paperwork handled', text: 'We coordinate between old and new lenders to keep things moving.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Repayment record on your current loan', 'Remaining tenure and outstanding amount'],
    faqs: [
      { q: 'When does a balance transfer make sense?', a: 'When the rate difference is meaningful and enough tenure remains. Our Balance Transfer Savings Calculator compares interest saved against switching costs.' },
      { q: 'What costs are involved?', a: 'Typically processing fees, legal and valuation charges, and stamp duty on the new mortgage where applicable. The current lender may also have charges.' },
    ],
    calculatorSlug: 'balance-transfer-savings-calculator',
    related: ['home-loan-top-up', 'home-loans', 'loan-against-property'],
  },
  {
    slug: 'home-loan-top-up',
    name: 'Home Loan Top-Up',
    enquiryName: 'Home Loan Top-Up',
    icon: 'trendingUp',
    tagline: 'Extra funds on your existing home loan.',
    summary:
      'An additional loan over your existing home loan for renovation, education, business or personal needs, often at rates close to home loan pricing.',
    intro:
      'A top-up loan builds on the repayment record of your existing home loan. It is often quicker and more economical than a fresh unsecured loan. We help you compare top-up options from your current lender and others on our panel.',
    what: [
      'A top-up loan is an additional amount sanctioned on an existing home loan, secured by the same property.',
      'It can be offered by your current lender, or by a new lender as part of a balance transfer.',
      'The total of the outstanding loan and top-up stays within the lender’s loan-to-value limit for the property.',
    ],
    whoCanApply: [
      'Existing home loan borrowers with a regular repayment track record',
      'Borrowers whose property value supports additional funding',
    ],
    eligibility: [
      'Minimum number of EMIs already paid on the existing loan (lender specific)',
      'Clean repayment history',
      'Income supporting the combined EMI',
      'Updated property valuation within limits',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED, { group: 'Existing loan', items: ['Existing home loan sanction letter', 'Loan account statement'] }],
    benefits: [
      { title: 'Competitive pricing', text: 'Often priced near home loan rates, below personal loans.' },
      { title: 'Minimal fresh paperwork', text: 'Lenders already hold your property documents in many cases.' },
      { title: 'Longer tenure', text: 'Usually aligned with the home loan tenure.' },
      { title: 'Flexible use', text: 'Renovation, education, medical or business needs, as allowed.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Repayment record on the existing home loan'],
    faqs: [
      { q: 'Can I get a top-up from a different lender?', a: 'Yes, usually by transferring the existing loan to the new lender along with a top-up.' },
      { q: 'Are tax benefits available on a top-up?', a: 'Tax treatment depends on how the funds are used and current tax law. Please consult a tax adviser.' },
    ],
    calculatorSlug: 'home-loan-emi-calculator',
    related: ['balance-transfer', 'home-loans', 'personal-loans'],
  },
  {
    slug: 'commercial-property-loans',
    name: 'Commercial Property Loans',
    enquiryName: 'Commercial Property Loan',
    icon: 'building2',
    tagline: 'Buy the shop, office or premises your business needs.',
    summary:
      'Finance to purchase commercial property such as shops, offices or business premises, for your own use or investment.',
    intro:
      'Owning your business premises can bring stability and save on rent. Commercial property loans are assessed differently from home loans, and we help you approach the lenders whose policies suit the property and your income.',
    what: [
      'A loan to buy commercial property such as shops, offices, showrooms or business premises.',
      'The property being purchased is mortgaged as security.',
      'Lenders generally apply more conservative loan-to-value limits and pricing than for residential property.',
    ],
    whoCanApply: [
      'Self-employed business owners and professionals',
      'Salaried individuals buying commercial property for investment',
      'Firms and companies (subject to lender policy)',
    ],
    eligibility: [
      'Income or business cash flow supporting the EMI',
      'Property with clear title and commercial approvals',
      'Own contribution towards the purchase',
      'Good credit history',
    ],
    documents: [KYC, SELF_EMPLOYED, SALARIED, PROPERTY],
    benefits: [
      { title: 'Own your premises', text: 'Convert rent into an asset for your business.' },
      { title: 'Structured repayment', text: 'Tenure aligned to your business cash flow.' },
      { title: 'Panel expertise', text: 'Policies for commercial property vary widely; we know where to go.' },
      { title: 'End-to-end support', text: 'From eligibility to legal and technical verification.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Property location, usage and marketability'],
    faqs: [
      { q: 'Is the rate higher than a home loan?', a: 'Commercial property loans are usually priced higher than home loans because lenders view them as higher risk. Exact pricing depends on the lender.' },
      { q: 'Can I buy commercial property to rent out?', a: 'Yes, many lenders finance investment purchases. Expected rental income may or may not be considered in eligibility depending on lender policy.' },
    ],
    calculatorSlug: 'mortgage-loan-emi-calculator',
    related: ['loan-against-property', 'business-loans', 'mortgage-loans'],
  },
  {
    slug: 'construction-loans',
    name: 'Construction Loans',
    enquiryName: 'Construction Loan',
    icon: 'hardHat',
    tagline: 'Build your home on land you own, funded in stages.',
    summary:
      'Finance to construct a house on your own plot, released in stages as construction progresses.',
    intro:
      'Building your own home gives you control over design and quality. Construction loans release money in stages linked to progress, so planning the estimate and approvals correctly is important. We help you get the file right from the start.',
    what: [
      'A home loan to construct a residential house on a plot you already own.',
      'Disbursement is made in instalments as construction reaches defined stages, verified by the lender.',
      'During construction you may pay only interest on the amount disbursed (pre-EMI), or start full EMIs, depending on the option chosen.',
    ],
    whoCanApply: [
      'Plot owners planning to build a home',
      'Salaried and self-employed individuals',
      'Existing home owners rebuilding or adding floors (subject to lender policy)',
    ],
    eligibility: [
      'Clear title to the plot in the applicant’s name',
      'Approved building plan from the local authority',
      'Construction cost estimate from an engineer or architect',
      'Income supporting the EMI and good credit history',
    ],
    documents: [KYC, SALARIED, SELF_EMPLOYED, { group: 'Construction documents', items: ['Plot title deed and encumbrance certificate', 'Approved building plan and permit', 'Detailed construction estimate', 'Patta and latest tax receipt'] }],
    benefits: [
      { title: 'Stage-wise disbursal', text: 'Pay interest only on what has been disbursed.' },
      { title: 'Build your way', text: 'Finance your own design on your own land.' },
      { title: 'Long tenure', text: 'Home-loan style tenures keep EMIs manageable.' },
      { title: 'File prepared right', text: 'We help assemble plans and estimates lenders expect.' },
    ],
    rateFactors: [...COMMON_RATE_FACTORS, 'Construction estimate and stage of completion'],
    faqs: [
      { q: 'Can I get a loan for plot plus construction together?', a: 'Many lenders offer a composite loan for buying a plot and constructing on it. Conditions apply on the construction timeline.' },
      { q: 'What is pre-EMI?', a: 'During construction you may pay only interest on the amount disbursed so far. Full EMIs begin after final disbursement. Some borrowers choose to start full EMIs immediately to reduce total interest.' },
    ],
    calculatorSlug: 'home-loan-emi-calculator',
    related: ['home-loans', 'property-purchase-loans', 'home-loan-top-up'],
  },
]

export const getLoan = (slug: string) => loans.find((l) => l.slug === slug)

/** Additional services from the original website that are not separate product pages. */
export const otherServices = [
  {
    title: 'Car loans',
    text: 'New or used vehicle financing arranged with a bank panel wide enough to cover most budgets and credit profiles.',
    audience: 'For new and used vehicle purchases.',
    enquiryName: 'Car Loan',
  },
  {
    title: 'Insurance & health insurance',
    text: 'Life and health cover arranged alongside your loan, so the protection is in place from day one, not added on later.',
    audience: 'For anyone taking a loan, or looking for standalone cover.',
    enquiryName: 'Insurance / Health Insurance',
  },
]
