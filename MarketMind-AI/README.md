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

## How the score works

Opportunity score =

0.40 × customer dissatisfaction + 0.25 × feature gap + 0.20 × pricing + 0.15 × competitive gap

Weights can be changed in Settings and are rescaled to sum to 1. A component stays 0 when that card has no evidence of that type. The score is not a forecast of sales. Scoring waits until a view has at least 3 listings and 12 written reviews.

## Data

The headphones file is demonstration data: five brands, listings in the US, UK, Germany, India, and Japan, and written reviews prepared for the demo. Catalog review counts are not the number of texts analyzed.

Import your own rows with **New research → Download CSV template**. Columns include `type` (`product` or `review`), `name`, `competitor`, `market`, `price`, `currency`, `rating`, `features` (pipe-separated), and `review_text`.

Live website collection is intentionally not included.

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
3. Hosting is included. You do not create a Streamlit Cloud account, a Supabase project, or paste API keys.
4. Optional AI wording uses the publish environment. It runs only when you press **Refine wording with AI** or ask a question the desk cannot answer from the rows. If that service is unavailable, the computed answers still work.

Do not put API keys in the repository.

## Limits

- One snapshot per listing. No invented price history.
- Review sentiment follows star ratings. Themes are keyword matches, not a second human coding pass.
- Country differences are shelf and review differences, not market size.
- AI text is an interpretation of the evidence packet. Treat it as a draft.
