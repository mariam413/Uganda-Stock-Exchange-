import { AcademyLesson } from '../types';

export const INITIAL_LESSONS: AcademyLesson[] = [
  {
    id: 'lesson-use-intro',
    title: 'Introduction to Uganda Securities Exchange (USE)',
    subtitle: 'Learn how buying shares in top Ugandan companies works',
    category: 'BASICS',
    durationMinutes: 4,
    level: 'Beginner',
    icon: 'Building2',
    sections: [
      {
        heading: 'What is the Uganda Securities Exchange?',
        body: 'The Uganda Securities Exchange (USE) is Uganda’s premier stock market, located in Kampala. It allows everyday citizens to buy fraction ownership (shares) in publicly listed companies like MTN Uganda, Stanbic Bank, Airtel Uganda, Umeme, and British American Tobacco.',
        highlightTip: 'Buying a share means you become a part-owner of that company and earn a proportion of its profits!',
      },
      {
        heading: 'What is an SCD Account?',
        body: 'Before trading on the USE, investors open an SCD (Securities Central Depository) account. Your SCD account acts like an electronic vault storing all your stock certificates safely without physical paper.',
        highlightTip: 'Your USE app links directly to your digital SCD account for fast instant trading via Mobile Money.',
      },
      {
        heading: 'Why Invest in Ugandan Equities?',
        body: 'Investing in USE listed companies offers two major rewards: 1) Capital Appreciation (when the stock price rises over time) and 2) Dividend Cash Payouts directly into your Mobile Money wallet.',
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'What does buying a share in MTN Uganda mean?',
        options: [
          'You become a partial owner of MTN Uganda',
          'You are lending money to the government',
          'You are buying airtime',
          'You are taking out a bank loan'
        ],
        correctOptionIndex: 0,
        explanation: 'Buying a share makes you a part-owner of the company, giving you rights to future profit distributions (dividends).',
      },
      {
        id: 'q1-2',
        question: 'What is an SCD Account used for on the USE?',
        options: [
          'Storing cash for shopping',
          'Holding electronic stock shares securely',
          'Paying electricity bills',
          'Applying for passport clearance'
        ],
        correctOptionIndex: 1,
        explanation: 'SCD (Securities Central Depository) accounts store your digital stock holdings securely.',
      },
      {
        id: 'q1-3',
        question: 'What are the two main ways investors make money from USE stocks?',
        options: [
          'Fixed monthly salaries and bonus airtime',
          'Stock price appreciation and cash dividend payouts',
          'Interest rates and fuel vouchers',
          'Tax refunds and lottery tickets'
        ],
        correctOptionIndex: 1,
        explanation: 'Stock investors earn through capital growth (price increase) and regular dividend payouts distributed by listed companies.',
      },
    ],
  },
  {
    id: 'lesson-momo-investing',
    title: 'Mobile Money Stock Buying & Wallet Integration',
    subtitle: 'How MTN MoMo and Airtel Money simplified stock trading',
    category: 'MOBILE_MONEY',
    durationMinutes: 3,
    level: 'Beginner',
    icon: 'Smartphone',
    sections: [
      {
        heading: 'Investing from Any Phone in Uganda',
        body: 'In the past, buying shares required filling out paper forms at broker offices in Kampala. Today, with MTN MoMo (*165#) and Airtel Money (*185#) integration, Ugandans can invest as low as UGX 5,000 directly from their phone.',
        highlightTip: 'You can deposit funds into your USE trading wallet instantly with zero paperwork!',
      },
      {
        heading: 'How Cash Deposits Work',
        body: 'When you initiate a Mobile Money deposit in this app, a prompt sends a request to your MTN or Airtel SIM. Once you enter your secret MoMo PIN, cash is credited instantly to your trading balance.',
      },
      {
        heading: 'Cashing Out Dividends to Mobile Money',
        body: 'When companies like Stanbic Bank or MTN declare dividends, the payout can automatically land in your app wallet or be sent straight to your registered mobile money phone number.',
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'What is the minimum requirement to trade USE stocks using Mobile Money?',
        options: [
          'A corporate bank balance over UGX 50 Million',
          'A registered MTN or Airtel phone line with Mobile Money enabled',
          'A physical visit to the Kampala Stock Exchange tower',
          'A US passport'
        ],
        correctOptionIndex: 1,
        explanation: 'Anyone with an active MTN or Airtel Mobile Money account can deposit UGX and start buying USE shares immediately.',
      },
      {
        id: 'q2-2',
        question: 'Where do dividend payouts go when distributed to retail mobile money investors?',
        options: [
          'They are mailed as physical paper cheques',
          'Directly into your app wallet or registered Mobile Money phone number',
          'Converted automatically into SIM airtime',
          'Held indefinitely by the Bank of Uganda'
        ],
        correctOptionIndex: 1,
        explanation: 'Modern USE integration allows dividend cash payouts to be paid directly into mobile wallets.',
      },
    ],
  },
  {
    id: 'lesson-dividends-tax',
    title: 'Understanding Dividends & Withholding Tax in Uganda',
    subtitle: 'Maximize passive income from high-yield dividend stocks',
    category: 'DIVIDENDS',
    durationMinutes: 5,
    level: 'Intermediate',
    icon: 'Coins',
    sections: [
      {
        heading: 'What is Dividend Yield?',
        body: 'Dividend Yield is the annual dividend payout divided by the current stock price, expressed as a percentage. For example, if a stock costs UGX 100 and pays UGX 10 per share annually in dividends, its dividend yield is 10%.',
        highlightTip: 'MTN Uganda and Stanbic Bank Uganda are famous for offering solid dividend yields often exceeding 8-11% per year!',
      },
      {
        heading: 'Interim vs. Final Dividends',
        body: 'Companies often pay dividends twice a year: an Interim Dividend (half-year payout around September) and a Final Dividend (annual payout around June after AGM approval).',
      },
      {
        heading: 'Uganda Dividend Withholding Tax Rules',
        body: 'Under Uganda Revenue Authority (URA) tax laws, dividends paid by USE listed companies to Ugandan resident individuals are subject to a 15% Withholding Tax (WHT). East African Community (EAC) residents pay 10%. This tax is deducted automatically before payouts reach your wallet.',
        highlightTip: 'Because WHT is deducted at source, you do not need to file manual tax reports for your USE stock dividend income!',
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'If you own 1,000 shares of MTNU and they declare a gross dividend of UGX 10 per share, what is the gross payout before tax?',
        options: [
          'UGX 1,000',
          'UGX 10,000',
          'UGX 100,000',
          'UGX 500'
        ],
        correctOptionIndex: 1,
        explanation: 'Gross payout = 1,000 shares * UGX 10 = UGX 10,000.',
      },
      {
        id: 'q3-2',
        question: 'What is the standard Withholding Tax (WHT) rate deducted by URA on dividend payouts for Ugandan residents?',
        options: [
          '0%',
          '5%',
          '15%',
          '30%'
        ],
        correctOptionIndex: 2,
        explanation: 'Under Ugandan tax rules, resident dividend payouts on USE equities incur a 15% withholding tax at source.',
      },
      {
        id: 'q3-3',
        question: 'What is an "Interim Dividend"?',
        options: [
          'A dividend paid in emergency situations only',
          'A mid-year dividend payout declared before full-year audited results',
          'A dividend paid exclusively in foreign dollars',
          'A penalty fee charged to buyers'
        ],
        correctOptionIndex: 1,
        explanation: 'Interim dividends are distributed halfway through the financial year based on half-year performance.',
      },
    ],
  },
  {
    id: 'lesson-tbills-bonds',
    title: 'Treasury Bills & Government Bonds vs. USE Equities',
    subtitle: 'Balance risk-free Bank of Uganda yields with high-growth stocks',
    category: 'EQUITIES_VS_BONDS',
    durationMinutes: 6,
    level: 'Intermediate',
    icon: 'Scale',
    sections: [
      {
        heading: 'What are Bank of Uganda Treasury Bills?',
        body: 'Treasury Bills (T-Bills) are short-term debt instruments issued by the Bank of Uganda (BOU) on behalf of the government with maturities of 91 days, 182 days, and 364 days. They are backed by the sovereign government, making them virtually risk-free.',
      },
      {
        heading: 'What are Treasury Bonds?',
        body: 'Treasury Bonds are long-term government securities with maturities ranging from 2 years up to 20 years, paying a fixed coupon interest rate twice a year.',
      },
      {
        heading: 'Comparing Equities vs Government Bonds',
        body: 'Government bonds offer guaranteed fixed returns (e.g. 13-16% p.a.) with zero risk of capital loss if held to maturity. Stock equities offer variable dividends and capital growth potential, but can fluctuate in price.',
        highlightTip: 'A balanced wealth strategy in Uganda often allocates 60% to high-dividend USE equities and 40% to BOU Treasury Bonds for stability!',
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'Which institution issues Treasury Bills and Bonds in Uganda?',
        options: [
          'Kampala Capital City Authority (KCCA)',
          'Bank of Uganda (BOU) on behalf of Government',
          'Uganda Revenue Authority (URA)',
          'Uganda Clays Ltd'
        ],
        correctOptionIndex: 1,
        explanation: 'Bank of Uganda conducts auctions for Treasury Bills and Treasury Bonds to fund government expenditures.',
      },
      {
        id: 'q4-2',
        question: 'What is the maximum maturity duration of a Treasury Bill in Uganda?',
        options: [
          '30 days',
          '364 days (1 year)',
          '5 years',
          '20 years'
        ],
        correctOptionIndex: 1,
        explanation: 'Treasury Bills are short-term instruments with max tenure of 364 days. Instruments above 1 year are Treasury Bonds.',
      },
    ],
  },
  {
    id: 'lesson-risk-diversification',
    title: 'Portfolio Diversification & Managing Uganda Inflation Risk',
    subtitle: 'Protect your wealth against inflation and sector downturns',
    category: 'RISK_MANAGEMENT',
    durationMinutes: 5,
    level: 'Advanced',
    icon: 'ShieldCheck',
    sections: [
      {
        heading: 'Understanding Inflation in Uganda',
        body: 'Inflation reduces the purchasing power of cash kept under a mattress or in non-interest savings accounts. In Uganda, average inflation typically ranges between 4% and 8% annually.',
        highlightTip: 'If your money earns less than inflation, you are effectively losing wealth every single year!',
      },
      {
        heading: 'The Power of Sector Diversification',
        body: 'Do not put all your eggs in one basket! Spread your capital across different USE sectors: 1) Telecommunications (MTNU, AIRTEL), 2) Banking & Finance (SBU, BOBU, DFCU), 3) Utilities & Power (UMEME), and 4) Consumer Manufacturing (BATU, UCL).',
      },
      {
        heading: 'Dollar Exchange Rate (UGX/USD) Considerations',
        body: 'Some companies on the USE have cross-border operations in Kenya or price equipment in USD. Holding high-yield dividend stocks helps hedge against local currency depreciation.',
      },
    ],
    quiz: [
      {
        id: 'q5-1',
        question: 'Why is holding cash in a zero-interest account risky over 5 years in Uganda?',
        options: [
          'Because the bank will close down',
          'Because inflation erodes purchasing power over time',
          'Because cash expires after 2 years',
          'Because mobile phones replace paper money'
        ],
        correctOptionIndex: 1,
        explanation: 'Inflation causes prices of goods & services to rise, reducing the real value of stagnant cash.',
      },
      {
        id: 'q5-2',
        question: 'What is the main objective of sector diversification on the USE?',
        options: [
          'To ensure you pay more broker fees',
          'To spread risk so a decline in one industry does not destroy your entire investment',
          'To double your tax payments',
          'To qualify for a commercial banking license'
        ],
        correctOptionIndex: 1,
        explanation: 'Diversifying across telecom, banking, and utilities ensures overall portfolio stability during market shifts.',
      },
    ],
  },
];
