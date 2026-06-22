import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Button from '../../components/common/Button.jsx';
import { useSettings } from '../../services/queries.js';

const SECTIONS = [
  { n: '01', title: 'Fabric quality', body: 'We select breathable, durable cloth that feels good against the skin and holds up to regular wear and washing.' },
  { n: '02', title: 'Manufacturing standards', body: 'Each batch is produced to a consistent standard, with attention to measurements, fit and fabric handling.' },
  { n: '03', title: 'Stitching quality', body: 'Seams are stitched cleanly and reinforced where it matters, so garments keep their shape over time.' },
  { n: '04', title: 'Comfort features', body: 'Relaxed cuts, soft finishes and considered details — clothing designed to be lived in, not just worn.' },
  { n: '05', title: 'Product durability', body: 'Materials and construction are chosen for longevity, reducing fading, stretching and wear.' },
  { n: '06', title: 'Finishing process', body: 'Every piece is pressed and finished before packing, so it arrives ready to wear.' },
  { n: '07', title: 'Quality checking', body: 'Garments are checked by hand for defects and finishing before they leave us.' },
];

export default function Quality() {
  const { data: settings } = useSettings();
  return (
    <>
      <Seo title="Quality" description="Fabric, construction and finishing standards at SHONA GARMENTS." />

      <section className="border-b border-sand bg-soft-white py-16 md:py-24">
        <Container className="max-w-3xl">
          <Eyebrow>Our Standards</Eyebrow>
          <h1 className="mt-5 text-display-sm md:text-display-md text-balance">
            Quality you can feel, made to last
          </h1>
          <p className="mt-6 text-lg text-taupe">
            {settings?.qualityContent ||
              'Every piece is cut from carefully sourced fabric, stitched to a consistent standard, and checked by hand before it reaches you.'}
          </p>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <div className="grid gap-x-12 gap-y-px overflow-hidden border border-sand bg-sand md:grid-cols-2">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.n} delay={(i % 2) * 80} className="flex gap-6 bg-ivory p-8 md:p-10">
              <span className="font-display text-3xl text-bronze">{s.n}</span>
              <div>
                <h2 className="font-display text-2xl">{s.title}</h2>
                <p className="mt-2 max-w-md text-sm text-taupe">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button to="/products" variant="dark" size="lg">Shop the Collection</Button>
        </div>
      </Container>
    </>
  );
}
