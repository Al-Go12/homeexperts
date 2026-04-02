import Link from "next/link";

const pillars = [
  {
    title: "Home-first care",
    description:
      "We design every visit around respect for your space, your schedule, and your comfort.",
  },
  {
    title: "Hand-picked specialists",
    description:
      "Only vetted, licensed, and consistently top-rated technicians represent Home Experts.",
  },
  {
    title: "Clear, proactive updates",
    description:
      "Upfront pricing, real-time progress, and no last-minute surprises on the day.",
  },
];

const proofPoints = [
  { value: "2008", label: "Serving homes since" },
  { value: "2,000+", label: "5-star reviews" },
  { value: "24/7", label: "Booking support" },
];

export default function WhoWeAre() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-14 h-60 w-60 rounded-full bg-[#3BBFBF]/15 blur-[100px] md:h-80 md:w-80" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-[#2C3E6B]/10 blur-[120px] md:h-96 md:w-96" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#2C3E6B]/5 px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#3BBFBF]">
            Who We Are
          </span>

          <h2 className="mt-6 text-3xl font-semibold uppercase leading-[1.1] tracking-[-0.03em] text-[#2C3E6B] md:text-5xl">
            The Home Experts team you can rely on
          </h2>

          <p className="mt-6 max-w-[60ch] text-base leading-7 text-[#5A6A8A] md:text-lg md:leading-8">
            We are a coordinated network of specialists dedicated to keeping
            your home running effortlessly. From the first call to the final
            walkthrough, we stay accountable for quality, communication, and a
            premium experience.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-[12px] bg-[#2C3E6B] px-6 text-xs font-extrabold uppercase tracking-[0.2em] text-white transition hover:bg-[#3D5490]"
              href="/about"
            >
              Meet The Team
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-[12px] border border-[#2C3E6B]/20 bg-white px-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[#2C3E6B] transition hover:border-[#3BBFBF] hover:text-[#3BBFBF]"
              href="/contact"
            >
              Talk To Us
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-[#DDE3EE] bg-[#F7F9FC] p-8 shadow-[0_24px_60px_rgba(44,62,107,0.10)] md:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#2C3E6B]">
            Our Promise
          </p>

          <div className="mt-6 grid gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white bg-white/70 px-6 py-5 shadow-[0_12px_30px_rgba(44,62,107,0.08)]"
              >
                <p className="text-lg font-semibold text-[#2C3E6B]">
                  {pillar.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#5A6A8A]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 border-t border-[#DDE3EE] pt-6 sm:grid-cols-3">
            {proofPoints.map((point) => (
              <div key={point.label} className="text-center">
                <p className="text-2xl font-black text-[#2C3E6B]">
                  {point.value}
                </p>
                <p className="mt-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8A9BB5]">
                  {point.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
