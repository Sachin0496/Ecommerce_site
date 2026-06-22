import { Link } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import SectionHeader from '../../components/common/SectionHeader.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Button from '../../components/common/Button.jsx';
import ImageFrame from '../../components/common/ImageFrame.jsx';
import CollectionCard from '../../components/product/CollectionCard.jsx';
import ProductGrid from '../../components/product/ProductGrid.jsx';
import { IconArrowRight } from '../../components/common/icons.jsx';
import { useFeatured, useCombos, useProducts, useSettings } from '../../services/queries.js';
import { formatPrice } from '../../utils/format.js';

// Pick a representative image for a category from the loaded product list.
function imageForCategory(products, category) {
  const p = products?.find((x) => x.category === category && x.primaryImage);
  return p?.primaryImage || null;
}

const QUALITY_POINTS = [
  { n: '01', title: 'Considered fabric', body: 'Soft, breathable cloth selected for how it feels and how it lasts.' },
  { n: '02', title: 'Clean construction', body: 'Consistent stitching and finishing, checked by hand before dispatch.' },
  { n: '03', title: 'Made to live in', body: 'Relaxed, tailored fits designed for everyday comfort, not occasion-only.' },
];

const WHY_POINTS = [
  { title: 'Direct pricing', body: 'No middle layers — fair pricing for retail, wholesale and bulk.' },
  { title: 'WhatsApp ordering', body: 'Browse here, order in a tap. No account, no checkout friction.' },
  { title: 'Made for India', body: 'Climate-right fabrics and sizing built for everyday wear.' },
  { title: 'Bulk & dealer ready', body: 'Stocked for retailers, dealers and large orders.' },
];

