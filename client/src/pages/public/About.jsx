import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Button from '../../components/common/Button.jsx';
import { useSettings } from '../../services/queries.js';

export default function About() {
  const { data: settings } = useSettings();

  const intro =
    settings?.aboutContent ||
    'SHONA GARMENTS is a garment house built on a simple belief: everyday clothing deserves the same care as occasion wear.';

  return (
    <>
      <Seo title="About" description="The story, vision and commitment behind SHONA GARMENTS." />

      <section className="border-b border-sand bg-soft-white py-16 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Our Story</Eyebrow>
            <h1 className="mt-5 text-display-md leading-[1.04] tracking-tightish md:text-display-lg text-balance">
              Considered clothing for everyday life
            </h1>
          </div>
          <div className="flex items-end lg:col-span-5">
            <p className="text-lg text-taupe">{intro}</p>
          </div>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {[
            { t: 'Brand story', b: 'We began with a focus on night and casual wear — the clothes people actually live in. From fabric to finish, we keep the process honest and the quality consistent.' },
            { t: 'Our vision', b: 'To be a trusted garment brand known for comfort, quality and fair pricing — for retail customers and trade buyers alike.' },
            { t: 'Our mission', b: 'To make well-made, comfortable clothing accessible, and to make buying it as simple as a message.' },
            { t: 'Quality commitment', b: 'Every piece is checked by hand. We stand behind our make and our materials.' },
            { t: 'Manufacturing excellence', b: 'Produced to a consistent standard with attention to measurements, stitching and finishing.' },
            { t: 'Customer trust', b: 'No inflated claims, no pressure. Clear information, real products, and a direct line to us on WhatsApp.' },
          ].map((s, i) => (
            <Reveal key={s.t} delay={(i % 2) * 80} className="border-t border-sand pt-7">
              <h2 className="font-display text-2xl md:text-3xl">{s.t}</h2>
              <p className="mt-3 max-w-prose text-taupe">{s.b}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-5 border-t border-sand pt-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl">See the collection for yourself</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/products" variant="dark" size="lg">Shop Now</Button>
            <Button to="/bulk-orders" variant="outline" size="lg">Bulk Orders</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
