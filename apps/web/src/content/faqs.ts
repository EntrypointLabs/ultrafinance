export interface Faq {
  question: string
  answer: string
}

export const FAQS: Faq[] = [
  {
    question: 'What does UltraFinance Platform do?',
    answer: 'It is infrastructure for financial assets. Your product calls one API for spot or perps on crypto, stocks, indices, commodities and forex, and we run the order books, routing, wallets, RPCs and venue connections behind it.',
  },
  {
    question: 'Do I need to run nodes, RPCs or wallets?',
    answer: "No. We manage all of it, so you don't need a trading engineer. Your team builds the frontend and calls the API.",
  },
  {
    question: 'Is UltraFinance Platform an exchange?',
    answer: 'No. It connects your product to perps and spot venues and routes each order to the cheapest one, fees included. Positions settle on the venue that filled them.',
  },
  {
    question: 'How do I get access?',
    answer: 'Open the UltraFinance app, go to Profile, then Developers. Sign up with your work email, name your organization, secure the account and you land in the dashboard in Test mode.',
  },
  {
    question: 'What is the difference between Test and Live?',
    answer: 'Test uses simulated order books and test keys, so no real funds move. Live routes the same calls to real venues with live keys. You switch with the Test and Live toggle in the sidebar.',
  },
  {
    question: 'Which assets can my users trade?',
    answer: 'Crypto, stocks, indices, commodities and forex, as spot or perps wherever a connected venue lists them. Your product uses the same endpoints for all of them.',
  },
  {
    question: 'Which venues are connected?',
    answer: 'Binance, OKX, Hyperliquid, Lighter, Variational and dYdX, with spot routes through Binance, Coinbase, Kraken, Hyperliquid, Uniswap and Jupiter.',
  },
  {
    question: 'Can AI agents trade through it?',
    answer: 'Yes. Agents connect to the MCP server over Streamable HTTP with OAuth or an agent key. Each agent has a sponsor and a daily limit, and anything above the limit waits for approval.',
  },
  {
    question: 'How do treasury approvals work?',
    answer: 'Withdrawals and rebalances show up under Waiting for Approval. Large moves need a second approver from a role that is allowed to approve them, such as Owner, Admin or Finance.',
  },
]
