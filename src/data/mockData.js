export const outlets = ['Main Branch', 'Downtown Kiosk', 'Airport Outlet']

export const dashboardStats = [
  {
    label: 'Devices Sold',
    today: 14,
    monthly: 263,
    trend: '+8.5%',
  },
  {
    label: 'Rejection Rate',
    today: '4.1%',
    monthly: '5.3%',
    trend: '-1.2%',
  },
  {
    label: 'Payout Today',
    today: 9420,
    monthly: 188400,
    trend: '+4.7%',
    isCurrency: true,
  },
  {
    label: 'Pending Amount',
    today: 12880,
    monthly: 41050,
    trend: '-3.4%',
    isCurrency: true,
  },
]

export const recentTransactions = [
  {
    loanId: 'LN-90213',
    borrower: 'Ellen Banda',
    make: 'Samsung',
    model: 'A55',
    amount: 640,
    outlet: 'Main Branch',
    status: 'Approved',
    transactionDate: '2026-03-31',
  },
  {
    loanId: 'LN-90212',
    borrower: 'John Mbewe',
    make: 'Apple',
    model: 'iPhone 13',
    amount: 920,
    outlet: 'Downtown Kiosk',
    status: 'Pending',
    transactionDate: '2026-03-31',
  },
  {
    loanId: 'LN-90211',
    borrower: 'Agnes Chirwa',
    make: 'Tecno',
    model: 'Spark 30',
    amount: 410,
    outlet: 'Airport Outlet',
    status: 'Rejected',
    transactionDate: '2026-03-30',
  },
  {
    loanId: 'LN-90210',
    borrower: 'Peter Jere',
    make: 'Google',
    model: 'Pixel 8',
    amount: 700,
    outlet: 'Main Branch',
    status: 'Approved',
    transactionDate: '2026-03-30',
  },
  {
    loanId: 'LN-90209',
    borrower: 'Tadala Nkhoma',
    make: 'Xiaomi',
    model: 'Redmi Note 13',
    amount: 360,
    outlet: 'Main Branch',
    status: 'Approved',
    transactionDate: '2026-03-29',
  },
]

export const transactions = [
  ...recentTransactions,
  {
    loanId: 'LN-90208',
    borrower: 'Mike Mvula',
    make: 'Nokia',
    model: 'G42',
    amount: 280,
    outlet: 'Downtown Kiosk',
    status: 'Pending',
    transactionDate: '2026-03-28',
  },
  {
    loanId: 'LN-90207',
    borrower: 'Mary Phiri',
    make: 'Infinix',
    model: 'Note 40',
    amount: 450,
    outlet: 'Airport Outlet',
    status: 'Approved',
    transactionDate: '2026-03-27',
  },
]

export const devices = [
  {
    deviceId: 'DV-2001',
    make: 'Apple',
    model: 'iPhone 12',
    year: 2022,
    salePrice: 880,
    deviceStatus: 'Active',
    monthlyDeduction: 73,
    balance: 365,
    term: '12 months',
    eir: '17.5%',
  },
  {
    deviceId: 'DV-2002',
    make: 'Samsung',
    model: 'A35',
    year: 2024,
    salePrice: 530,
    deviceStatus: 'Active',
    monthlyDeduction: 44,
    balance: 220,
    term: '12 months',
    eir: '14.9%',
  },
  {
    deviceId: 'DV-2003',
    make: 'Tecno',
    model: 'Camon 30',
    year: 2024,
    salePrice: 340,
    deviceStatus: 'Settled',
    monthlyDeduction: 0,
    balance: 0,
    term: '10 months',
    eir: '12.2%',
  },
  {
    deviceId: 'DV-2004',
    make: 'Xiaomi',
    model: '13C',
    year: 2023,
    salePrice: 280,
    deviceStatus: 'Delinquent',
    monthlyDeduction: 23,
    balance: 161,
    term: '9 months',
    eir: '16.4%',
  },
]

export const borrowers = [
  { id: 'BR-1001', firstName: 'Ellen', lastName: 'Banda', phone: '+265 997 000 111' },
  { id: 'BR-1002', firstName: 'John', lastName: 'Mbewe', phone: '+265 997 000 222' },
  { id: 'BR-1003', firstName: 'Agnes', lastName: 'Chirwa', phone: '+265 997 000 333' },
]

export const salesTrend = [
  { label: 'Mon', value: 9 },
  { label: 'Tue', value: 11 },
  { label: 'Wed', value: 14 },
  { label: 'Thu', value: 13 },
  { label: 'Fri', value: 16 },
  { label: 'Sat', value: 15 },
  { label: 'Sun', value: 18 },
]

export const repaymentTrend = [
  { label: 'Mon', value: 4.2 },
  { label: 'Tue', value: 4.5 },
  { label: 'Wed', value: 4.9 },
  { label: 'Thu', value: 5.1 },
  { label: 'Fri', value: 5.6 },
  { label: 'Sat', value: 5.4 },
  { label: 'Sun', value: 5.9 },
]
