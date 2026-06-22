import { useState } from 'react';
import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import Button from '../../components/common/Button.jsx';
import { IconWhatsApp, IconCheck } from '../../components/common/icons.jsx';
import { useSettings } from '../../services/queries.js';
import { whatsappLink, buildBulkMessage } from '../../utils/whatsapp.js';

const FOR = ['Dealers', 'Retailers', 'Wholesale buyers', 'Bulk buyers'];

export default function BulkOrders() {
  const { data: settings } = useSettings();
  const [form, setForm] = useState({ name: '', company: '', phone: '', details: '' });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const valid = form.name.trim() && form.phone.trim().length >= 5;

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    const msg = buildBulkMessage(form);
    window.open(whatsappLink(settings?.whatsappNumber, msg), '_blank', 'noopener');
  };

  return (
    <>
      <Seo title="Bulk Orders" description="Wholesale, dealer and bulk enquiries for SHONA GARMENTS." />

      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-20">
        {/* Left — pitch */}
        <div className="lg:col-span-5">
          <Eyebrow>For Trade</Eyebrow>
          <h1 className="mt-5 text-display-sm md:text-display-md text-balance">
            Bulk & wholesale orders
          </h1>
          <p className="mt-6 max-w-prose text-taupe">
            We supply retailers, dealers and wholesale buyers with the same quality
            we put into every piece. Share your requirement and we'll respond on
            WhatsApp with availability and trade pricing.
          </p>

          <ul className="mt-8 space-y-3">
            {FOR.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-charcoal">
                <IconCheck width={16} height={16} className="text-bronze" /> {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — form */}
        <div className="lg:col-span-7">
          <form onSubmit={submit} className="border border-sand bg-soft-white p-8 md:p-10">
            <h2 className="font-display text-2xl">Send an enquiry</h2>
            <p className="mt-2 text-sm text-taupe">Opens WhatsApp with your details pre-filled.</p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field label="Name *" value={form.name} onChange={set('name')} placeholder="Your name" />
              <Field label="Company name" value={form.company} onChange={set('company')} placeholder="Business / shop name" />
            </div>
            <div className="mt-5">
              <Field label="Phone number *" value={form.phone} onChange={set('phone')} placeholder="WhatsApp / phone" type="tel" />
            </div>
            <div className="mt-5">
              <label className="block">
                <span className="mb-1.5 block text-[11px] uppercase tracking-eyebrow text-charcoal">Requirement details</span>
                <textarea
                  value={form.details}
                  onChange={set('details')}
                  rows={5}
                  placeholder="Products, quantities, sizes, timeline…"
                  className="w-full resize-none border border-sand bg-ivory px-4 py-3 text-sm placeholder:text-taupe focus:border-charcoal focus:outline-none"
                />
              </label>
            </div>

            <Button as="button" type="submit" variant="primary" size="lg" full disabled={!valid} className="mt-7">
              <IconWhatsApp width={16} height={16} /> Send Enquiry on WhatsApp
            </Button>
          </form>
        </div>
      </Container>
    </>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-eyebrow text-charcoal">{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border border-sand bg-ivory px-4 py-3 text-sm placeholder:text-taupe focus:border-charcoal focus:outline-none"
      />
    </label>
  );
}
