## Q: 
filings(1).jsonCode

Hello, I need your help with an internship assignment. I have to build a web application that takes a company's MCA filing records and converts them into a simple business story. The idea is that a CA, lawyer or business owner should be able to open the page and understand the company's journey, financial performance and important events within a minute. I've attached the JSON file provided by the company. It contains the actual filing records of Tarangini Packaging Private Limited. I plan to use VS Code with GitHub Copilot Agent to build the application. I want to build a clean and premium looking financial dashboard with :Company overview and important financial metrics.Revenue and profit charts.A year-by-year company timeline.Detection of hidden problems and inconsistencies in the filings.A searchable filing records table.JSON download functionality.It should work on a phone as good as on laptop.I don't want to overcomplicate this with unnecessary backend development or other features that are not required. I want you to help me prepare a detailed, natural-language prompt that I can give directly to GitHub Copilot Agent in VS Code to build the complete project. Please think practically. We have limited time, so I want to build something that is genuinely impressive, functional and easy to explain in an interview.

## A: 
I have reviewed the JSON file. Before giving you the prompt, I want to point out something important: **this assignment is not just about displaying financial data. It's about converting raw corporate filings into meaningful business intelligence.**

That's what will make your project stand out in an internship evaluation.

Your JSON already contains some interesting situations that your application should detect:

*   Duplicate filing: `S1081` appears twice with identical information but different date formats.
    
*   Loan inconsistency: A loan repayment is recorded on 30 June 2019, whereas the loan registration is dated 20 January 2020.
    
*   Revised financial statements: FY 2021-22 has two account filings, with the later one marked as revised.
    
*   Mixed financial units: Financial data is provided in rupees, lakhs and crores.
    
*   Missing financial year: There is no accounts filing for FY 2020-21.
    
*   Unusual financial changes: Some revenue figures appear to change dramatically between financial years and need careful validation.
    

These are exactly the kinds of things that can make your dashboard more impressive than a normal CRUD application.

One important detail: the JSON explicitly says the company and figures are fictional. Your application should therefore treat them as sample assignment data, not verified real-world financial information.

# **1. Recommended technology stack**

I recommend keeping the architecture simple.

| 
Technology

 | 

Purpose

 |
| --- | --- |
| 

React + Vite

 | 

Frontend application

 |
| 

TypeScript

 | 

Safer data handling

 |
| 

Tailwind CSS

 | 

Styling and responsive design

 |
| 

Recharts

 | 

Financial charts

 |
| 

Lucide React

 | 

Icons

 |
| 

React Router

 | 

Navigation, if needed

 |

**No backend, database, authentication, or complicated API integrations.**

The JSON file should be the primary data source. All calculations, analytics and anomaly detection can happen in the frontend.

# **2. The complete GitHub Copilot Agent prompt**

Open VS Code, create a new empty project folder, open GitHub Copilot Chat, select **Agent mode**, and give it the following prompt.

I've written this as a project brief for an actual developer rather than a generic AI-generated instruction. It tells Copilot what to build, how to structure it, what to detect, and what not to overcomplicate.

Writing

# Project: MCA Filing Intelligence Dashboard

I want you to build a complete, professional-looking web application called **MCA Filing Intelligence**.

The purpose of this application is to convert raw MCA (Ministry of Corporate Affairs) filing records into a simple, meaningful business story.

Imagine that a CA, lawyer, investor, or business owner opens this application. Within approximately one minute, they should be able to understand:

*   What the company does from the available filing information.
    
*   How the company has performed financially over the years.
    
*   What important events have happened in its history.
    
*   Whether there are any suspicious patterns, inconsistencies, or potential red flags in its filings.
    
*   What the overall financial and corporate journey of the company looks like.
    

This should feel like a premium financial intelligence product, not a basic college project or a generic admin dashboard.

## 1. Technology and development approach

Use the following technologies:

*   React with Vite.
    
