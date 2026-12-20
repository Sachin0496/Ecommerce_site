import { useState } from 'react';
import Button from '../../components/common/Button.jsx';
import { Check, Field, Notice, Panel, textButton, dangerButton } from './Fields.jsx';
import { categories, draftFor, payloadFor, newImage, newItem, newVariant, removeImage } from './records.js';
import ImageField from './ImageField.jsx';

const pair = 'grid min-w-0 gap-4 sm:grid-cols-2';
const price = { type: 'number', min: 0.01, step: 0.01, required: true };
const update = (rows, index, patch) => rows.map((row, i) => i === index ? { ...row, ...patch } : row);

function ProductFields({ draft, set, field, upload }) {
  const { variants, images } = draft;
  return (
    <>
      <Panel title="Pricing and availability">
        <div className={pair}>
          <Field label="Price (₹)" {...price} {...field('price')} />
          <Field label="Stock status" options={['Active', 'Disabled', 'Out of Stock']} {...field('stockStatus')} />
          <Field label="Gender" options={['Men', 'Women', 'Unisex']} {...field('gender')} />
          <Field label="Category" options={categories} {...field('category')} />
        </div>
        <Check label="Featured on the home page" checked={draft.isFeatured} onChange={value => set('isFeatured', value)} />
      </Panel>
      <Panel title="Sizes and colours">
        {variants.map((row, i) => (
          <div key={i} className="grid grid-cols-2 items-end gap-3 border-b border-sand pb-4 sm:grid-cols-[1fr_1.5fr_1fr_auto]">
            <Field label="Size" value={row.size} maxLength={50} required onChange={size => set('variants', update(variants, i, { size }))} />
            <Field label="Colour" value={row.color} maxLength={50} required onChange={color => set('variants', update(variants, i, { color }))} />
            <Field label="Stock quantity" type="number" required min="0" step="1" value={row.stockQuantity}
              onChange={stockQuantity => set('variants', update(variants, i, { stockQuantity }))} />
            {variants.length > 1 && <button className={dangerButton} type="button" aria-label={`Remove variant ${i + 1}`}
              onClick={() => set('variants', variants.filter((_, n) => i !== n))}>Remove</button>}
          </div>
        ))}
        <button type="button" className={textButton} disabled={variants.length >= 200} onClick={() => set('variants', [...variants, newVariant()])}>+ Add variant</button>
      </Panel>
      <Panel title="Product images">
        <p className="text-sm text-taupe">Use a JPEG, PNG or WebP file up to 5 MB, or enter an image URL. Choose one primary image for the catalogue.</p>
        {images.map((image, i) => (
          <fieldset key={i} className="min-w-0 space-y-3 border-b border-sand pb-4">
            <legend className="sr-only">Image {i + 1}</legend>
            <ImageField upload={upload} label={`Image ${i + 1}`} value={image.imageUrl} required
              onChange={imageUrl => set('images', update(images, i, { imageUrl }))}
              onRemove={() => set('images', removeImage(images, i))} />
            <Field label="Alt text" value={image.altText} maxLength={300} onChange={altText => set('images', update(images, i, { altText }))} />
            <div className="flex flex-wrap justify-between gap-2">
              <Check label="Primary image" type="radio" name="primary" checked={image.isPrimary}
                onChange={() => set('images', images.map((item, n) => ({ ...item, isPrimary: i === n })))} />
              {!image.imageUrl && images.length > 1 && (
                <button type="button" className={dangerButton} onClick={() => set('images', removeImage(images, i))}>Remove image</button>
              )}
            </div>
          </fieldset>
        ))}
        <button type="button" className={textButton} disabled={images.length >= 12} onClick={() => set('images', [...images, newImage()])}>+ Add image</button>
      </Panel>
    </>
  );
}

