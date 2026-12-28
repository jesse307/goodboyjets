import {
  PART_295_DISCLOSURE,
  PRICE_DISCLAIMER,
  VET_CUSTOMS_DISCLAIMER,
} from "@/lib/site";

export default function LegalDisclosure({
  compact = false,
  tone = "light",
}: {
  compact?: boolean;
  tone?: "light" | "dark";
}) {
  const body = tone === "dark" ? "text-ivory/80" : "text-muted";
  const strong = tone === "dark" ? "text-ivory" : "text-forest";
  const frame =
    tone === "dark"
      ? ""
      : compact
        ? ""
        : "border border-line bg-ivory p-5";

  return (
    <div className={`space-y-3 text-sm leading-relaxed ${body} ${frame}`}>
      <p>
        <strong className={`font-semibold ${strong}`}>Part 295 disclosure. </strong>
        {PART_295_DISCLOSURE}
      </p>
      <p>
        <strong className={`font-semibold ${strong}`}>
          Veterinary &amp; customs disclaimer.{" "}
        </strong>
        {VET_CUSTOMS_DISCLAIMER}
      </p>
      {!compact && (
        <p>
          <strong className={`font-semibold ${strong}`}>Pricing. </strong>
          {PRICE_DISCLAIMER}
        </p>
      )}
    </div>
  );
}
