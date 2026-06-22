import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Button from '../../components/common/Button.jsx';
import ImageFrame from '../../components/common/ImageFrame.jsx';
import { IconWhatsApp, IconCheck } from '../../components/common/icons.jsx';
import { useCombos, useSettings } from '../../services/queries.js';
import { formatPrice } from '../../utils/format.js';
import { whatsappLink, buildComboMessage } from '../../utils/whatsapp.js';

export default function Combos() {
  const { data: combos, isLoading } = useCombos();
  const { data: settings } = useSettings();

  const order = (combo) =>
    window.open(whatsappLink(settings?.whatsappNumber, buildComboMessage(combo)), '_blank', 'noopener');

  return (
    <>
      <Seo title="Combo Offers" description="Curated bundles from SHONA GARMENTS — buy together and save." />

      <section className="border-b border-sand bg-soft-white py-12 md:py-16">
        <Container>
          <Eyebrow>Bundles</Eyebrow>
          <h1 className="mt-4 text-display-sm md:text-display-md">Combo Offers</h1>
          <p className="mt-4 max-w-prose text-taupe">
            Thoughtfully paired pieces at a better-together price. Order any combo directly on WhatsApp.
          </p>
        </Container>
      </section>

      <Container className="py-14">
        {isLoading ? (
          <div className="grid gap-8 md:grid-cols-2">
            {[0, 1].map((i) => <div key={i} className="border border-sand"><ImageFrame src={null} ratio="16 / 10" /><div className="h-40" /></div>)}
          </div>
        ) : combos?.length ? (
          <div className="grid gap-8 md:grid-cols-2">
            {combos.map((combo, i) => {
              const save = combo.originalPrice - combo.comboPrice;
              return (
                <Reveal key={combo.id} delay={i * 80} className="flex flex-col border border-sand bg-soft-white">
                  <ImageFrame src={combo.imageUrl} alt={combo.title} ratio="16 / 10" />
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-display text-2xl md:text-3xl">{combo.title}</h2>
                      {combo.discountText && (
                        <span className="flex-none bg-beige px-3 py-1 text-[11px] uppercase tracking-wide text-bronze">
                          {combo.discountText}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-taupe">{combo.description}</p>

                    {combo.items?.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-sand pt-5">
                        {combo.items.map((it, idx) =>
                          it.product ? (
                            <li key={idx} className="flex items-center gap-2 text-sm text-charcoal">
                              <IconCheck width={15} height={15} className="text-bronze" />
                              {it.product.name}
                              {it.quantity > 1 ? ` × ${it.quantity}` : ''}
                            </li>
                          ) : null
                        )}
                      </ul>
                    )}

                    <div className="mt-auto pt-6">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-2xl text-charcoal">{formatPrice(combo.comboPrice)}</span>
                        <span className="text-sm text-taupe line-through">{formatPrice(combo.originalPrice)}</span>
                        {save > 0 && <span className="text-[12px] uppercase tracking-wide text-bronze">Save {formatPrice(save)}</span>}
                      </div>
                      <Button onClick={() => order(combo)} variant="primary" size="md" full className="mt-5">
                        <IconWhatsApp width={16} height={16} /> Order Combo on WhatsApp
                      </Button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="border border-sand py-24 text-center">
            <p className="font-display text-2xl">No combos available right now</p>
            <p className="mt-2 text-sm text-taupe">Check back soon for new bundles.</p>
          </div>
        )}
      </Container>
    </>
  );
}
