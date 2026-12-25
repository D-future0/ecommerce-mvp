import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const trendCards = [
  {
    title: "Soft Structure",
    label: "The tailoring edit",
    href: "/collection/soft-structure",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "After Dark",
    label: "Occasion dressing",
    href: "/collection/after-dark",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Everyday Denim",
    label: "The denim room",
    href: "/collection/everyday-denim",
    image:
      "https://images.unsplash.com/photo-1538329972958-465d6d2144ed?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    title: "The Set Edit",
    label: "Two-piece energy",
    href: "/collection/the-set-edit",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
  },
];

const categoryCards = [
  {
    title: "New In",
    href: "/collection/new-in",
    image:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Dresses",
    href: "/collection/dresses",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Denim",
    href: "/collection/denim",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Occasion",
    href: "/collection/occasion",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Sets",
    href: "/collection/sets",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Accessories",
    href: "/collection/accessories",
    image:
      "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1100&q=85",
  },
];

const editCards = [
  {
    title: "The Everyday Edit",
    label: "Wear it on repeat",
    href: "/collection/the-everyday-edit",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Curve Edit",
    label: "Confident silhouettes",
    href: "/collection/the-curve-edit",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Active Edit",
    label: "Made to move",
    href: "/collection/the-active-edit",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Occasion Edit",
    label: "For the big plans",
    href: "/collection/the-occasion-edit",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
  },
];

const promotionCards = [
  {
    title: "The new season",
    eyebrow: "Fresh silhouettes",
    href: "/collection/the-new-season",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Weekend ready",
    eyebrow: "Easy layers",
    href: "/collection/weekend-ready",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "After dark",
    eyebrow: "The occasion edit",
    href: "/collection/after-dark",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=90",
  },
];

export function LandingHero() {
  return (
    <section className="relative min-h-[72svh] overflow-hidden bg-neutral-950 text-white">
      <Image
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90"
        alt="Woman in a modern monochrome fashion look"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      <div className="relative mx-auto flex min-h-[72svh] items-end px-5 pb-16 pt-24 sm:px-8 sm:pb-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-white/75">
            The new edit · 2026
          </p>
          <h1 className="text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
            Made for
            <br />
            your next
            <br />
            moment.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-6 text-white/80 sm:text-base">
            Fresh silhouettes, confident layers, and effortless pieces for wherever the day takes you.
          </p>
          <Link
            href="/search"
            className="mt-8 inline-flex items-center gap-3 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-lime-300"
          >
            Shop the edit
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LandingBenefits() {
  const benefits = [
    { icon: Truck, title: "Free delivery", text: "On orders over $100" },
    { icon: RotateCcw, title: "Easy returns", text: "30-day return window" },
    { icon: ShieldCheck, title: "Secure checkout", text: "Protected payments" },
  ];

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-neutral-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4 py-5 sm:px-8 first:sm:pl-0 last:sm:pr-0">
            <Icon size={20} strokeWidth={1.5} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em]">{title}</p>
              <p className="mt-1 text-xs text-neutral-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LandingPromotions() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between border-b border-black pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
              The latest stories
            </p>
            <h2 className="mt-2 text-3xl font-semibold uppercase tracking-[-0.04em] sm:text-5xl">
              Discover the edit
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] sm:flex"
          >
            Shop all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Link
            href={promotionCards[0].href}
            className="group relative min-h-[32rem] overflow-hidden bg-neutral-900 text-white lg:min-h-[42rem]"
          >
            <Image
              src={promotionCards[0].image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                {promotionCards[0].eyebrow}
              </p>
              <h3 className="mt-3 text-4xl font-semibold uppercase leading-none tracking-[-0.045em] sm:text-6xl">
                {promotionCards[0].title}
              </h3>
              <span className="mt-6 inline-flex items-center gap-2 border-b border-white pb-2 text-xs font-semibold uppercase tracking-[0.16em]">
                Shop the story <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {promotionCards.slice(1).map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative min-h-[20rem] overflow-hidden bg-neutral-900 text-white"
              >
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold uppercase leading-tight tracking-[-0.035em] sm:text-4xl">
                    {card.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrendReport() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between border-b border-black pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">Curated now</p>
            <h2 className="mt-2 text-3xl font-semibold uppercase tracking-[-0.04em] sm:text-5xl">The trend report</h2>
          </div>
          <Link href="/search" className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] sm:flex">
            View everything <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {trendCards.map((card) => (
            <Link key={card.title} href={card.href} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-neutral-500">{card.label}</p>
              <h3 className="mt-1 text-base font-semibold uppercase tracking-[-0.02em]">{card.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShopByEdit() {
  return (
    <section className="bg-neutral-100 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between border-b border-black pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Four ways to dress
            </p>
            <h2 className="mt-2 text-3xl font-semibold uppercase tracking-[-0.04em] sm:text-5xl">
              Shop by edit
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] sm:flex"
          >
            Explore all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {editCards.map((card) => (
            <Link key={card.title} href={card.href} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-300">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    {card.label}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold uppercase leading-tight sm:text-2xl">
                    {card.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShopByCategory() {
  return (
    <section className="bg-black px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between border-b border-white/30 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">Find your look</p>
            <h2 className="mt-2 text-3xl font-semibold uppercase tracking-[-0.04em] sm:text-5xl">Shop by category</h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.16em] text-white/55 sm:block">Six ways to wear it</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {categoryCards.map((card) => (
            <Link key={card.title} href={card.href} className="group relative aspect-[4/5] overflow-hidden bg-neutral-900">
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-7">
                <h3 className="text-xl font-semibold uppercase tracking-[-0.03em] sm:text-3xl">{card.title}</h3>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition group-hover:bg-lime-300">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EditorialCampaign() {
  return (
    <section className="bg-[#f1eee8] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <div className="relative min-h-[32rem] overflow-hidden lg:min-h-[42rem]">
          <Image
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=90"
            alt="Fashion campaign in a contemporary studio"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex min-h-[32rem] flex-col justify-between bg-lime-300 p-8 sm:p-12 lg:min-h-[42rem]">
          <p className="text-xs font-semibold uppercase tracking-[0.24em]">Campaign 01</p>
          <div>
            <h2 className="text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.055em] sm:text-7xl">
              Own the
              <br />
              room.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-6">
              Statement color, sculpted lines, and confidence-first dressing for your biggest plans.
            </p>
            <Link href="/search" className="mt-8 inline-flex items-center gap-3 border-b border-black pb-2 text-xs font-semibold uppercase tracking-[0.16em]">
              Explore the campaign <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingNewsletter() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px] border-y border-black py-12 sm:flex sm:items-end sm:justify-between sm:gap-12 sm:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">MUSE notes</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold uppercase leading-tight tracking-[-0.04em] sm:text-5xl">
            First look at every drop.
          </h2>
        </div>
        <form className="mt-8 flex max-w-xl flex-1 border-b border-black sm:mt-0">
          <label htmlFor="landing-email" className="sr-only">Email address</label>
          <input
            id="landing-email"
            type="email"
            required
            placeholder="YOUR EMAIL ADDRESS"
            className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-neutral-400"
          />
          <button type="submit" className="flex items-center gap-2 py-4 text-xs font-semibold uppercase tracking-[0.16em]">
            Join <ArrowRight size={15} />
          </button>
        </form>
      </div>
    </section>
  );
}