*   TypeScript.
    
*   Tailwind CSS.
    
*   Recharts for financial visualizations.
    
*   Lucide React for icons.
    
*   React Router only if multiple routes are genuinely needed.
    

Keep the application frontend-only.

Do not introduce:

*   Node.js backend APIs.
    
*   Databases.
    
*   Authentication systems.
    
*   Unnecessary external APIs.
    
*   Complicated state management libraries.
    
*   Features that are not directly relevant to this assignment.
    

All company information should come from the provided JSON file.

Use clean, reusable React components and maintain a sensible folder structure.

## 2. Understand the provided JSON first

I will provide a JSON file named `filings.json` containing MCA filing records for Tarangini Packaging Private Limited.

Before implementing anything, inspect the entire JSON structure and understand:

*   The company information.
    
*   Available filing types.
    
*   Filing dates.
    
*   Financial years.
    
*   Revenue and profit fields.
    
*   Directors.
    
*   Shareholders.
    
*   Share allotments.
    
*   Loans.
    
*   Other available fields.
    

Do not assume that every filing has the same structure.

Different filing types contain different information. Handle missing fields and null values properly.

Do not invent any company information or financial figures that are not present in the JSON.

An important note in the source JSON says that the company and all financial figures are fictional. Preserve this distinction in the interface with a subtle sample-data disclaimer.

## 3. Overall UI and design direction

I want a clean, modern and premium financial intelligence dashboard.

Take inspiration from professional financial analytics platforms such as modern SaaS analytics products and institutional financial dashboards.

Design direction:

*   Minimal and sophisticated.
    
*   Light background with white cards.
    
*   Dark navy or charcoal typography.
    
*   Subtle blue accent color.
    
*   Soft borders and shadows.
    
*   Good spacing and alignment.
    
*   Rounded cards, but avoid excessive rounded elements.
    
*   Professional charts with clean tooltips.
    
*   Consistent typography.
    
*   Subtle hover effects and transitions.
    

Avoid:

*   Excessive gradients.
    
*   Too many colors.
    
*   Cartoonish illustrations.
    
*   Unnecessary animations.
    
*   Oversized headings.
    
*   Generic dashboard templates.
    
*   Cluttered layouts.
    

The interface should feel like a real financial intelligence product.

Use a responsive layout that works properly on desktop, tablets and mobile phones.

## 4. Dashboard layout

Create a professional dashboard with the following sections.

### A. Navigation and company header

At the top, include:

*   Product name: MCA Filing Intelligence.
    
*   A small professional logo or icon.
    
*   Company name: Tarangini Packaging Private Limited.
    
*   Company status or data availability indicator, without inventing an official MCA status.
    
*   Number of filings available.
    
*   Date range covered by the records.
    
*   A button to download the original JSON.
    

Add a clean navigation menu with links to:

1.  Overview
    
2.  Financials
    
3.  Timeline
    
4.  Risk Analysis
    
5.  Filing Records
    

On smaller screens, make the navigation mobile-friendly.

### B. Company overview

Create an overview section that immediately communicates the company's journey.

Include relevant information derived from the JSON:

*   Company name.
    
*   Incorporation date.
    
*   Original registered capital, if available.
    
*   Number of recorded filings.
    
*   Number of financial years with account filings.
    
*   Number of directors appearing in the records.
    
*   Number of shareholders from available annual returns.
    

Display important financial metrics as cards:

*   Latest available revenue.
    
*   Latest available profit.
    
*   Latest profit margin.
    
*   Revenue growth compared with the previous available financial year.
    
*   Total number of detected anomalies.
    

Make these cards visually attractive and easy to understand.

Important:  
All financial values must be normalized before being compared or displayed.

Handle missing values gracefully instead of displaying misleading zeroes.

### C. Business story / executive summary

This is one of the most important features.

Create a section called "Company Story" or "Business Snapshot".

Generate a short, readable business summary using the filing data.

