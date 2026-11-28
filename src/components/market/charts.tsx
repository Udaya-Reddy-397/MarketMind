import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import { ChartFrame } from "./kit";

const SERIES = ["#3D7EC4", "#1AA39A", "#D0923E", "#8D78C8", "#E07A72", "#6FBF8A"];

const tip = {
  contentStyle: {
    background: "var(--mm-surface)",
    border: "1px solid var(--mm-border)",
    borderRadius: 8,
    color: "var(--mm-fg)",
  },
};

export function PriceBars({
  rows,
  currency,
}: {
  rows: { name: string; price: number }[];
  currency: string;
}) {
  return (
    <ChartFrame title="Average converted price" note={`Grouped by competitor. Currency: ${currency}. Listings without a rate are omitted.`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows}>
          <CartesianGrid stroke="var(--mm-border)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "var(--mm-muted)", fontSize: 12 }} interval={0} angle={-20} height={60} textAnchor="end" />
          <YAxis tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <Tooltip {...tip} />
          <Bar dataKey="price" radius={[4, 4, 0, 0]}>
            {rows.map((row, index) => (
              <Cell key={row.name} fill={SERIES[index % SERIES.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

export function SentimentPie({ positive, neutral, negative }: { positive: number; neutral: number; negative: number }) {
  const data = [
    { name: "Positive (4–5★)", value: positive, fill: "#1AA39A" },
    { name: "Neutral (3★)", value: neutral, fill: "#D0923E" },
    { name: "Negative (1–2★)", value: negative, fill: "#E07A72" },
  ].filter((item) => item.value > 0);
  return (
    <ChartFrame title="Sentiment of loaded reviews" note="Sentiment is the star rating on each stored review, not a guess about uncollected reviews.">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={48} outerRadius={80}>
            {data.map((item) => (
              <Cell key={item.name} fill={item.fill} />
            ))}
          </Pie>
          <Tooltip {...tip} />
        </PieChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

export function TopicBars({ rows }: { rows: { name: string; negative: number; positive: number }[] }) {
  return (
    <ChartFrame title="Review themes" note="A review can count in more than one theme when the text mentions more than one.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ left: 16 }}>
          <CartesianGrid stroke="var(--mm-border)" horizontal={false} />
          <XAxis type="number" tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <YAxis type="category" dataKey="name" width={110} tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <Tooltip {...tip} />
          <Bar dataKey="negative" fill="#E07A72" name="Negative" />
          <Bar dataKey="positive" fill="#1AA39A" name="Positive" />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

export function RatingBars({ rows }: { rows: { name: string; rating: number }[] }) {
  return (
    <ChartFrame title="Loaded review average" note="Average of written reviews in this project, not the catalog rating.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows}>
          <CartesianGrid stroke="var(--mm-border)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "var(--mm-muted)", fontSize: 12 }} interval={0} angle={-20} height={60} textAnchor="end" />
          <YAxis domain={[0, 5]} tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <Tooltip {...tip} />
          <Bar dataKey="rating" fill="#8D78C8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

export function PriceRatingScatter({ rows }: { rows: { name: string; price: number; rating: number }[] }) {
  return (
    <ChartFrame title="Price versus loaded rating" note="Each dot is one listing that has both a converted price and at least one written review.">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid stroke="var(--mm-border)" />
          <XAxis dataKey="price" name="Price" tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <YAxis dataKey="rating" name="Rating" domain={[1, 5]} tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <Tooltip {...tip} />
          <Scatter data={rows} fill="#3D7EC4" />
        </ScatterChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

export function MarketBars({ rows }: { rows: { name: string; price: number }[] }) {
  return (
    <ChartFrame title="Average price by market" note="Same comparison currency. A higher bar is not evidence of higher demand.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows}>
          <CartesianGrid stroke="var(--mm-border)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <YAxis tick={{ fill: "var(--mm-muted)", fontSize: 12 }} />
          <Tooltip {...tip} />
          <Bar dataKey="price" fill="#1AA39A" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}
