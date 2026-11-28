import type { Availability, Product, Review } from "./types.ts";

function rowsOf(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else quoted = false;
      } else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") cell += char;
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((record) => record.some((value) => value.trim()));
}

function availabilityOf(value: string): Availability {
  if (/out/i.test(value)) return "Out of stock";
  if (/limit/i.test(value)) return "Limited";
  if (/in[\s-]*stock|available/i.test(value)) return "In stock";
  return "Unknown";
}

export function parseResearchCsv(text: string): { products: Product[]; reviews: Review[]; errors: string[] } {
  const errors: string[] = [];
  const table = rowsOf(text.trim());
  if (table.length < 2) return { products: [], reviews: [], errors: ["The CSV needs a header row and at least one data row."] };
  const header = table[0].map((value) => value.trim().toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  if (idx("type") < 0 || idx("name") < 0) {
    return { products: [], reviews: [], errors: ["Header must include type and name."] };
  }
  const products: Product[] = [];
  const pending: { name: string; market: string; rating: number; text: string; date: string; sourceUrl: string }[] = [];
  table.slice(1).forEach((record, index) => {
    const cell = (name: string) => (idx(name) >= 0 ? (record[idx(name)] ?? "").trim() : "");
    const type = cell("type").toLowerCase();
    const name = cell("name");
    const market = (cell("market") || "US").toUpperCase();
    if (!name) {
      errors.push(`Row ${index + 2}: missing name.`);
      return;
    }
    if (type === "review") {
      const reviewText = cell("review_text");
      const rating = Number(cell("rating"));
      if (!reviewText || !Number.isFinite(rating)) {
        errors.push(`Row ${index + 2}: a review needs review_text and rating.`);
        return;
      }
      pending.push({ name, market, rating, text: reviewText, date: cell("date") || "Unknown", sourceUrl: cell("url") });
      return;
    }
    if (type !== "product") {
      errors.push(`Row ${index + 2}: type must be product or review.`);
      return;
    }
    const price = Number(cell("price"));
    const currency = (cell("currency") || "USD").toUpperCase();
    if (!Number.isFinite(price)) {
      errors.push(`Row ${index + 2}: product price is not a number.`);
      return;
    }
    products.push({
      id: `csv-${index + 1}-${market}`,
      name,
      competitor: cell("competitor") || "Unknown",
      category: cell("category") || "Imported",
      description: cell("description"),
      market,
      country: market,
      price,
      currency,
      listedRating: Number(cell("rating")) || 0,
      listedReviewCount: Number(cell("review_count")) || 0,
      availability: availabilityOf(cell("availability")),
      features: cell("features")
        .split("|")
        .map((feature) => feature.trim())
        .filter(Boolean),
      url: cell("url") || "https://example.invalid/imported",
      collectedAt: cell("date") || "Unknown",
    });
  });
  const reviews: Review[] = [];
  pending.forEach((item, index) => {
    const product = products.find(
      (candidate) => candidate.name.toLowerCase() === item.name.toLowerCase() && candidate.market === item.market,
    );
    if (!product) {
      errors.push(`Review for ${item.name} (${item.market}) did not match a product row.`);
      return;
    }
    reviews.push({
      id: `csv-r-${index + 1}`,
      productId: product.id,
      text: item.text,
      rating: Math.min(5, Math.max(1, item.rating)),
      market: item.market,
      date: item.date,
      sourceUrl: item.sourceUrl || undefined,
    });
  });
  return { products, reviews, errors };
}