The summary should explain:

*   When the company was incorporated.
    
*   Its early financial performance.
    
*   Whether it experienced growth or losses.
    
*   Important capital-related events.
    
*   Changes in directors.
    
*   Loan-related events.
    
*   Recent financial performance.
    
*   Any significant inconsistencies found in the filings.
    

The summary must be generated from actual available records using deterministic frontend logic.

Do not use an external AI API.

Keep the writing human-readable, professional and concise.

The goal is that someone can understand the company's journey without reading every individual filing.

### D. Financial performance section

Create a dedicated financial analytics section.

Include:

**1\. Revenue chart**

A responsive line or area chart showing revenue across financial years.

**2\. Profit chart**

A bar chart showing annual profit or loss.

Clearly distinguish positive and negative profit values.

**3\. Profit margin**

Calculate:

Profit Margin = (Profit / Revenue) × 100

Display the margin for every financial year where valid revenue and profit figures are available.

**4\. Year-over-year growth**

Calculate revenue growth using:

((Current Revenue - Previous Revenue) / Previous Revenue) × 100

Only calculate growth when the financial values are comparable and valid.

Use properly formatted Indian currency values.

Add interactive tooltips to charts showing:

*   Financial year.
    
*   Revenue.
    
*   Profit.
    
*   Profit margin, where available.
    

Allow users to switch between different financial metrics if it improves usability.

Do not plot inconsistent or unverified figures as though they are confirmed.

### E. Financial data normalization

This is a critical requirement.

The provided JSON uses different financial units:

*   Rupees.
    
*   Lakhs.
    
*   Crores.
    

Build a reusable financial normalization utility.

Convert all financial figures into a common base unit, preferably INR, before performing calculations.

Conversion rules:

*   1 lakh = 100,000 INR.
    
*   1 crore = 10,000,000 INR.
    

Use the original unit information for every filing.

Never assume that all figures are in lakhs.

Preserve the original financial values and units for display in filing details.

If a filing has missing or unknown unit information, flag it rather than guessing.

Also account for revised financial statements.

For a financial year with multiple account filings, identify the revised filing where explicitly indicated.

Use the latest valid revised filing as the primary figure for financial charts and headline metrics.

However, preserve all original filings in the records table and timeline.

Clearly communicate when a revised filing has replaced an earlier filing in the financial summary.

### F. Company timeline

Create an attractive chronological timeline showing the company's important events.

Use the actual filing dates and filing details.

Include events such as:

*   Company incorporation.
    
*   Accounts filings.
    
*   Annual returns.
    
*   Share allotments.
    
*   Loan registrations.
    
*   Loan repayments.
    
*   Directors joining.
    
*   Directors leaving.
    
*   Revised financial statements.
    

Each event should display:

*   Date.
    
*   Event title.
    
*   Short description.
    
*   Filing ID.
    
*   Relevant information.
    

Use different but subtle icons for different event types.

Make the timeline visually appealing and easy to scan.

Allow users to filter events by category, such as:

*   Financial.
    
*   Directors.
    
*   Shareholding.
    
*   Loans.
    
*   Incorporation.
    

Sort events chronologically using normalized dates.

Support the different date formats present in the source JSON.

### G. Risk analysis and anomaly detection

This is the most important differentiating feature.

Create a dedicated section named "Potential Red Flags" or "Filing Intelligence".

Build a rule-based anomaly detection engine using the available filing records.

Do not simply display manually hardcoded warnings.

The application should analyze the JSON data and identify actual inconsistencies.

Implement the following checks:

**1\. Duplicate filing detection**

Detect records that appear to be duplicates.

Consider both identical filing IDs and records with identical content but different date formatting.

Show the relevant filing IDs and explain why they were flagged.

Do not automatically delete duplicate records.

**2\. Chronological inconsistencies**

Check whether related events occur in an unusual or contradictory order.

