# MCA Filing Intelligence

A frontend-only dashboard that turns MCA-style filing records into a concise financial and corporate overview. It includes annual financial charts, a filing timeline, rule-based review findings, and searchable filing details.

> **Sample data:** Tarangini Packaging Private Limited and all figures in the supplied dataset are fictional. Findings are based only on the available sample records and are not legal, accounting, or investment advice.

## Features

- Company overview with key financial metrics and a data-derived executive summary.
- Revenue, profit, and profit-margin charts across available financial years.
- Financial normalization to INR before comparison:
  - Rupees are kept as INR.
  - Lakhs are multiplied by 100,000.
  - Crores are multiplied by 10,000,000.
  - Missing or unknown units are not guessed.
- Revised accounts are used as the primary figures when explicitly marked; original records remain available for comparison.
- A chronological timeline with category filters. Equivalent duplicate records are consolidated into one event.
- Rule-based filing review for duplicate IDs, event chronology, missing account years, revisions, shareholder changes, and unusual revenue movements.
- Searchable and filterable filing records with full-record details and original JSON download.
- Responsive layout for desktop and mobile.

## Technology

- React and TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

All data is loaded locally in the browser. No backend, database, authentication, API key, or external data service is required.

## Run locally

Requirements: Node.js 18 or later and npm.

From the project root:

```bash
cd app
npm install
npm run dev
```

Open the local URL printed by Vite (usually <http://localhost:5173>).

## Build for production

Run these commands from the `app/` directory:

```bash
npm run build
npm run preview
```

The production output is written to `app/dist/`.

## Project structure

```text
.
├── .gitignore
├── README.md
├── filings.json                 # Supplied source dataset
└── app/
    ├── package.json
    ├── package-lock.json
    └── src/
        ├── App.tsx               # Dashboard and interactions
        ├── data/
        │   └── filings.json      # Dataset consumed by the app
        ├── types/
        │   └── filing.ts
        ├── utils/
        │   ├── anomalyDetection.ts
        │   ├── companyStory.ts
        │   └── financialUtils.ts
        └── index.css
```

## Data and analysis notes

- Financial comparisons use normalized INR values. The original filing records retain their source values and units.
- Annual growth compares each financial year to the previous available account year. A missing year in this dataset does not establish that a filing was missed with MCA.
- Explicitly revised accounts take precedence for charts and headline metrics; both original and revised filings remain accessible in the filing records.
- Duplicate source records are retained in the original dataset and record list. Equivalent records are counted once in analytics and consolidated in the timeline.
- Anomaly findings are rule-based prompts for verification. They do not establish fraud, non-compliance, or wrongdoing.

## Validation

Run the TypeScript check and production build with:

```bash
npm run build
```
