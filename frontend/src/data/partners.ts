/** Lender panel, exactly as listed on the original website. */
export const partnerGroups = [
  {
    title: 'Banks',
    items: [
      'Federal Bank', 'IDBI Bank', 'South Indian Bank', 'DCB Bank', 'Punjab National Bank', 'Karnataka Bank',
      'Karur Vysya Bank', 'Yes Bank', 'ICICI Bank', 'Union Bank of India', 'Indian Bank', 'Bank of Baroda',
      'Bank of Maharashtra', 'Kotak Mahindra Bank',
    ],
  },
  {
    title: 'Housing finance companies',
    items: [
      'LIC Housing Finance', 'Aadhar Housing Finance', 'PNB Housing Finance', 'Fedbank Financial Services',
      'Bajaj Housing Finance', 'Sundaram Home Finance', 'Vastu Housing Finance', 'IKF Home Finance',
      'GIC Housing Finance', 'Hinduja Housing Finance', 'Repco Home Finance', 'ICICI Home Finance',
    ],
  },
  {
    title: 'NBFCs & other finance partners',
    items: [
      'Mahindra Home Finance', 'Piramal Finance', 'Axis Finance', 'Truhome Finance', 'Manappuram Finance',
      'Bajaj Finserv', 'Godrej Capital', 'Tata Capital', 'Aditya Birla Capital', 'Orange Retail Finance',
    ],
  },
] as const

export const PARTNER_COUNT = partnerGroups.reduce((n, g) => n + g.items.length, 0)