For example, a loan repayment recorded before the corresponding loan registration should be flagged.

Display both filing dates and explain the inconsistency.

**3\. Financial unit inconsistencies**

Detect financial records using different units.

Normalize them before comparison.

Also identify unusually large changes in reported revenue or profit.

Do not automatically label a change as fraud.

Use wording such as "Unusual financial movement — requires verification."

**4\. Missing financial years**

Identify gaps in the available annual financial statements.

For example, if financial statements exist for FY 2019-20 and FY 2021-22 but no accounts filing exists for FY 2020-21, flag the missing year.

Make it clear that a missing record in this dataset does not necessarily prove that the company failed to file with MCA.

**5\. Multiple account filings**

Detect cases where multiple account filings exist for the same financial year.

Check whether one is marked as revised.

Display the original and revised records.

**6\. Director changes**

Identify directors joining and leaving.

Display these as corporate events.

Avoid automatically treating a director change as suspicious.

**7\. Shareholder changes**

Compare shareholder counts across available annual returns.

Flag significant changes for review, but do not assume the reason for those changes.

**8\. Filing date validation**

Detect invalid dates and inconsistent date formats.

Normalize dates for processing while retaining the original values.

For every detected anomaly, display:

*   Severity: High, Medium or Low.
    
*   Category.
    
*   Short title.
    
*   Explanation in plain English.
    
*   Relevant filing IDs.
    
*   Suggested verification action.
    

Use severity levels carefully.

High severity should be reserved for genuine contradictions or potentially material data-quality problems.

Medium should represent significant unusual patterns.

Low should represent minor inconsistencies or observations.

Do not exaggerate findings or claim that an anomaly proves wrongdoing.

Make the anomaly engine modular so that new validation rules can easily be added later.

### H. Searchable filing records table

Create a dedicated filing records section.

Display all original filing records in a clean, professional table.

Include relevant columns:

*   Filing ID.
    
*   Filing type.
    
*   Filing date.
    
*   Financial year.
    
*   Important details.
    
*   Status or anomaly indicator.
    

The table must support:

*   Search by filing ID.
    
*   Search by filing type.
    
*   Search by director or lender name.
    
*   Filtering by filing type.
    
*   Filtering by financial year.
    
*   Sorting by filing date.
    
*   Pagination or a sensible record limit.
    

When a user clicks a filing, open a detail panel or modal showing all fields available in that particular JSON record.

Do not discard fields that are not shown in the main table.

Make the table responsive on mobile. Use horizontal scrolling or a card-based representation where appropriate.

### I. JSON download

Add a clearly visible download button.

When clicked, download the original JSON data as a `.json` file.

Preserve the original data rather than downloading a modified or normalized version.

Use a sensible filename such as:

`tarangini-packaging-filings.json`

The download should work entirely in the browser.

### J. Responsive design

The entire application must work properly on:

*   Desktop.
    
*   Laptop.
    
*   Tablet.
    
*   Mobile.
    

Pay particular attention to:

*   Navigation.
    
*   Financial metric cards.
    
*   Charts.
    
*   Timeline.
    
*   Anomaly cards.
    
*   Filing records table.
    

Charts should resize automatically.

Avoid horizontal overflow across the overall page.

## 5. Data architecture and code organization

Keep the code organized and maintainable.

Suggested project structure:

src/  
components/  
Navbar.tsx  
CompanyHeader.tsx  
MetricCard.tsx  
RevenueChart.tsx  
ProfitChart.tsx  
CompanyTimeline.tsx  
AnomalyCard.tsx  
FilingTable.tsx  
FilingDetailModal.tsx

sections/  
Overview.tsx  
Financials.tsx  
Timeline.tsx  
RiskAnalysis.tsx  
FilingRecords.tsx

utils/  
financialUtils.ts  
dateUtils.ts  
anomalyDetection.ts  
companyStory.ts

types/  
filing.ts

data/  
filings.json

