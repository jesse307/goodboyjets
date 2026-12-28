import Link from "next/link";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import { PART_295_DISCLOSURE } from "@/lib/site";

export default function ThanksPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-wrap py-20">
        <p className="eyebrow mb-3">Inquiry received</p>
        <h1 className="max-w-2xl text-5xl text-forest">
          Thank you. Your trip details are in.
        </h1>
        <p className="mt-5 max-w-2xl text-forest-soft">{PART_295_DISCLOSURE}</p>
        <Link href="/" className="btn-secondary mt-8">
          Return to the guide
        </Link>
      </main>
      <Footer />
    </>
  );
}
