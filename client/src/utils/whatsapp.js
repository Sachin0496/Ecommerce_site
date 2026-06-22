import { formatPrice } from './format.js';

// Strips non-digits so wa.me always gets a clean number.
function cleanNumber(num = '') {
  return String(num).replace(/\D/g, '');
}

export function whatsappLink(number, message) {
  const n = cleanNumber(number);
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

// Builds the exact order message format from PRD §9.3.
export function buildOrderMessage({ customerName, customerPhone, items }) {
  const lines = ['New Order - SHONA GARMENTS', '', `Customer Name: ${customerName}`, `Customer Phone: ${customerPhone}`, '', 'Order Details:', ''];

  let totalQty = 0;
  let totalAmount = 0;

  items.forEach((it, i) => {
    const subtotal = it.price * it.quantity;
    totalQty += it.quantity;
    totalAmount += subtotal;
    lines.push(`${i + 1}. Product Name: ${it.name}`);
    if (it.size) lines.push(`   Size: ${it.size}`);
    if (it.color) lines.push(`   Color: ${it.color}`);
    lines.push(`   Quantity: ${it.quantity}`);
    lines.push(`   Price: ${formatPrice(it.price)}`);
    lines.push(`   Subtotal: ${formatPrice(subtotal)}`);
    lines.push('');
  });

  lines.push(`Total Quantity: ${totalQty}`);
  lines.push(`Total Amount: ${formatPrice(totalAmount)}`);
  lines.push('');
  lines.push('Please confirm availability and order details.');

  return lines.join('\n');
}

// Single product quick-order (from product detail page).
export function buildProductMessage({ name, size, color, quantity, price }) {
  return buildOrderMessage({
    customerName: '',
    customerPhone: '',
    items: [{ name, size, color, quantity, price }],
  });
}

// Bulk enquiry format from PRD §8.11.
export function buildBulkMessage({ name, company, phone, details }) {
  return [
    'Bulk Order Enquiry - SHONA GARMENTS',
    '',
    `Name: ${name || ''}`,
    `Company Name: ${company || ''}`,
    `Phone Number: ${phone || ''}`,
    `Requirement Details: ${details || ''}`,
  ].join('\n');
}

// Combo order format.
export function buildComboMessage(combo) {
  const lines = [
    'Combo Order - SHONA GARMENTS',
    '',
    `Combo: ${combo.title}`,
  ];
  if (combo.items?.length) {
    lines.push('Included:');
    combo.items.forEach((it) => {
      if (it.product) lines.push(`   - ${it.product.name} x${it.quantity}`);
    });
  }
  lines.push('');
  lines.push(`Combo Price: ${formatPrice(combo.comboPrice)}`);
  lines.push('');
  lines.push('Please confirm availability and order details.');
  return lines.join('\n');
}