App.tsx  
main.tsx

You can adjust this structure if a better organization makes sense.

Create proper TypeScript interfaces for the different filing types.

Use reusable utility functions for:

*   Financial unit conversion.
    
*   Date normalization.
    
*   Financial calculations.
    
*   Filing deduplication and comparison.
    
*   Anomaly detection.
    
*   Executive summary generation.
    

Keep business logic separate from UI components.

## 6. Important implementation rules

Please follow these rules throughout development:

1.  Never fabricate company information or financial figures.
    
2.  Never silently discard duplicate filings.
    
3.  Preserve the original JSON records.
    
4.  Normalize financial units before comparing figures.
    
5.  Handle missing values and null fields safely.
    
6.  Handle different date formats.
    
7.  Do not treat every unusual financial change as fraud.
    
8.  Make the application genuinely interactive, not just visually attractive.
    
9.  Use reusable components instead of putting everything into App.tsx.
    
10.  Avoid unnecessary dependencies.
    
11.  Ensure that the project runs locally without requiring any API keys.
    
12.  Make sure all navigation, filtering, searching, chart interactions and download functionality work.
    

## 7. User experience details

Add small details that make the product feel polished:

*   Loading-free initial experience since data is local.
    
*   Helpful empty states.
    
*   Tooltips explaining financial metrics.
    
*   Clear formatting of INR values.
    
*   Consistent date formatting.
    
*   Subtle hover states.
    
*   Clear anomaly severity indicators.
    
*   Smooth navigation between sections.
    
*   A small disclaimer explaining that anomaly detection is based on available records and is not a legal or financial audit.
    

Avoid unnecessary visual clutter.

## 8. Development and testing process

Do not attempt to generate the entire application in one unstructured file.

Work systematically.

First:

1.  Inspect the existing project directory.
    
2.  Inspect the supplied JSON file.
    
3.  Understand its actual schema and data quality.
    
4.  Identify edge cases.
    
5.  Set up the project and dependencies.
    
6.  Implement the data model and utility functions.
    
7.  Implement financial normalization and calculations.
    
8.  Implement anomaly detection.
    
9.  Build the dashboard components.
    
10.  Integrate everything.
    
11.  Test the complete application.
    

After implementation:

*   Run the development server.
    
*   Run the TypeScript checks and production build.
    
*   Fix compilation errors.
    
*   Fix runtime errors.
    
*   Test all major interactions.
    
*   Verify that financial calculations are correct.
    
*   Verify that all original records remain accessible.
    
*   Check desktop and mobile layouts.
    

If something fails, debug and fix it rather than leaving broken functionality.

## 9. Final expected result

The final application should feel like a real product that could be demonstrated to a CA firm or a financial intelligence company.

The most important thing is to balance three aspects:

1.  **Visual quality:** The application should look premium and professional.
    
2.  **Analytical quality:** It should extract meaningful financial information and detect actual inconsistencies.
    
3.  **Functional quality:** Search, filters, charts, timeline, filing details and JSON download should all work.
    

Do not sacrifice analytical correctness just to make the interface look attractive.

Build a complete working application, not just a frontend mockup.

When finished, explain:

*   What features have been implemented.
    
*   How the project is structured.
    
*   How financial normalization works.
    
*   How anomaly detection works.
    
*   How to run the application locally.
    
*   Any known limitations or assumptions.
    

Start by inspecting the provided JSON and project directory, then proceed with implementation.

# **3. Important things to do before running the prompt**

Follow these steps in order.

