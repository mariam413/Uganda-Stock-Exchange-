import { NewsArticle } from '../types';

export const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'MTN Uganda Declares UGX 15.6 Per Share Interim Dividend for Q2',
    source: 'Kampala Financial Times',
    publishedAt: '2 hours ago',
    category: 'DIVIDENDS',
    readTime: '3 min read',
    relatedSymbol: 'MTNU',
    summarySnippet: 'MTN Uganda announced impressive Q2 financial performance with fintech (MTN MoMo) revenue surging 22%, prompting a dividend payout of UGX 15.6 per share.',
    fullContent: `MTN Uganda Limited (USE: MTNU) has officially announced its financial results for the second quarter, delivering solid growth across mobile money, data services, and enterprise solutions.

Key Financial Highlights:
- Total Service Revenue grew by 18.4% year-on-year to UGX 1.42 Trillion.
- Mobile Money (MoMo) active subscribers reached 12.8 Million users, driving a 22.1% boost in fintech revenue.
- The Board of Directors approved an Interim Dividend of UGX 15.6 per share to be paid directly to registered shareholders' Mobile Money accounts or bank accounts by September 20.

CEO Statement:
"Our continuous investment in 5G infrastructure and digital financial inclusion through MTN MoMo continues to deliver strong shareholder value while powering Uganda’s economic transformation," stated the Managing Director.

Market Implications for Investors:
The declaration of UGX 15.6 per share yields a lucrative payout for retail investors. Withholding tax of 15% will be automatically deducted at source for Ugandan resident individuals. Shareholders holding MTNU stock before the book closure date will qualify for the payout.`,
    aiSummary: {
      summary: 'MTN Uganda released strong Q2 earnings backed by a 22% surge in Mobile Money revenue and declared an interim cash dividend of UGX 15.6 per share.',
      keyTakeaways: [
        'Interim dividend of UGX 15.6 per share will be paid to shareholders on record.',
        'Fintech (MTN MoMo) remains the main revenue driver with 12.8M active subscribers.',
        'Local Ugandan retail investors will receive net payout after 15% withholding tax deduction.'
      ],
      marketImpact: 'POSITIVE',
      simplifiedExplanation: 'MTN Uganda made great profits from Mobile Money and is sharing those profits with anyone who owns MTNU shares on the Uganda stock exchange!',
    },
  },
  {
    id: 'news-2',
    title: 'Bank of Uganda Maintains Central Bank Rate (CBR) at 10.25% Amid Inflation Stability',
    source: 'Uganda Business Daily',
    publishedAt: '5 hours ago',
    category: 'ECONOMY',
    readTime: '4 min read',
    summarySnippet: 'The Bank of Uganda Monetary Policy Committee voted to keep the benchmark CBR steady at 10.25% as annual headline inflation settled within target at 3.9%.',
    fullContent: `The Bank of Uganda (BOU) has kept its Central Bank Rate (CBR) unchanged at 10.25% during its latest Monetary Policy Committee meeting in Kampala.

Central Bank Assessment:
Governor Michael Atingi-Ego highlighted that consumer price inflation in Uganda has remained contained around 3.9%, well within the government’s 5% medium-term target. Stable food prices and a resilient Shilling (UGX) supported the decision.

Impact on Commercial Banking Sector:
Maintaining the CBR at 10.25% provides stability for listed commercial banks on the Uganda Securities Exchange, including Stanbic Bank Uganda (SBU), Bank of Baroda (BOBU), and DFCU Ltd. Net interest margins are expected to stay robust while non-performing loans (NPLs) remain under tight control.

Government Bond & Stock Market Outlook:
Interest rates on 364-day Treasury Bills and 10-year Treasury Bonds are expected to stay attractive, maintaining healthy competition between government fixed-income paper and high-dividend USE banking equities.`,
    aiSummary: {
      summary: 'Bank of Uganda held interest rates at 10.25% due to stable 3.9% inflation, creating a favorable environment for listed commercial banks like Stanbic and Baroda.',
      keyTakeaways: [
        'Central Bank Rate stays at 10.25%, keeping interest rate environment stable.',
        'UGX inflation is controlled at 3.9%, preserving purchasing power.',
        'Listed commercial banks (SBU, BOBU, DFCU) benefit from steady interest margins.'
      ],
      marketImpact: 'POSITIVE',
      simplifiedExplanation: 'Uganda’s central bank is keeping interest rates stable because food and living costs are under control, which is great news for local banks and investors.',
    },
  },
  {
    id: 'news-3',
    title: 'Stanbic Bank Uganda Profits Rise 15% Powered by Agricultural & SME Credit',
    source: 'Kampala Economic Observer',
    publishedAt: '1 day ago',
    category: 'STOCKS',
    readTime: '3 min read',
    relatedSymbol: 'SBU',
    summarySnippet: 'Stanbic Bank Uganda (USE: SBU) posted a 15% increase in half-year net profits to UGX 210 Billion, supported by strong loan growth in coffee and tea farming sectors.',
    fullContent: `Stanbic Bank Uganda Limited, the largest bank on the Uganda Securities Exchange by assets and market capitalisation, announced half-year net profit growth of 15% to reach UGX 210 Billion.

Financial Highlights:
- Total Deposits expanded to UGX 6.8 Trillion.
- SME & Agricultural lending grew by 19.3%, driven by coffee exporters in Western & Central Uganda.
- Return on Equity (ROE) reached a strong 23.4%.

Chief Executive Insights:
"Our deliberate focus on financing Ugandan small businesses, green energy projects, and agricultural value chains has delivered sustained profitable growth while fostering economic resilience nationwide."

Dividend Expectations:
Analysts expect Stanbic Bank Uganda to maintain its attractive dividend payout ratio of over 60% of net earnings, solidifying SBU’s reputation as a cornerstone dividend stock for Ugandan retail portfolios.`,
    aiSummary: {
      summary: 'Stanbic Bank Uganda recorded UGX 210 Billion in H1 profits (+15%), driven by strong SME and coffee export loans, paving the way for strong dividend distributions.',
      keyTakeaways: [
        'H1 Net Profit reached UGX 210 Billion, up 15% year-on-year.',
        'Return on Equity stands high at 23.4%, demonstrating efficient capital management.',
        'SBU stock remains a top choice for dividend-focused Ugandan portfolios.'
      ],
      marketImpact: 'POSITIVE',
      simplifiedExplanation: 'Stanbic Bank earned bigger profits by lending to Ugandan coffee farmers and small businesses, meaning good payouts for Stanbic shareholders.',
    },
  },
  {
    id: 'news-4',
    title: 'Airtel Uganda Expands 5G Network to 25 Regional Towns Across Uganda',
    source: 'Tech & Telecom East Africa',
    publishedAt: '2 days ago',
    category: 'STOCKS',
    readTime: '3 min read',
    relatedSymbol: 'AIRTEL UGANDA',
    summarySnippet: 'Airtel Uganda has deployed over 500 new 5G sites in Gulu, Arua, Mbarara, Jinja, and Mbale, driving data traffic and mobile money usage.',
    fullContent: `Airtel Uganda Limited (USE: AIRTEL) has announced a major infrastructure rollout expanding high-speed 5G network coverage across 25 regional urban centers outside Kampala.

Operational Updates:
- Over 500 new telecom towers upgraded to 5G capability.
- Data usage per customer increased by 28% year-on-year.
- Airtel Money active wallet transactions grew by 17.5%.

Investor Considerations:
Capital expenditure on 5G infrastructure is expected to yield long-term subscriber retention and higher average revenue per user (ARPU). At a stock price around UGX 90, Airtel Uganda offers an attractive entry valuation for growth-oriented retail investors.`,
  },
  {
    id: 'news-5',
    title: 'CMA Uganda Introduces Instant 2-Minute Digital SCD Account Registration',
    source: 'USE Market Bulletin',
    publishedAt: '3 days ago',
    category: 'REGULATION',
    readTime: '2 min read',
    summarySnippet: 'Capital Markets Authority (CMA) Uganda has approved instant digital e-KYC for opening Securities Central Depository (SCD) accounts via smartphone apps.',
    fullContent: `In a landmark move to enhance financial inclusion, the Capital Markets Authority (CMA) of Uganda in partnership with the Uganda Securities Exchange has launched streamlined electronic Know-Your-Customer (e-KYC) rules.

Key Benefits for Citizens:
- Ugandans can now open an SCD account using their National ID (NIN) in under 2 minutes.
- Eliminates physical paperwork and broker office visits in Kampala.
- Enables direct integration with Mobile Money wallets for seamless buying and selling of USE equities.`,
  },
];