export default function Home() {
  const { data: featured, isLoading: loadingFeatured } = useFeatured();
  const { data: combos } = useCombos();
  const { data: products } = useProducts();
  const { data: settings } = useSettings();

  const heroTitle = settings?.heroTitle || 'Quiet luxury, made to live in.';
  const heroSubtitle =
    settings?.heroSubtitle ||
    'Premium night wear and casual wear for men and women — crafted for comfort, finished with care.';
  const heroImage = settings?.heroBannerImage || imageForCategory(products, "Women's Casual Wear");

  return (
    <>
      <Seo />

      {/* 01 — HERO */}
      <section className="relative overflow-hidden bg-ivory">
        <Container className="grid items-center gap-10 pb-16 pt-10 md:gap-14 md:pb-24 md:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:pr-8">
            <Eyebrow>Premium Garments · Est. SHONA</Eyebrow>
            <h1 className="mt-6 text-display-md leading-[1.02] tracking-tightish text-balance md:text-display-lg">
              {heroTitle}
            </h1>
            <p className="mt-6 max-w-md text-base text-taupe md:text-lg">
              {heroSubtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/products" variant="primary" size="lg">
                Shop Collection
              </Button>
              <Button to="/bulk-orders" variant="outline" size="lg">
                Bulk Orders
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-sand pt-6 text-[11px] uppercase tracking-wide text-taupe">
              <span>Men's & Women's</span>
              <span className="h-3 w-px bg-sand" />
              <span>Night & Casual</span>
              <span className="h-3 w-px bg-sand" />
              <span>Retail · Wholesale</span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative ml-auto w-full max-w-xl">
              <ImageFrame
                src={heroImage}
                alt="SHONA GARMENTS collection"
                ratio="4 / 5"
                eager
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Floating editorial caption card */}
              <div className="absolute -bottom-5 -left-3 hidden border border-sand bg-soft-white px-5 py-4 md:block">
                <p className="font-display text-lg leading-none">New Season</p>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-taupe">
                  The 2024 Collection
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — FEATURED COLLECTIONS */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeader
            index="01"
            eyebrow="Collections"
            title="Find your everyday"
            intro="Four edits across night and casual wear — for him and for her."
            linkTo="/products"
            linkLabel="View all"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Men's Night Wear", to: "/products/men", cat: "Men's Night Wear" },
              { title: "Men's Casual Wear", to: "/products/men", cat: "Men's Casual Wear" },
              { title: "Women's Night Wear", to: "/products/women", cat: "Women's Night Wear" },
              { title: "Women's Casual Wear", to: "/products/women", cat: "Women's Casual Wear" },
            ].map((c, i) => (
              <Reveal key={c.cat} delay={i * 70}>
                <CollectionCard
                  title={c.title.split(' ').slice(1).join(' ')}
                  subtitle={c.title.split(' ')[0]}
                  image={imageForCategory(products, c.cat)}
                  to={c.to}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 03 + 04 — MEN'S / WOMEN'S PREVIEW (asymmetric split) */}
      <section className="bg-beige py-20 md:py-28">
        <Container className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <CollectionCard
              title="The Men's Edit"
              subtitle="For Him"
              image={imageForCategory(products, "Men's Casual Wear")}
              to="/products/men"
              ratio="4 / 5"
              large
            />
          </Reveal>
          <Reveal delay={90}>
            <CollectionCard
              title="The Women's Edit"
              subtitle="For Her"
              image={imageForCategory(products, "Women's Casual Wear")}
              to="/products/women"
              ratio="4 / 5"
              large
            />
          </Reveal>
        </Container>
      </section>

      {/* 05 — FEATURED PRODUCTS */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeader
            index="02"
            eyebrow="Featured"
            title="Pieces we're loving"
            linkTo="/products"
            linkLabel="Shop all"
          />
          <div className="mt-12">
            <ProductGrid
              products={featured?.slice(0, 4)}
              loading={loadingFeatured}
              skeletonCount={4}
            />
          </div>
        </Container>
      </section>

      {/* 06 — COMBO OFFERS */}
      {combos?.length > 0 && (
        <section className="bg-charcoal py-20 text-soft-white md:py-28">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <span className="eyebrow text-bronze">
                  <span className="text-soft-white/60">03</span>
                  <span className="mx-3 inline-block h-px w-8 bg-bronze/60 align-middle" />
                  Combo Offers
                </span>
                <h2 className="mt-5 text-display-sm md:text-display-md text-soft-white">
                  Buy together, save together
                </h2>
              </div>
              <Link
                to="/combos"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-soft-white"
              >
                All combos
                <IconArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {combos.slice(0, 2).map((combo, i) => (
                <Reveal key={combo.id} delay={i * 90}>
                  <Link
                    to="/combos"
                    className="group grid grid-cols-5 items-stretch border border-soft-white/15 transition-colors hover:border-bronze"
                  >
                    <div className="col-span-2">
                      <ImageFrame src={combo.imageUrl} alt={combo.title} ratio="1 / 1" imgClassName="group-hover:scale-[1.04]" />
                    </div>
                    <div className="col-span-3 flex flex-col justify-center p-6">
                      <h3 className="font-display text-2xl text-soft-white">{combo.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-soft-white/60">{combo.description}</p>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="text-lg text-bronze">{formatPrice(combo.comboPrice)}</span>
                        <span className="text-sm text-soft-white/40 line-through">{formatPrice(combo.originalPrice)}</span>
                        {combo.discountText && (
                          <span className="text-[11px] uppercase tracking-wide text-soft-white/70">{combo.discountText}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 07 — QUALITY HIGHLIGHTS */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index="04">Quality & Make</Eyebrow>
            <h2 className="mt-5 text-display-sm md:text-display-md text-balance">
              Made well, meant to last
            </h2>
            <p className="mt-5 max-w-prose text-taupe">
              We focus on the details that wear well over time — honest fabrics,
              clean seams, and a finish you can feel.
            </p>
            <Button to="/quality" variant="outline" size="md" className="mt-8">
              Our Quality
            </Button>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-sand border-t border-sand">
              {QUALITY_POINTS.map((q, i) => (
                <Reveal key={q.n} delay={i * 80} className="flex gap-6 py-7">
                  <span className="font-display text-2xl text-bronze">{q.n}</span>
                  <div>
                    <h3 className="font-display text-xl">{q.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm text-taupe">{q.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 08 — WHY SHONA */}
      <section className="bg-beige py-20 md:py-28">
        <Container>
          <SectionHeader index="05" eyebrow="Why SHONA" title="A simpler way to buy" align="center" />
          <div className="mt-14 grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
            {WHY_POINTS.map((w, i) => (
              <Reveal key={w.title} delay={i * 70} className="bg-ivory p-8">
                <span className="font-display text-3xl text-bronze">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-xl">{w.title}</h3>
                <p className="mt-2 text-sm text-taupe">{w.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 09 — BULK + CONTACT CTA */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-5 md:grid-cols-2">
          <Reveal className="flex flex-col justify-between gap-8 border border-sand p-10">
            <div>
              <Eyebrow>For Trade</Eyebrow>
              <h2 className="mt-4 font-display text-3xl md:text-4xl">Bulk & dealer orders</h2>
              <p className="mt-3 max-w-sm text-taupe">
                Stocked for retailers, dealers and wholesale buyers. Share your
                requirement and we'll respond on WhatsApp.
              </p>
            </div>
            <Button to="/bulk-orders" variant="dark" size="md" className="self-start">
              Enquire Now
            </Button>
          </Reveal>

          <Reveal delay={90} className="flex flex-col justify-between gap-8 bg-charcoal p-10 text-soft-white">
            <div>
              <span className="eyebrow text-bronze">Visit / Call</span>
              <h2 className="mt-4 font-display text-3xl text-soft-white md:text-4xl">Talk to us</h2>
              <p className="mt-3 max-w-sm text-soft-white/60">
                Questions on sizing, fabric or availability? We're a message away.
              </p>
            </div>
            <Button to="/contact" variant="primary" size="md" className="self-start">
              Contact
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
