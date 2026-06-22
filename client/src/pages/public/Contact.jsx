import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import { IconPhone, IconMail, IconPin, IconWhatsApp, IconArrowRight } from '../../components/common/icons.jsx';
import { useSettings } from '../../services/queries.js';
import { whatsappLink } from '../../utils/whatsapp.js';

export default function Contact() {
  const { data: s } = useSettings();

  const actions = [
    s?.phoneNumber && { icon: IconPhone, label: 'Call us', value: s.phoneNumber, href: `tel:${s.phoneNumber}` },
    s?.whatsappNumber && { icon: IconWhatsApp, label: 'WhatsApp', value: 'Message us', href: whatsappLink(s.whatsappNumber, 'Hello SHONA GARMENTS'), external: true },
    s?.email && { icon: IconMail, label: 'Email', value: s.email, href: `mailto:${s.email}` },
    s?.googleMapsUrl && { icon: IconPin, label: 'Visit', value: 'Open in Maps', href: s.googleMapsUrl, external: true },
  ].filter(Boolean);

  return (
    <>
      <Seo title="Contact" description="Get in touch with SHONA GARMENTS — call, WhatsApp, email or visit." />

      <section className="border-b border-sand bg-soft-white py-16 md:py-24">
        <Container className="max-w-3xl">
          <Eyebrow>Get in touch</Eyebrow>
          <h1 className="mt-5 text-display-sm md:text-display-md text-balance">We're a message away</h1>
          <p className="mt-5 text-lg text-taupe">
            Questions on sizing, fabric, availability or trade pricing? Reach us
            on whichever is easiest.
          </p>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Actions */}
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2">
              {actions.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  target={a.external ? '_blank' : undefined}
                  rel={a.external ? 'noreferrer' : undefined}
                  className="group flex items-start gap-4 bg-ivory p-8 transition-colors hover:bg-beige"
                >
                  <span className="mt-0.5 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-sand text-bronze">
                    <a.icon width={20} height={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[11px] uppercase tracking-eyebrow text-taupe">{a.label}</span>
                    <span className="mt-1 block font-display text-xl text-charcoal">{a.value}</span>
                  </span>
                  <IconArrowRight width={16} height={16} className="mt-1 text-taupe transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </div>

            {s?.address && (
              <div className="mt-8 border-t border-sand pt-8">
                <span className="text-[11px] uppercase tracking-eyebrow text-taupe">Address</span>
                <p className="mt-2 max-w-md font-display text-xl leading-relaxed">{s.address}</p>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full overflow-hidden border border-sand bg-beige">
              {s?.googleMapsUrl ? (
                <a href={s.googleMapsUrl} target="_blank" rel="noreferrer" className="flex h-full w-full flex-col items-center justify-center gap-3 text-center transition-colors hover:bg-sand/40">
                  <IconPin width={32} height={32} className="text-bronze" />
                  <span className="font-display text-2xl">Find us on Maps</span>
                  <span className="text-[12px] uppercase tracking-wide text-taupe">Open location</span>
                </a>
              ) : (
                <div className="flex h-full items-center justify-center text-taupe">Location coming soon</div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
