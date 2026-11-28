# MarketMind AI

### Turning Market Intelligence into Actionable Business Decisions

MarketMind AI is an AI-assisted market research and competitive intelligence platform that transforms fragmented market data into structured insights, identifies potential market opportunities, and supports evidence-based business decisions.

Built for **Codeverse 2.0 Hackathon**.

## Project Links

- **GitHub Repository:** [MarketMind AI](https://github.com/Udaya-Reddy-397/MarketMind)
- **Live Demo:** [Launch MarketMind AI](https://marketmind-ai-hazel.vercel.app/)
---

## Problem Statement

Businesses struggle to understand competitors, identify unmet customer needs, and make informed product decisions.

Competitor prices, product specifications, and customer reviews are scattered across multiple platforms and international markets. Manual research, inconsistent data formats, and currency differences make market analysis complex and time-consuming.

MarketMind AI addresses these challenges by integrating competitive)
 intelligence, customer insights, opportunity identification, and strategic recommendations into a unified platform.

---

## Our Solution

MarketMind AI simplifies market research by combining structured data analysis, explainable opportunity scoring, and artificial intelligence.

The platform enables businesses to understand their competitors, identify customer pain points, discover potential market opportunities, and develop research-backed business strategies.

---

## Key Features

### 1. Multi-Market Competitor Intelligence

- Compare competitor pricing across international markets.
- Automatically normalize prices across currencies.
- Analyze product specifications and customer ratings.
- Explore competitive differences through interactive visualizations.

### 2. Customer Review Analysis

- Classify positive, neutral, and negative customer sentiment.
- Identify recurring customer complaints and preferences.
- Extract common themes from written reviews.
- Explore supporting customer review excerpts.

### 3. Product Feature Analysis

- Compare listed product features across competitors.
- Identify potential feature gaps.
- Understand competitive product positioning.
- Discover areas for product improvement.

### 4. Market Opportunity Scoring

- Identify potential product and business opportunities.
- Rank opportunities using a customizable weighted scoring algorithm.
- Provide transparent score breakdowns and supporting evidence.
- Highlight potential risks and recommended validation steps.

### 5. AI-Powered Strategy Generator

- Generate evidence-based business strategy drafts.
- Explore competitive positioning and pricing hypotheses.
- Identify product improvement priorities.
- Evaluate differentiation strategies and potential risks.

### 6. AI Research Assistant

- Ask natural-language questions about collected market data.
- Explore competitor comparisons and customer insights.
- Identify potential market opportunities.
- Receive AI-assisted responses grounded in research findings.

### 7. Web Research and Data Import

- Collect source-linked market information using Tavily and Gemini.
- Import custom research datasets through CSV files.
- Explore the platform using a built-in demonstration dataset.
- Save and revisit research projects locally.

### 8. Research Reports and Export

- Export market opportunity data as CSV files.
- Generate structured business strategy briefs.
- Print research reports as PDF documents.

---

## System Architecture

```mermaid
flowchart TD
    A[User Research Preferences]
    A --> B[Data Collection]

    B --> C[Web Research]
    B --> D[CSV Import]
    B --> E[Demonstration Dataset]

    C --> F[Data Validation and Cleaning]
    D --> F
    E --> F

    F --> G[Currency Normalization]
    G --> H[Market Analysis Engine]

    H --> I[Competitor Analysis]
    H --> J[Customer Review Analysis]
    H --> K[Product Feature Analysis]

    I --> L[Opportunity Scoring Engine]
    J --> L
    K --> L

    L --> M[Interactive Dashboard]
    L --> N[AI Strategy Generator]
    L --> O[AI Research Assistant]

    M --> P[Actionable Business Intelligence]
    N --> P
    O --> P
```

---

## How It Works

### Step 1: Data Collection

Users select a product category, target markets, and research preferences.

Market information is collected through:

- Live web research
- CSV dataset imports
- Built-in demonstration datasets

### Step 2: Data Processing

The analysis engine processes collected information through:

- Data validation and cleaning
- International currency normalization
- Customer sentiment classification
- Review theme identification
- Product feature comparison

### Step 3: Opportunity Identification

Potential market opportunities are evaluated using a weighted scoring algorithm based on customer dissatisfaction, feature gaps, pricing opportunities, and competitive gaps.

### Step 4: Strategic Intelligence

Processed findings are presented through:

- Interactive research dashboards
- Standardized competitor comparisons
- Customer sentiment insights
- Ranked market opportunities
- AI-assisted business strategies
- Exportable research reports

---

## Market Opportunity Scoring Algorithm

MarketMind AI uses a customizable weighted scoring model to prioritize potential market opportunities.

| Scoring Factor | Default Weight |
|----------------|---------------:|
| Customer Dissatisfaction | 40% |
| Feature Gap | 25% |
| Pricing Opportunity | 20% |
| Competitive Gap | 15% |
| **Total** | **100%** |

### Scoring Formula

```text
Opportunity Score =
    (0.40 × Customer Dissatisfaction)
  + (0.25 × Feature Gap)
  + (0.20 × Pricing Opportunity)
  + (0.15 × Competitive Gap)
```

Users can customize the scoring weights according to their business objectives and research priorities.

The analysis engine requires at least three product listings and twelve written reviews before generating opportunity scores.

This scoring model provides an explainable method for prioritizing potential opportunities rather than relying solely on AI-generated assumptions.

Opportunity scores represent research priorities, not predictions of sales or commercial success.

---

## Technology Stack

| Category | Technology |
|----------|------------|
| Frontend | React.js |
| Programming Language | TypeScript |
| Full-Stack Framework | TanStack Start |
| Styling | Tailwind CSS |
| State Management | Zustand |
| Data Visualization | Recharts |
| Artificial Intelligence | Google Gemini API |
| Web Research | Tavily Search API |
| Currency Normalization | Frankfurter API |
| Data Storage | Browser localStorage |
| Build Tool | Vite |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

## Application Modules

| Module | Description |
|--------|-------------|
| Dashboard | Overview of market research and key business insights |
| New Research | Create research projects and import datasets |
| Competitor Comparison | Compare competitor pricing, ratings, and specifications |
| Review Insights | Analyze customer sentiment and recurring complaints |
| Product Feature Analysis | Compare product features and identify potential gaps |
| Market Opportunities | Discover and rank potential market opportunities |
| AI Strategy Generator | Generate evidence-based business strategy drafts |
| AI Research Assistant | Ask questions about collected research data |
| Saved Research | Access previously saved research projects |
| Settings | Configure currency rates and opportunity scoring weights |

---

## Target Audience

MarketMind AI is designed for:

- Startups and entrepreneurs
- Small and medium-sized businesses
- Product managers
- Business analysts
- Market research teams
- E-commerce businesses
- Product development teams

---

## Real-World Use Cases

### Competitive Pricing Analysis

Compare product prices across competitors and international markets to support informed pricing decisions.

### New Product Development

Identify customer expectations, recurring complaints, and potential feature gaps before developing a new product.

### Customer Pain Point Identification

Analyze written customer feedback to understand common problems and areas requiring improvement.

### Market Opportunity Discovery

Prioritize potential business opportunities using structured data and explainable scoring.

### International Market Research

Compare product positioning and pricing across different geographical markets using normalized currencies.

### Business Strategy Development

Transform market research findings into pricing hypotheses, product positioning, and competitive strategies.

---

## What Makes MarketMind AI Different?

Unlike traditional spreadsheet-based research or standalone AI chatbots, MarketMind AI combines:

- Structured competitive intelligence
- Multi-market price normalization
- Customer feedback analysis
- Explainable opportunity scoring
- Evidence-grounded AI assistance
- Interactive research dashboards

The core analytical calculations are performed by the application's analysis engine, while artificial intelligence assists with interpreting and communicating the findings.

This approach makes market research more accessible, transparent, and actionable.

---

## Getting Started

Follow the instructions below to run MarketMind AI on your local machine.

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- Git

Optional API keys are required for AI assistance and live web research.

### 1. Clone the Repository

```bash
git clone https://github.com/Udaya-Reddy-397/MarketMind.git
```

### 2. Navigate to the Project Directory

```bash
cd MarketMind
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Configure the following server-side environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
```

API keys can be obtained from:

- [Google AI Studio](https://aistudio.google.com/)
- [Tavily](https://tavily.com/)

Keep all API keys private and never commit sensitive credentials to the repository.

The built-in demonstration dataset, CSV imports, and core analytical features can be explored without external AI services.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

---

## Available Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run typecheck` | Check TypeScript errors |
| `npm test` | Run application tests |

---

## Deployment

MarketMind AI can be deployed on Vercel.

### Deployment Steps

1. Fork or clone the GitHub repository.
2. Sign in to Vercel.
3. Import the MarketMind repository.
4. Configure the required environment variables.
5. Deploy the application.

Required environment variables for AI and web research:

```env
GEMINI_API_KEY
TAVILY_API_KEY
```

Once deployed, the application can be accessed directly through a web browser without installation.

---

## Current Status

The prototype includes:

- Interactive market research dashboard
- Multi-market competitor comparison
- Currency-normalized pricing analysis
- Customer review and sentiment analysis
- Product feature comparison
- Weighted market opportunity scoring
- CSV dataset import and research export
- AI-assisted strategy generation
- Natural-language research assistant
- Source-linked web research through configured APIs
- Locally saved research projects

---

## Data Transparency and Limitations

MarketMind AI prioritizes transparency in market research and AI-assisted recommendations.

- The built-in wireless headphones dataset contains simulated listings and customer reviews for demonstration purposes.
- Live web research depends on configured API services and available public source information.
- Customer sentiment classification uses review ratings, while review themes are identified through keyword matching.
- Missing product feature information is not automatically treated as a confirmed feature absence.
- Opportunity scores are research heuristics rather than guaranteed business outcomes.
- Research projects are currently stored locally in the user's browser.
- AI-generated recommendations should be validated before making important business decisions.

---

## Future Scope

Potential future enhancements include:

- Automated competitor monitoring
- Historical price tracking and trend analysis
- Expanded product category and geographical coverage
- Advanced natural-language sentiment analysis
- Cloud-based research storage
- User authentication and collaborative workspaces
- Automated market intelligence reports
- Competitor price change notifications
- Personalized business recommendations
- Additional market data integrations

---

## Team

Developed for **Codeverse 2.0 Hackathon**.

**Team Name:** [Enter Team Name]

**Team Leader:** [Enter Team Leader Name]

**Team Members:**

- [Member 1]
- [Member 2]
- [Member 3]
- [Member 4]

---

## Project Vision

Our vision is to make competitive intelligence accessible to businesses of all sizes.

By combining structured market analysis, transparent opportunity scoring, and artificial intelligence, MarketMind AI aims to bridge the gap between available market information and effective business decisions.

---

## Repository

[https://github.com/Udaya-Reddy-397/MarketMind](https://github.com/Udaya-Reddy-397/MarketMind)

---

**MarketMind AI**

**Understand Competitors. Discover Opportunities. Build Better Strategies.**

Built for Codeverse 2.0 Hackathon.