function ComboFields({ draft, set, field, products, upload }) {
  const { items } = draft;
  return (
    <>
      <Panel title="Combo pricing">
        <div className={pair}>
          <Field label="Original price (₹)" {...price} {...field('originalPrice')} />
          <Field label="Combo price (₹)" {...price} max={draft.originalPrice || undefined} {...field('comboPrice')} />
        </div>
        <Field label="Discount text" maxLength={300} placeholder="Save ₹250" {...field('discountText')} />
      </Panel>
      <Panel title="Included products">
        {!products.length && <p className="text-sm text-taupe">Add a product to the catalogue before saving a combo.</p>}
        {items.map((item, i) => (
          <div key={i} className="grid items-end gap-3 border-b border-sand pb-4 sm:grid-cols-[minmax(0,1fr)_7rem_auto]">
            <Field label="Product" required value={item.productId} onChange={productId => set('items', update(items, i, { productId }))}>
              <option value="">Select a product</option>
              {products.map(product => {
                const unavailable = !product.isActive || product.stockStatus !== 'Active';
                const used = items.some((other, index) => index !== i && Number(other.productId) === product.id);
                return <option key={product.id} value={product.id} disabled={used || (draft.isActive && unavailable)}>
                  {product.name}{unavailable ? ' (unavailable)' : ''}
                </option>;
              })}
            </Field>
            <Field label="Quantity" type="number" min="1" max="999" required value={item.quantity}
              onChange={quantity => set('items', update(items, i, { quantity }))} />
            {items.length > 1 && <button type="button" className={dangerButton} aria-label={`Remove item ${i + 1}`}
              onClick={() => set('items', items.filter((_, index) => index !== i))}>Remove</button>}
          </div>
        ))}
        <button type="button" disabled={items.length >= Math.min(50, products.length)} className={textButton}
          onClick={() => set('items', [...items, newItem()])}>+ Add item</button>
      </Panel>
      <Panel title="Combo image">
        <ImageField label="Combo image" {...field('imageUrl')} upload={upload} onRemove={() => set('imageUrl', '')} />
      </Panel>
    </>
  );
}

function SettingsFields({ field, upload, set }) {
  return (
    <>
      <Panel title="Contact details">
        <div className={pair}>
          <Field label="WhatsApp number" type="tel" maxLength={30} {...field('whatsappNumber')} hint="Include the country code." />
          <Field label="Phone number" type="tel" maxLength={30} {...field('phoneNumber')} />
          <Field label="Email" type="email" maxLength={254} {...field('email')} />
          <Field label="Google Maps URL" type="url" placeholder="https://…" maxLength={2048} {...field('googleMapsUrl')} />
        </div>
        <Field label="Address" rows={3} maxLength={1000} {...field('address')} />
      </Panel>
      <Panel title="Home page">
        <Field label="Hero title" maxLength={200} {...field('heroTitle')} />
        <Field label="Hero subtitle" rows={3} maxLength={500} {...field('heroSubtitle')} />
        <ImageField label="Banner image" {...field('heroBannerImage')} upload={upload} onRemove={() => set('heroBannerImage', '')} />
      </Panel>
      <Panel title="Store information">
        <Field label="About" rows={5} maxLength={10000} {...field('aboutContent')} />
        <Field label="Quality" rows={5} maxLength={10000} {...field('qualityContent')} />
        <Field label="Business information" rows={4} maxLength={10000} {...field('businessInfo')} />
      </Panel>
    </>
  );
}

export default function Editor({ section, record, products, upload, busy, feedback, onCancel, onSave }) {
  const [draft, setDraft] = useState(() => draftFor(section, record));
  const [uploading, setUploading] = useState(false);
  const set = (name, value) => setDraft(previous => ({ ...previous, [name]: value }));
  const field = name => ({ name, value: draft[name], onChange: value => set(name, value) });
  const label = { products: 'product', combos: 'combo', settings: 'settings' }[section];

  async function sendImage(file) {
    setUploading(true);
    try { return await upload(file); }
    finally { setUploading(false); }
  }

  const props = { draft, set, field, products, upload: sendImage };
  return (
    <form className="mx-auto max-w-4xl" onSubmit={event => {
      event.preventDefault();
      if (!busy && !uploading) onSave(payloadFor(section, draft));
    }}>
      <fieldset className="min-w-0 space-y-5" disabled={busy || uploading}>
        {section === 'settings' ? <SettingsFields {...props} /> : (
          <>
            <Panel title="Details">
              <div className={pair}>
                {section === 'products' ? <Field label="Product name" maxLength={200} required {...field('name')} />
                  : <Field label="Combo title" maxLength={200} required {...field('title')} />}
                <Field label="Slug" maxLength={200} placeholder="Generated automatically" {...field('slug')} />
              </div>
              <Field label="Description" rows={3} maxLength={5000} required {...field('description')} />
              <Check label="Active on the storefront" checked={draft.isActive} onChange={value => set('isActive', value)} />
            </Panel>
            {section === 'products' ? <ProductFields {...props} /> : <ComboFields {...props} />}
          </>
        )}
      </fieldset>
      <div className="sticky bottom-0 mt-5 space-y-2 border-t border-sand bg-ivory py-4">
        <Notice {...feedback} />
        <div className="flex flex-wrap justify-end gap-3">
          {section !== 'settings' && <Button type="button" variant="ghost" disabled={busy || uploading} onClick={onCancel}>Cancel</Button>}
          <Button variant="dark" disabled={busy || uploading}>{busy ? 'Saving…' : uploading ? 'Uploading…' : `Save ${label}`}</Button>
        </div>
      </div>
    </form>
  );
}
