import { LAST_CHECKED } from "@/lib/site";

const sources = [
  "USDA APHIS",
  "GOV.UK / DEFRA",
  "Hawaii HDOA",
  "CDC",
];

export default function TrustStrip() {
  return (
    <section className="border-y border-line bg-ivory-deep/70">
      <div className="site-wrap flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow mb-2">Verified official sources</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-forest">
            {sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Marketing and informational site only. Rules last checked {LAST_CHECKED}.
          Inquiries flow to a DOT 14 CFR Part 295 air charter broker.
        </p>
      </div>
    </section>
  );
}
