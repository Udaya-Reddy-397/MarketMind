# MarketMind AI

Turn competitor data into smarter business decisions.

MarketMind is a research desk for a single category at a time. You load a labeled demonstration catalog or a CSV you are allowed to use. The desk cleans rows, converts money with a visible rate book, compares price and features, tags review themes from the stored text, and scores possible opportunities with an explained heuristic. An assistant answers from those rows. Optional AI wording cannot add prices or reviews that are not in the file.

## What you can do

- Open the wireless headphones demonstration and read the banner that marks it as demo data.
- Filter by market and competitor.
- Compare original and converted prices. Refresh ECB reference rates, or keep the dated snapshot.
- Read review themes with the quote next to the label.
- See which features are listed. “Not listed” is not “confirmed absent.”
- Read opportunity cards: evidence, score parts, limitations, and what to check next.
- Draft a strategy brief, export opportunities as CSV, or print to PDF.
- Ask the assistant questions such as who is cheapest or which complaints repeat.
- Search the live web for any product category from the Research Assistant and get a source-linked summary.

## How the score works

Opportunity score =

0.40 × customer dissatisfaction + 0.25 × feature gap + 0.20 × pricing + 0.15 × competitive gap

Weights can be changed in Settings and are rescaled to sum to 1. A component stays 0 when that card has no evidence of that type. The score is not a forecast of sales. Scoring waits until a view has at least 3 listings and 12 written reviews.

## Data

The bundled headphones file is demonstration data: five brands, listings in the US, UK, Germany, India, and Japan, and written reviews prepared for the demo. Catalog review counts are not the number of texts analyzed.

To research smartwatches or another category, enter that category under **New research**, turn off the headphones demo, and upload your own CSV. The downloadable template uses placeholder smartwatch rows; replace them with data from sources you are allowed to use. Include product rows (`type=product`) with `name`, `competitor`, `category`, `market`, `price`, `currency`, and pipe-separated `features`. Add review rows (`type=review`) with a matching product `name` and `market`, plus `rating` and `review_text`. The feature matrix and review themes are derived from the imported features and review text.

Imported-project analysis uses only the data you provide. The Research Assistant can also search the web when you explicitly request it; this is a one-off search, not bulk website collection. Web results may be incomplete and should be checked against their linked sources.

## Rates

Converted prices use foreign currency units per 1 USD.

- Default: Frankfurter ECB reference snapshot dated 2026-11-26, labeled in the product.
- **Settings → Refresh live rates** calls the Frankfurter service. If it fails, the previous book stays and the screen says so.

## Where projects are stored

In this browser only (local storage). There is no shared login or hosted project database in this build. Clearing site data removes saved research.

## Publish for free

This app is already set up to publish from the Grok preview.

1. Use the app in the preview until the demo flow looks right.
2. Press **Publish**.
3. Hosting is included. You do not create a Streamlit Cloud account or a Supabase project.
4. Optional AI wording requires `GEMINI_API_KEY`. Live web research requires both `GEMINI_API_KEY` and `TAVILY_API_KEY`. Create a Gemini key in [Google AI Studio](https://aistudio.google.com/api-keys) and a Tavily key in [Tavily](https://app.tavily.com/home). The app uses Gemini's free-tier text model and Tavily basic search; Tavily currently offers 1,000 free credits per month, with one credit per basic search. Provider quotas and terms can change, and free-tier usage may have data-use limits. The Grok-managed Publish flow documents automatic injection of `XAI_API_KEY`, not arbitrary custom secrets. To use Gemini and Tavily, add both as server-only environment variables in a hosting project you control, such as **Vercel → Project → Settings → Environment Variables**, then redeploy. Never put keys in the repository. Without configured services, data-based analysis still works.

Do not put API keys in the repository.

## Limits

- One snapshot per listing. No invented price history.
- Review sentiment follows star ratings. Themes are keyword matches, not a second human coding pass.
- Country differences are shelf and review differences, not market size.
- AI text is an interpretation of the evidence packet. Treat it as a draft.
