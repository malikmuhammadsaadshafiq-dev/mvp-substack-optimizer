<div align="center">

# SubStack Optimizer

**SaaS subscription management platform calculating license utilization rates and identifying wasted software spend.**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![Prisma](https://img.shields.io/badge/Prisma-333?style=flat-square) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-333?style=flat-square) ![Stripe API](https://img.shields.io/badge/Stripe%20API-333?style=flat-square) ![Zapier integrations](https://img.shields.io/badge/Zapier%20integrations-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-SaaS%20Platform-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Companies waste thousands annually on SaaS licenses that employees rarely use due to lack of visibility into actual login activity versus purchased seats.

## Who Is This For?

CFOs, IT asset managers, and procurement teams


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Add and edit software subscriptions with license counts, costs, and renewal dates**
- **Submit weekly utilization surveys or import SSO login data automatically**
- **Track seat usage rates and feature adoption across departments**
- **Calculate wasted spend percentage and potential savings based on actual usage**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| Prisma | Core dependency |
| PostgreSQL | Core dependency |
| Stripe API | Core dependency |
| Zapier integrations | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-substack-optimizer.git
cd mvp-substack-optimizer
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Add and edit software subscriptions with license counts, costs, and renewal dates**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Submit weekly utilization surveys or import SSO login data automatically**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Track seat usage rates and feature adoption across departments**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