![Build Your First React App - DEV Community](https://images.openai.com/static-rsc-4/Yt0YCVVLAZ9o6qwj_qy8dvz5VFHBWkE-y4tZ05gmvwJCLN8Gd5kV7wRrHZ8JCcZ8e0HBbzLdoLGWdqx9nZJ83lKz6s_9xhpym01ffuQyVkMeXRHyFxeY-cvS2XIffbdDsZLTsLgwITtQ60DbZpUjSp-4N0RsQWsQBnXpdIuSl-I?purpose=inline)

**Step 1: Create a project folder**

Create a folder named `mca-filing-intelligence` and open it in VS Code.

![Multi-Cursor Editing in Visual Studio Code](https://images.openai.com/static-rsc-4/gCHHOEcFwNrNgpWEV2ilBSG_mQpBalVW9p6yHHfIT-Hn9bniSMYXeuce7ZilzSwhVRdMasKEOKWDr0evHgbAVZE7jRBRCElUkxf79Z19CeKX13iBD5gi7bEznLq4NCt_i81oDUgIvCY1JoBkBeOrUVzT6jATCRklsJYqZ1DNpu4?purpose=inline)

**Step 2: Add the JSON file**

Copy the company's provided JSON into the project and rename it to `filings.json`.

![Supercharge VSCode GitHub Copilot using Model Context Protocol (MCP) - Easy Setup Guide - DEV Community](https://images.openai.com/static-rsc-4/8-rtvz4oNh7VnU1LNz9AhZ1VEWzHp_yP0yXFCU3KrtRb-o9wcplYRz-Dks9Ghm5xW77aV_MnicYrp-wsXMUgQlgGITAnsHe7_63WPeTGs8iEYiJfY4ftTAiWghKkryuUiNnrbf33llagFh3ER5WueZoldhzbml18Diyltt6LHIc?purpose=inline)

**Step 3: Open GitHub Copilot Agent**

Open Copilot Chat, select Agent mode, and paste the complete prompt above.

![How To Setup A Frontend Project On Any Framework With VITE And Tailwind CSS - DEV Community](https://images.openai.com/static-rsc-4/hrF9l391iD-lGIh4PslKg4vkuNPzLkGSUM_uQkvrg_vRg1zMQW1JI7lzqU0x3Vk-rVNJFKvWGisnDdfaM9IFTnX9m8jX6zZ9I2D2AaS9sl_bmd4BaV1sYWOCURh5pFfQSQHzj5bchIxQYdslHy1ICwFxqfLoG_Agn6o1EwmG0zg?purpose=inline)

**Step 4: Let Copilot implement the project**

Allow it to create files, install dependencies and implement the application. Review terminal commands before approving them.

# **4. My recommendations to make this impressive**

There are three things I would prioritize if you have limited time.

| 
Priority

 | 

Feature

 | 

Why it matters

 |
| --- | --- | --- |
| 

1

 | 

Anomaly detection

 | 

Demonstrates actual analytical thinking

 |
| 

2

 | 

Financial dashboard

 | 

Makes the application immediately understandable

 |
| 

3

 | 

Company story and timeline

 | 

Demonstrates the ability to convert raw data into business insights

 |

One additional recommendation: **don't allow Copilot to spend too much time on styling before the calculations and anomaly detection work correctly.** A beautiful dashboard with incorrect financial numbers will not impress someone who understands financial statements.

# **5. How to approach the interview**

Prepare to explain these four concepts:

1.  **Data normalization:** Why rupees, lakhs and crores must be converted into a common unit before calculating growth.
    
2.  **Anomaly detection:** How you detect duplicates, chronological contradictions and unusual financial changes using rule-based logic.
    
3.  **Data integrity:** Why the original filing records are preserved even when duplicates or revised filings are identified.
    
4.  **Business storytelling:** How raw filings become a timeline, financial charts and a readable company summary.
    

These explanations will help demonstrate that you understand what you built rather than simply relying on Copilot.

**My final suggestion:** Build this as a frontend-only application first. Don't introduce backend development unless the assignment explicitly requires it. You have enough interesting data and analytical challenges to build a strong project without adding unnecessary complexity.

Once Copilot has generated the initial project, you can share its output or screenshots here, and we can review it section by section, fix mistakes and improve the final result.

