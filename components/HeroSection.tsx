export default function HeroSection() {
  return (
    <section id="top" className="pt-14 pb-10 md:pt-20 md:pb-14">
      <div className="site-wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <div>
          <p className="eyebrow mb-5">Private aviation for dogs and cats</p>
          <h1 className="max-w-xl text-[3.15rem] text-forest sm:text-[4.1rem] lg:text-[4.6rem]">
            Your pet belongs in the cabin with you.
          </h1>
        </div>
        <div className="lg:pb-2">
          <p className="max-w-md text-[1.08rem] leading-relaxed text-forest-soft">
            Pet owners fly private so a dog or cat can ride in the cabin — not a
            cargo hold — and board at a private FBO. Commercial under-seat size
            limits do not apply the same way; the operator’s pet policy and the
            destination’s entry rules still do.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#tool" className="btn-primary">
              Open the cost &amp; rules tool
            </a>
            <a href="#inquiry" className="btn-secondary">
              Charter inquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
