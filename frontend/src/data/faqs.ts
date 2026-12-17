import type { QA } from './loans'

export interface FaqCategory {
  id: string
  title: string
  items: QA[]
}

export const faqCategories: FaqCategory[] = [
  {
    id: 'home-loans',
    title: 'Home Loans',
    items: [
      { q: 'What types of home loans can you help with?', a: 'Purchase of a new or resale home, construction on your own plot, plot-plus-construction, extension or improvement, balance transfer and top-up loans.' },
      { q: 'Will I speak to the person handling my file?', a: 'Yes. We are based in Hosur and reachable by phone or WhatsApp. There is no call-centre queue.' },
      { q: 'Which lender will my file go to?', a: 'We compare your profile against our panel of banks, housing finance companies and NBFCs and recommend the lenders most suited to your case on eligibility, turnaround and terms.' },
      { q: 'How long does a home loan take?', a: 'It depends on the lender and how complete the documents are. Property legal and technical verification is usually the longest step.' },
    ],
  },
  {
    id: 'mortgage-loans',
    title: 'Mortgage Loans',
    items: [
      { q: 'What property can be mortgaged?', a: 'Residential and commercial property with clear title is commonly accepted. Some lenders accept industrial property or certain plots. Policies vary.' },
      { q: 'How much can I borrow against my property?', a: 'Lenders lend a percentage of the market value, and the amount is also limited by your income and repayment capacity.' },
      { q: 'Can I use the money for my business?', a: 'Yes, business use is a common purpose for mortgage loans and LAP, subject to lender policy.' },
    ],
  },
  {
    id: 'personal-loans',
    title: 'Personal Loans',
    items: [
      { q: 'Do I need collateral for a personal loan?', a: 'No. Personal loans are unsecured and are assessed mainly on income and credit history.' },
      { q: 'What is the usual tenure?', a: 'Commonly between 1 and 5 years, depending on the lender.' },
      { q: 'Can self-employed people get personal loans?', a: 'Yes, with proof of stable income such as ITRs and bank statements.' },
    ],
  },
  {
    id: 'business-loans',
    title: 'Business Loans',
    items: [
      { q: 'What business loans do you arrange?', a: 'Working capital, expansion funding, equipment purchase and secured funding against property, for shops, traders and small businesses.' },
      { q: 'How many years in business do I need?', a: 'Many lenders look for 2–3 years of business vintage, but this varies by lender and product.' },
      { q: 'Do I need GST registration?', a: 'Not always, but GST returns help demonstrate turnover and strengthen the application.' },
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility',
    items: [
      { q: 'How do lenders decide my eligibility?', a: 'They look at income, existing EMIs, age, employment or business stability, credit score and, for secured loans, the property’s value and title.' },
      { q: 'What is FOIR?', a: 'Fixed Obligations to Income Ratio: the share of your monthly income that goes towards all EMIs, including the new one. Lenders cap it at a level set by their policy.' },
      { q: 'Can a co-applicant increase my eligibility?', a: 'Yes. Adding an earning co-applicant, such as a spouse, combines incomes for assessment.' },
      { q: 'Does my credit score matter?', a: 'Yes. A higher score generally improves approval chances and may help you get better terms.' },
    ],
  },
  {
    id: 'documents',
    title: 'Documents',
    items: [
      { q: 'What basic documents are needed?', a: 'PAN, Aadhaar or other address proof, photographs, income proof (salary slips or ITRs), and bank statements. Secured loans also need property documents.' },
      { q: 'Which property documents do lenders check?', a: 'Title deed and parent documents, encumbrance certificate, patta, tax receipts and approved plans, among others.' },
      { q: 'Can you help me prepare documents?', a: 'Yes. Helping you prepare the file correctly the first time is a core part of what we do.' },
    ],
  },
  {
    id: 'emi-repayment',
    title: 'EMI and Repayment',
    items: [
      { q: 'How is EMI calculated?', a: 'EMI = P × R × (1+R)^N / ((1+R)^N − 1), where P is the principal, R the monthly interest rate and N the number of months. Try our EMI calculators.' },
      { q: 'Should I choose a longer tenure?', a: 'A longer tenure lowers the EMI but increases total interest paid. Choose an EMI you can comfortably sustain.' },
      { q: 'Does prepayment save money?', a: 'Yes. Prepaying reduces the outstanding principal and therefore future interest. Check your loan terms for any charges.' },
      { q: 'What happens if I miss an EMI?', a: 'Lenders may levy charges and it can affect your credit score. Contact your lender early if you anticipate difficulty.' },
    ],
  },
]
