import Image from "next/image";
import { SiMeta } from "react-icons/si";

const performanceStats = ["5+ years", "511+ brands", "60+ Cr ad spend"];

const partnerBadges = [
  { name: "Meta Ads" },
  { name: "Telegram Ads" },
  { name: "Google Ads" },
];

const clientBrandRows = [
  [
    { name: "Brand 01", mark: "B01" },
    { name: "Brand 02", mark: "B02" },
    { name: "Brand 03", mark: "B03" },
    { name: "Brand 04", mark: "B04" },
    { name: "Brand 05", mark: "B05" },
    { name: "Brand 06", mark: "B06" },
    { name: "Brand 07", mark: "B07" },
    { name: "Brand 08", mark: "B08" },
  ],
  [
    { name: "Brand 09", mark: "B09" },
    { name: "Brand 10", mark: "B10" },
    { name: "Brand 11", mark: "B11" },
    { name: "Brand 12", mark: "B12" },
    { name: "Brand 13", mark: "B13" },
    { name: "Brand 14", mark: "B14" },
    { name: "Brand 15", mark: "B15" },
    { name: "Brand 16", mark: "B16" },
  ],
];

const testimonialRows = [
  [
    {
      name: "Rahul Sharma",
      role: "Telegram Channel Owner",
      quote: "We were running ads ourselves with average results. ClosersGroups gave us a proper structure and subscriber quality visibly improved within the first month.",
      rating: 5,
    },
    {
      name: "Priya Singh",
      role: "Online Course Creator",
      quote: "The setup was smooth and the Meta-to-Telegram flow feels properly structured. Results exceeded expectations. Would highly recommend to anyone serious about growth.",
      rating: 5,
    },
    {
      name: "Arjun Mehta",
      role: "Stock Tips Channel Admin",
      quote: "Running ads in a high-risk niche is tricky, but ClosersGroups handled everything. Clean setup, solid targeting, and zero compliance issues throughout.",
      rating: 5,
    },
    {
      name: "Sneha Patel",
      role: "Lead Generation Business",
      quote: "Lead quality has improved significantly. Weak traffic dropped and genuinely interested users are now joining the channel consistently week over week.",
      rating: 5,
    },
    {
      name: "Vikram Joshi",
      role: "Crypto Channel Owner",
      quote: "They helped us understand the campaign structure too, not just run it. Subscribe rate was noticeably better compared to what competitors were seeing. Worth every rupee.",
      rating: 5,
    },
    {
      name: "Anjali Yadav",
      role: "Affiliate Marketer",
      quote: "Cost per subscriber improved and so did traffic quality. Results used to feel random before — now there is a clear, repeatable pattern in how the channel grows.",
      rating: 5,
    },
  ],
  [
    {
      name: "Rohan Gupta",
      role: "Fantasy Sports Channel Admin",
      quote: "They timed the campaign perfectly for the cricket season. Quick launch, accurate targeting, and the outcome was well above what we had originally expected.",
      rating: 5,
    },
    {
      name: "Kavya Nair",
      role: "Digital Marketing Consultant",
      quote: "I got work done for a client on a whitelist basis. Professional setup, clear communication throughout, and delivery was well within the agreed timeline.",
      rating: 5,
    },
    {
      name: "Amit Verma",
      role: "Trading Education Channel",
      quote: "This is a serious setup for serious operators. No shortcuts — proper pixel, proper testing, and results arrived on time without needing any follow-up from my end.",
      rating: 5,
    },
    {
      name: "Pooja Kapoor",
      role: "Wellness & Lifestyle Channel",
      quote: "My niche was different but the targeting was adjusted properly. Subscriber quality improved noticeably and channel retention has been better since the campaign ran.",
      rating: 5,
    },
    {
      name: "Deepak Rao",
      role: "Forex Signals Admin",
      quote: "Trust was high throughout the entire process. The campaign was clear, reporting was structured, and results stayed consistently on track from start to finish.",
      rating: 5,
    },
    {
      name: "Meera Iyer",
      role: "Subscription Channel Owner",
      quote: "I have tried several agencies before, but ClosersGroups operates differently. Focused, fast, and genuinely result-oriented rather than just running budgets blindly.",
      rating: 5,
    },
  ],
];

