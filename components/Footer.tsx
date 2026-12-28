import LegalDisclosure from "@/components/LegalDisclosure";
import { LAST_CHECKED, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-forest text-ivory">
      <div className="site-wrap py-14">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-serif text-3xl">{SITE_NAME}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/75">
              An independent pet-aviation marketing and informational website for
              owners researching private jet travel with dogs and cats.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-brass-soft">
              Rules last checked {LAST_CHECKED}
            </p>
          </div>
          <LegalDisclosure compact tone="dark" />
        </div>
        <hr className="my-8 border-0 border-t border-white/10" />
        <p className="text-xs text-ivory/55">
          © {new Date().getFullYear()} {SITE_NAME} · {SITE_DOMAIN}
        </p>
      </div>
    </footer>
  );
}
