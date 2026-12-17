/**
 * Knowledge-centre articles, kept as static content. The structure (slug, category,
 * sections) maps directly onto a future CMS or database table.
 */

export const ARTICLE_CATEGORIES = [
  'Home Loan Guides',
  'Mortgage Loan Guides',
  'Loan Eligibility',
  'Credit Score',
  'Documents',
  'Property Buying',
  'Financial Planning',
] as const

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number]

export interface ArticleSection {
  heading?: string
  paragraphs?: string[]
  list?: string[]
}

export interface Article {
  slug: string
  title: string
  category: ArticleCategory
  excerpt: string
  readMinutes: number
  sections: ArticleSection[]
  relatedLoan?: string
  relatedTool?: string
}

export const articles: Article[] = [
  {
    slug: 'first-time-home-buyer-guide',
    title: 'A first-time buyer’s guide to home loans',
    category: 'Home Loan Guides',
    excerpt: 'From checking your budget to final disbursal: the steps, the terms and the decisions that matter most when you take your first home loan.',
    readMinutes: 6,
    relatedLoan: 'home-loans',
    relatedTool: 'home-loan-emi-calculator',
    sections: [
      { paragraphs: ['Buying your first home is exciting, and the loan is usually the part that feels most unfamiliar. Understanding a few basics before you start will help you choose well and avoid delays.'] },
      { heading: '1. Work out a comfortable EMI first', paragraphs: ['Start from what you can repay each month, not from the property price. Many families aim to keep all EMIs together well within their monthly take-home income so that household expenses and savings are not squeezed.', 'Use an EMI calculator to see how loan amount, interest rate and tenure change the monthly figure.'] },
      { heading: '2. Plan your own contribution', paragraphs: ['Lenders finance only a portion of the property value. You will need to fund the rest, plus stamp duty, registration, and other costs such as legal fees and interiors.'] },
      { heading: '3. Check your credit report', paragraphs: ['Your credit score influences approval and pricing. Review your report, correct errors, and avoid applying for several loans or cards just before your home loan.'] },
      { heading: '4. Keep documents ready', list: ['KYC: PAN, Aadhaar / address proof, photographs', 'Income: salary slips and Form 16, or ITRs and financials if self-employed', 'Bank statements for the last 6 months or more', 'Property documents: sale agreement, title chain, EC, approvals'] },
      { heading: '5. Understand the process', paragraphs: ['After application, the lender appraises your income and credit, then carries out legal and technical verification of the property. Once sanctioned, the loan is disbursed to the seller or builder as per the agreement.'] },
      { heading: 'How we help', paragraphs: ['Perumal Associates compares your case across our panel of banks, housing finance companies and NBFCs, helps prepare your file, and follows up until disbursal.'] },
    ],
  },
  {
    slug: 'fixed-vs-floating-interest-rates',
    title: 'Fixed vs floating interest rates: what is the difference?',
    category: 'Home Loan Guides',
    excerpt: 'How fixed and floating rates work, why most home loans in India are floating, and what to consider before choosing.',
    readMinutes: 4,
    relatedTool: 'interest-rate-calculator',
    sections: [
      { heading: 'Floating rates', paragraphs: ['A floating rate moves with the lender’s benchmark, which for many bank loans is linked to an external benchmark such as the repo rate. When the benchmark changes, your rate is reset after a set interval, which changes your EMI or tenure.'] },
      { heading: 'Fixed rates', paragraphs: ['A fixed rate stays the same for a defined period, giving predictable EMIs. Fixed rates are often priced higher than floating rates, and many “fixed” home loans are fixed only for the first few years.'] },
      { heading: 'Things to check', list: ['Which benchmark the rate is linked to, and the reset frequency', 'Whether the lender changes your tenure or EMI when rates move', 'Charges for switching between fixed and floating', 'Prepayment terms for each option'] },
      { heading: 'Bottom line', paragraphs: ['There is no universally better option. It depends on your risk comfort, loan tenure and how rates are expected to move. Read the sanction letter carefully before accepting.'] },
    ],
  },
  {
    slug: 'loan-against-property-explained',
    title: 'Loan against property explained',
    category: 'Mortgage Loan Guides',
    excerpt: 'How loan against property works, how much you can borrow, and what lenders look for in the property and in you.',
    readMinutes: 5,
    relatedLoan: 'loan-against-property',
    relatedTool: 'loan-against-property-emi-calculator',
    sections: [
      { paragraphs: ['Loan against property (LAP) lets you raise funds by mortgaging a property you own, while you continue to use it. It is widely used by business owners for working capital and expansion, and by families for large expenses.'] },
      { heading: 'How much can you borrow?', paragraphs: ['Lenders sanction a percentage of the property’s market value as assessed by their valuer. The final amount is also limited by your income and existing obligations.'] },
      { heading: 'What lenders check', list: ['Clear, marketable title and approvals for the property', 'Your income or business cash flows, through ITRs and bank statements', 'Credit history of all applicants', 'Property type, location and condition'] },
      { heading: 'Points to keep in mind', paragraphs: ['Because the property is the security, missing EMIs can put it at risk. Borrow an amount whose EMI you can comfortably sustain, and understand all fees before signing.'] },
    ],
  },
  {
    slug: 'how-lenders-assess-loan-eligibility',
    title: 'How lenders assess your loan eligibility',
    category: 'Loan Eligibility',
    excerpt: 'Income, FOIR, age, credit score and property: the main factors lenders use, and practical ways to improve your eligibility.',
    readMinutes: 5,
    relatedTool: 'loan-eligibility-calculator',
    sections: [
      { heading: 'Income and FOIR', paragraphs: ['Lenders work out how much of your monthly income can go towards EMIs. This is the Fixed Obligations to Income Ratio (FOIR). Existing EMIs reduce the room left for a new loan.'] },
      { heading: 'Age and tenure', paragraphs: ['Your age determines the maximum tenure, because most lenders want the loan repaid before a certain age. A longer tenure lowers the EMI and can increase eligibility.'] },
      { heading: 'Credit score', paragraphs: ['A strong credit history improves approval chances and can help you access better terms.'] },
      { heading: 'Ways to improve eligibility', list: ['Add an earning co-applicant', 'Close small outstanding loans or credit card dues before applying', 'Choose a longer tenure if the EMI is the constraint', 'Show all regular income, such as rental income, with proper documents', 'Keep a clean repayment record on existing loans'] },
    ],
  },
  {
    slug: 'understanding-your-credit-score',
    title: 'Understanding your credit score',
    category: 'Credit Score',
    excerpt: 'What your credit score is, what affects it, and simple habits that help keep it healthy before you apply for a loan.',
    readMinutes: 5,
    sections: [
      { paragraphs: ['A credit score is a number generated by credit bureaus from your borrowing and repayment history. Lenders use it as one input to judge how reliably you repay.'] },
      { heading: 'What affects your score', list: ['Paying EMIs and credit card bills on time', 'How much of your credit card limit you use', 'Length of your credit history', 'Mix of secured and unsecured credit', 'Number of recent loan or card applications'] },
      { heading: 'Habits that help', list: ['Set up auto-debit so you never miss a due date', 'Pay credit card bills in full where possible', 'Avoid applying for many loans in a short period', 'Check your credit report periodically and raise disputes for errors'] },
      { heading: 'Checking your report', paragraphs: ['You are entitled to check your credit report from the credit bureaus. Review it before applying for a major loan so there are no surprises.'] },
    ],
  },
  {
    slug: 'documents-checklist-for-loans',
    title: 'Documents checklist for home and mortgage loans',
    category: 'Documents',
    excerpt: 'A practical checklist of KYC, income and property documents that lenders commonly ask for, so you can prepare in advance.',
    readMinutes: 4,
    sections: [
      { paragraphs: ['Incomplete documents are one of the most common causes of delay. Exact requirements vary by lender, but the list below covers what is usually asked.'] },
      { heading: 'KYC', list: ['PAN card', 'Aadhaar card or other address proof', 'Passport-size photographs'] },
      { heading: 'Salaried applicants', list: ['Last 3 months’ salary slips', 'Last 6 months’ bank statements', 'Form 16 / ITR for 2 years'] },
      { heading: 'Self-employed applicants', list: ['ITR with computation for 2–3 years', 'Balance sheet and P&L', 'Business bank statements for 6–12 months', 'Business registration / GST proof'] },
      { heading: 'Property', list: ['Sale deed / title deed and parent documents', 'Encumbrance certificate', 'Patta, chitta and tax receipts', 'Approved plan and layout approval', 'Sale agreement (for purchase)'] },
    ],
  },
  {
    slug: 'property-buying-checklist-tamil-nadu',
    title: 'Property buying checklist: legal checks before you pay',
    category: 'Property Buying',
    excerpt: 'Key checks on title, encumbrance and approvals before you pay an advance on a house, flat or plot.',
    readMinutes: 6,
    relatedLoan: 'property-purchase-loans',
    relatedTool: 'stamp-duty-registration-calculator',
    sections: [
      { paragraphs: ['A property that is easy to finance is usually one with clean documents. These checks protect you and also make the lender’s verification smoother. Consider engaging an independent lawyer for a title opinion.'] },
      { heading: 'Title and ownership', list: ['Verify the seller’s title through the chain of documents', 'Check that patta and revenue records are in the seller’s name', 'Confirm all co-owners will sign the sale deed'] },
      { heading: 'Encumbrance', list: ['Obtain an encumbrance certificate covering a sufficiently long period', 'Ensure any existing loan on the property will be closed and the documents released'] },
      { heading: 'Approvals', list: ['Layout and building plan approval from the relevant authority', 'Completion or occupancy documents where applicable', 'For apartments, check the builder’s project approvals and registration under RERA where applicable'] },
      { heading: 'Costs beyond the price', paragraphs: ['Budget for stamp duty, registration fees, legal fees and other charges. Use our Stamp Duty and Registration Cost Estimator for an indicative figure, and verify the current rates with the registration department.'] },
    ],
  },
  {
    slug: 'choosing-the-right-loan-tenure',
    title: 'Choosing the right loan tenure',
    category: 'Financial Planning',
    excerpt: 'Short tenure or long tenure? How tenure affects EMI and total interest, and how prepayment gives you the best of both.',
    readMinutes: 4,
    relatedTool: 'loan-prepayment-calculator',
    sections: [
      { paragraphs: ['Tenure is one of the few loan terms you control. It changes both your monthly EMI and the total interest you pay over the life of the loan.'] },
      { heading: 'The trade-off', paragraphs: ['A longer tenure lowers the EMI but increases total interest. A shorter tenure raises the EMI but saves interest. Try both in the EMI calculator to see the difference.'] },
      { heading: 'A balanced approach', paragraphs: ['Many borrowers choose a tenure that keeps the EMI comfortable, then prepay whenever they have surplus funds such as bonuses. This keeps flexibility while reducing interest.'] },
      { heading: 'Plan for the unexpected', paragraphs: ['Keep an emergency fund and consider adequate life and health insurance, so your family is protected if income is interrupted.'] },
    ],
  },
  {
    slug: 'balance-transfer-when-does-it-make-sense',
    title: 'Home loan balance transfer: when does it make sense?',
    category: 'Financial Planning',
    excerpt: 'How to judge whether moving your loan to another lender will actually save money after fees and charges.',
    readMinutes: 4,
    relatedLoan: 'balance-transfer',
    relatedTool: 'balance-transfer-savings-calculator',
    sections: [
      { paragraphs: ['If your loan is priced higher than what lenders currently offer for your profile, a balance transfer can save significant interest. But switching has costs, so it is worth doing the maths.'] },
      { heading: 'Signs it may be worth it', list: ['A meaningful difference between your rate and offers available to you', 'A long remaining tenure, so savings accumulate', 'A good repayment record on your current loan'] },
      { heading: 'Costs to include', list: ['Processing fee of the new lender', 'Legal, valuation and documentation charges', 'Stamp duty on the new mortgage, where applicable'] },
      { heading: 'Ask your current lender too', paragraphs: ['Some lenders offer to reprice an existing loan for a fee. Compare that against a transfer before deciding.'] },
    ],
  },
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)