const highRiskNiches = [
  "Stock",
  "Casino",
  "Cricket",
  "Adult",
  "Crypto",
  "Forex",
  "Color Prediction",
];

const paymentTerms = [
  "50% Advance",
  "50% After Setup",
  "No Advance = No Work",
];

const serviceIncludes = [
  "30 Days Full Management",
  "Setup + Optimization",
  "Targeting + Pixel Setup (Free)",
  "Subscriber Growth",
];

const serviceRequirements = [
  "Facebook ID",
  "Telegram Link",
  "Admin Access",
];

const offerHighlights = ["Fast Growth", "Real Leads", "Genuine Subscribers"];

const paymentModes = ["UPI", "USDT"];

const telegramInviteHref = "https://t.me/+yy8pspWKvLU5MWJl";

function PartnerBadgeIcon({ name }: { name: string }) {
  const shellClassName =
    "flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(237,242,255,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_28px_rgba(76,88,140,0.12)]";

  switch (name) {
    case "Meta Ads":
      return (
        <span className={shellClassName}>
          <SiMeta className="h-6 w-6 text-[#0866ff]" />
        </span>
      );
    case "Telegram Ads":
      return (
        <span className={shellClassName}>
          <Image
            src="/telegram-icon.png"
            alt=""
            aria-hidden
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
        </span>
      );
    case "Google Ads":
      return (
        <span className={shellClassName}>
          <Image
            src="/google-ads-icon.png"
            alt=""
            aria-hidden
            width={30}
            height={30}
            className="h-7.5 w-7.5 object-contain"
          />
        </span>
      );
    default:
      return (
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(68,103,221,0.12),rgba(144,95,245,0.18))] font-[family:var(--font-display)] text-sm font-semibold text-[#3556cb]">
          {name.split(" ")[0]}
        </span>
      );
  }
}

function TelegramJoinButton() {
  return (
    <a
      href={telegramInviteHref}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-11 min-w-[6.85rem] items-center justify-center gap-2 rounded-2xl bg-[#25243a] px-3.5 text-[0.72rem] font-semibold text-white shadow-[0_16px_36px_rgba(37,36,58,0.18)] transition-transform duration-200 hover:-translate-y-0.5 sm:h-14 sm:min-w-[10rem] sm:gap-3 sm:px-8 sm:text-sm sm:shadow-[0_20px_50px_rgba(37,36,58,0.2)]"
    >
      <span className="whitespace-nowrap leading-none tracking-[0.02em] text-white">
        JOIN
      </span>
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white sm:h-6 sm:w-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-3 w-3 text-black sm:h-3.5 sm:w-3.5"
          fill="currentColor"
        >
          <path d="M21.29 3.39a1.48 1.48 0 0 0-1.53-.2L3.92 10.1a1.5 1.5 0 0 0 .12 2.78l3.63 1.34 1.34 4.4a1.5 1.5 0 0 0 2.62.49l2.01-2.45 3.95 2.91a1.5 1.5 0 0 0 2.35-.92l2.32-13.68a1.49 1.49 0 0 0-.97-1.58Zm-3.45 3.13-7.1 6.48a.75.75 0 0 0-.22.4l-.57 2.88-.84-2.76a.75.75 0 0 0-.46-.48l-2.54-.94 11.73-5.58Z" />
        </svg>
      </span>
    </a>
  );
}

function BrandMarqueeRow({
  brands,
  direction,
}: {
  brands: Array<{ name: string; mark: string }>;
  direction: "left" | "right";
}) {
  const trackClassName =
    direction === "right"
      ? "brand-marquee-track brand-marquee-track-right"
      : "brand-marquee-track brand-marquee-track-left";

  return (
    <div className="brand-marquee-shell">
      <div className={trackClassName}>
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="brand-marquee-group" aria-hidden={copyIndex === 1}>
            {brands.map((brand) => (
              <div key={`${brand.name}-${copyIndex}`} className="brand-logo-tile">
                <span className="brand-logo-mark">{brand.mark}</span>
                <span className="brand-logo-name">{brand.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialStars() {
  return (
    <div className="testimonial-stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 24 24" className="testimonial-star-icon" fill="currentColor">
          <path d="m12 2.6 2.87 5.82 6.43.94-4.65 4.54 1.1 6.4L12 17.28 6.25 20.3l1.1-6.4L2.7 9.36l6.43-.94L12 2.6Z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialMarqueeRow({
  testimonials,
  direction,
}: {
  testimonials: Array<{ name: string; role: string; quote: string; rating: number }>;
  direction: "left" | "right";
}) {
  const trackClassName =
    direction === "right"
      ? "brand-marquee-track brand-marquee-track-right"
      : "brand-marquee-track brand-marquee-track-left";

  return (
    <div className="brand-marquee-shell">
      <div className={trackClassName}>
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="brand-marquee-group" aria-hidden={copyIndex === 1}>
            {testimonials.map((t) => (
              <article key={`${t.name}-${copyIndex}`} className="testimonial-card">
                <TestimonialStars />
                <p className="testimonial-copy">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-meta">
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-role">{t.role}</p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative flex-1 overflow-x-clip px-3 pb-20 pt-3 text-[#1f2335] sm:px-6 sm:pb-24 sm:pt-4 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[62rem] overflow-hidden">
        <div className="float-slow absolute left-[8%] top-16 h-56 w-56 rounded-full bg-[#d8cdff]/70 blur-3xl" />
        <div className="pulse-glow absolute left-1/2 top-24 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#d6c6ff]/35 blur-3xl" />
        <div className="float-delay absolute right-[6%] top-[18rem] h-[26rem] w-[26rem] rounded-full bg-[#baf3ff]/80 blur-3xl" />
        <div className="float-slow absolute left-[10%] top-[34rem] h-72 w-72 rounded-full bg-[#d8efff]/70 blur-3xl" />
      </div>

      <header className="glass-panel sticky top-3 z-30 mx-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-[24px] px-3 py-2.5 sm:top-4 sm:gap-4 sm:rounded-[26px] sm:px-6 sm:py-3">
        <a className="flex min-w-0 items-center gap-2 sm:gap-2.5" href="#home" aria-label="ClosersGroups home">
          <Image
            src="/logo.jpg"
            alt="ClosersGroups logo"
            width={36}
            height={36}
            priority
            className="h-8 w-8 rounded-full object-cover shadow-[0_10px_30px_rgba(102,92,196,0.18)] sm:h-9 sm:w-9"
          />
          <span className="font-[family:var(--font-display)] text-[0.82rem] font-semibold leading-none tracking-[-0.04em] text-[#1f2439] sm:text-lg">
            ClosersGroups
          </span>
        </a>

        <TelegramJoinButton />
      </header>

      <section
        id="home"
        className="relative mx-auto flex min-h-[calc(100svh-1.5rem)] w-full max-w-6xl items-center justify-center py-12 sm:py-20"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="eyebrow mb-6 sm:mb-8">
            <span className="h-2 w-2 rounded-full bg-[linear-gradient(135deg,#4467dd,#905ff5)]" />
            Performance Marketing for Modern Brands
          </span>

          <h1 className="font-[family:var(--font-display)] text-[clamp(2.75rem,14vw,7rem)] font-bold leading-[0.92] tracking-[-0.07em] text-[#4964d7] sm:tracking-[-0.065em]">
            Optimize Your Ads
            <br />
            <span className="relative inline-block text-[#8d5ff5]">
              For More Profit.
              <svg
                aria-hidden="true"
                viewBox="0 0 320 36"
                className="absolute -bottom-5 left-1/2 h-6 w-[106%] -translate-x-1/2 text-[#7b61ff] sm:-bottom-6 sm:h-7 sm:w-[108%]"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M8 10c70 11 149 17 304 11"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="absolute -bottom-4 -right-5 h-4 w-4 rotate-6 text-[#20253a] sm:-bottom-5 sm:-right-7 sm:h-5 sm:w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 21 3.8-1 10.7-10.8a2.2 2.2 0 0 0-3.1-3.1L3.6 16.9 3 21Z" />
                <path d="m13.5 6.9 3.6 3.6" />
              </svg>
            </span>
          </h1>

          <p className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-[0.9rem] font-semibold text-[#4b5068] sm:mt-12 sm:gap-3 sm:text-[1.04rem]">
            {performanceStats.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-3">
                {index > 0 ? <span className="hidden h-1 w-1 rounded-full bg-[#8589a1] sm:inline-flex" /> : null}
                {item}
              </span>
            ))}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#5d637d] sm:text-xl sm:leading-8">
            A dedicated team helping ClosersGroups clients turn paid traffic into predictable, profitable growth.
          </p>

          <div className="mt-10">
            <TelegramJoinButton />
          </div>

          <div className="mt-14 flex w-full max-w-4xl flex-col items-center gap-4 sm:mt-16 sm:gap-5">
            <p className="max-w-2xl text-center text-[0.92rem] font-medium leading-7 text-[#646c89] sm:text-[0.95rem]">
              We run performance-driven ad campaigns across Meta Ads, Telegram Ads, and Google Ads.
            </p>
            <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
              {partnerBadges.map((badge) => (
                <div
                  key={badge.name}
                  className="partner-badge flex min-w-0 items-center justify-center gap-3 rounded-2xl px-4 py-3 sm:min-w-[11rem] sm:justify-start"
                >
                  <PartnerBadgeIcon name={badge.name} />
                  <div className="text-center sm:text-left">
                    <p className="font-[family:var(--font-display)] text-base font-semibold tracking-[-0.03em] text-[#1f2336]">
                      {badge.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS SECTION — hidden, uncomment to activate
      <section className="mx-auto mt-6 w-full max-w-6xl rounded-[2rem] border border-[#241a3b]/60 bg-[radial-gradient(circle_at_top,rgba(54,43,102,0.9)_0%,rgba(23,17,40,0.98)_44%,rgba(12,9,23,1)_100%)] px-3 py-5 text-white shadow-[0_24px_80px_rgba(20,12,42,0.26)] sm:px-6 sm:py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <div className="text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-white/45">
              Brands We&apos;ve Worked With
            </p>
            <h2 className="mt-3 font-[family:var(--font-display)] text-xl font-semibold tracking-[-0.04em] text-white sm:text-[2rem]">
              Client brands you can showcase here.
            </h2>
          </div>

          <div className="space-y-4">
            <BrandMarqueeRow brands={clientBrandRows[0]} direction="right" />
            <BrandMarqueeRow brands={clientBrandRows[1]} direction="left" />
          </div>
        </div>
      </section>
      */}

      <section className="mx-auto mt-6 w-full max-w-6xl">
        <div className="section-card relative overflow-hidden rounded-[2.15rem] px-4 py-6 sm:px-8 sm:py-10 lg:px-10">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(109,86,239,0.14),transparent_68%)]" />
          <div className="pointer-events-none absolute -right-20 top-16 h-56 w-56 rounded-full bg-[#d8cdff]/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 bottom-8 h-48 w-48 rounded-full bg-[#c9ecff]/25 blur-3xl" />

          <div className="relative grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
            <article className="overflow-hidden rounded-[1.9rem] bg-[linear-gradient(145deg,#1b1830_0%,#252243_52%,#33295f_100%)] p-5 text-white shadow-[0_24px_70px_rgba(35,24,78,0.24)] sm:p-7">
              <span className="rounded-full border border-white/14 bg-white/8 px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-white/78">
                ClosersGroups
              </span>

              <h2 className="mt-5 max-w-3xl font-[family:var(--font-display)] text-[clamp(1.75rem,9vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-white">
                Meta Ads for Telegram growth.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/74 sm:mt-5 sm:text-lg sm:leading-8">
                Fast setup, real leads, and genuine subscribers.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
                {offerHighlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-semibold text-white/88 sm:px-4 sm:py-2 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-[1fr_0.9fr]">
                <div className="rounded-[1.6rem] border border-white/10 bg-white/8 p-4 backdrop-blur-sm sm:p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white/55">
                    Service Charge
                  </p>
                  <div className="mt-3 flex flex-wrap items-end gap-2">
                    <span className="font-[family:var(--font-display)] text-[2.6rem] font-semibold tracking-[-0.08em] text-white sm:text-6xl">
                      ₹10,000
                    </span>
                    <span className="pb-1 text-sm font-semibold uppercase tracking-[0.18em] text-white/62 sm:text-base">
                      / month
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/62">
                    Ad Spend Separate
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-[1.45rem] border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-white/55">
                      Payment Modes
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {paymentModes.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white/88"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.45rem] border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-white/55">
                      Best Fit
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/78 sm:leading-7">
                      Fast-growth funnels, real subscriber acquisition, and clients ready to move with full access in place.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <div className="space-y-5">
              <article className="rounded-[1.8rem] border border-[#dde3fb] bg-white/92 p-5 shadow-[0_18px_50px_rgba(58,65,103,0.08)] sm:p-6">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#6e7595]">
                  Limited Slots Available
                </p>
                <h3 className="mt-3 font-[family:var(--font-display)] text-[1.65rem] font-semibold tracking-[-0.05em] text-[#1f2438] sm:text-[1.9rem]">
                  Results that matter.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#616780] sm:text-base">
                  Serious clients only. Work starts with required access, clean setup flow, and a focused execution window.
                </p>

                <div className="mt-5 space-y-3">
                  {paymentTerms.map((term, index) => (
                    <div
                      key={term}
                      className="flex items-center gap-3 rounded-2xl border border-[#e8edff] bg-[#f8faff] px-4 py-3"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#24243a] text-xs font-semibold text-white">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#2b3350]">{term}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <TelegramJoinButton />
                </div>
              </article>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
                <article className="rounded-[1.6rem] border border-[#dde3fb] bg-white/88 p-4 shadow-[0_16px_40px_rgba(58,65,103,0.06)] sm:p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6e7595]">
                    Mandatory Requirements
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {serviceRequirements.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#d8def8] bg-[#f8faff] px-3 py-1.5 text-sm font-semibold text-[#2d3552]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>

                <article className="rounded-[1.6rem] border border-[#dde3fb] bg-white/88 p-4 shadow-[0_16px_40px_rgba(58,65,103,0.06)] sm:p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6e7595]">
                    Add-On Service
                  </p>
                  <div className="mt-4 rounded-[1.2rem] bg-[linear-gradient(135deg,#eef3ff,#f8fbff)] p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6c7493]">
                      Landing Page
                    </p>
                    <p className="mt-2 font-[family:var(--font-display)] text-3xl font-semibold tracking-[-0.05em] text-[#232941]">
                      ₹3,000
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div className="relative mt-8 grid gap-5 xl:grid-cols-[1.12fr_0.88fr_0.92fr]">
            <article className="rounded-[1.65rem] border border-white/75 bg-white/86 p-4 shadow-[0_16px_40px_rgba(58,65,103,0.06)] sm:p-6">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#627096]">
                  High-Risk Niches We Handle
                </p>
                <span className="rounded-full bg-[#24243a] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white">
                  7 Niches
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {highRiskNiches.map((niche) => (
                  <span
                    key={niche}
                    className="rounded-full border border-[#d8def8] bg-[#f8faff] px-3.5 py-2 text-sm font-semibold text-[#2d3552]"
                  >
                    {niche}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-[1.65rem] border border-white/75 bg-white/86 p-4 shadow-[0_16px_40px_rgba(58,65,103,0.06)] sm:p-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#627096]">
                Our Services Include
              </p>
              <div className="mt-5 space-y-3.5">
                {serviceIncludes.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[1.2rem] border border-[#e9eeff] bg-[#f8faff] px-3.5 py-3 sm:px-4"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24243a] text-[0.68rem] font-semibold text-white">
                      +
                    </span>
                    <p className="text-sm font-semibold leading-6 text-[#2b3350]">{item}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[1.65rem] border border-white/75 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-4 shadow-[0_16px_40px_rgba(58,65,103,0.06)] sm:p-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#627096]">
                Working Note
              </p>
              <h3 className="mt-3 font-[family:var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-[#20263a]">
                Serious-client workflow.
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#616780] sm:text-base">
                Setup is planned only after the advance is received and the required account access is ready.
              </p>
              <div className="mt-5 rounded-[1.2rem] border border-[#e7ebff] bg-white px-4 py-3 text-sm font-semibold text-[#2b3350]">
                Payment starts with 50% advance and the remaining 50% is cleared after setup.
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-6 w-full max-w-6xl rounded-[2rem] border border-[#181324]/65 bg-[radial-gradient(circle_at_top,rgba(57,46,103,0.88)_0%,rgba(18,14,32,0.98)_46%,rgba(10,8,18,1)_100%)] px-3 py-6 text-white shadow-[0_24px_80px_rgba(17,10,35,0.28)] sm:px-6 sm:py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <div className="text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-white/42">
              Client Reviews
            </p>
            <h2 className="mt-3 font-[family:var(--font-display)] text-xl font-semibold tracking-[-0.04em] text-white sm:text-[2rem]">
              What clients say after working with ClosersGroups.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/62 sm:text-base">
              Real feedback from Telegram channel owners, course creators, and performance marketers across India.
            </p>
          </div>

          <div className="space-y-4">
            <TestimonialMarqueeRow testimonials={testimonialRows[0]} direction="right" />
            <TestimonialMarqueeRow testimonials={testimonialRows[1]} direction="left" />
          </div>
        </div>
      </section>

      <style>{`
        .brand-marquee-shell {
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
        }

        .brand-marquee-track {
          display: flex;
          width: max-content;
          gap: 1rem;
          will-change: transform;
        }

        .brand-marquee-track-left {
          animation: brand-marquee-left 28s linear infinite;
        }

        .brand-marquee-track-right {
          animation: brand-marquee-right 28s linear infinite;
        }

        .brand-marquee-group {
          display: flex;
          gap: 1rem;
        }

        .brand-logo-tile {
          display: inline-flex;
          min-width: 11rem;
          align-items: center;
          gap: 0.8rem;
          border-radius: 1.25rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          padding: 0.9rem 1rem;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
        }

        .brand-logo-mark {
          display: inline-flex;
          height: 2.65rem;
          width: 2.65rem;
          align-items: center;
          justify-content: center;
          border-radius: 0.9rem;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.16), rgba(135, 111, 230, 0.26));
          font-family: var(--font-display), sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: #f7f5ff;
        }

        .brand-logo-name {
          white-space: nowrap;
          font-family: var(--font-display), sans-serif;
          font-size: 0.97rem;
          font-weight: 600;
          letter-spacing: -0.03em;
          color: rgba(255, 255, 255, 0.94);
        }

        .testimonial-card {
          display: flex;
          width: 20rem;
          min-width: 20rem;
          flex-direction: column;
          gap: 0.95rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.045));
          padding: 1.1rem;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
        }

        .testimonial-stars {
          display: flex;
          gap: 0.18rem;
        }

        .testimonial-star-icon {
          width: 1.05rem;
          height: 1.05rem;
          color: #fbbf24;
        }

        .testimonial-copy {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.78;
          color: rgba(255, 255, 255, 0.86);
          font-style: italic;
        }

        .testimonial-meta {
          display: flex;
          flex-direction: column;
          gap: 0.22rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 0.9rem;
          margin-top: auto;
        }

        .testimonial-name {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
        }

        .testimonial-role {
          margin: 0;
          font-size: 0.78rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: rgba(255, 255, 255, 0.48);
        }

        @keyframes brand-marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 0.5rem));
          }
        }

        @keyframes brand-marquee-right {
          from {
            transform: translateX(calc(-50% - 0.5rem));
          }
          to {
            transform: translateX(0);
          }
        }

        @media (max-width: 640px) {
          .brand-marquee-shell {
            mask-image: none;
          }

          .brand-marquee-track,
          .brand-marquee-group {
            gap: 0.75rem;
          }

          .brand-logo-tile {
            min-width: 8.8rem;
            gap: 0.65rem;
            border-radius: 1rem;
            padding: 0.75rem 0.85rem;
          }

          .brand-logo-mark {
            height: 2.2rem;
            width: 2.2rem;
            border-radius: 0.75rem;
            font-size: 0.64rem;
          }

          .brand-logo-name {
            font-size: 0.88rem;
          }

          .testimonial-card {
            width: 16.5rem;
            min-width: 16.5rem;
            gap: 0.85rem;
            border-radius: 1.2rem;
            padding: 0.95rem;
          }

          .testimonial-star-icon {
            width: 0.9rem;
            height: 0.9rem;
          }

          .testimonial-copy {
            font-size: 0.88rem;
            line-height: 1.68;
          }

          .testimonial-name {
            font-size: 0.92rem;
          }

          .testimonial-role {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </main>
  );
}
