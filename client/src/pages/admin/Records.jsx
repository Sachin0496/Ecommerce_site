import { useState } from 'react';
import { formatPrice } from '../../utils/format.js';
import { dangerButton, Field, Notice, textButton } from './Fields.jsx';
import { orderStatuses } from './records.js';

function CatalogueRow({ record, onEdit, onDelete, busy }) {
  const name = record.name || record.title;
  const image = record.imageUrl || (record.images?.find(item => item.isPrimary) || record.images?.[0])?.imageUrl;
  const status = !record.isActive ? 'Hidden' : record.stockStatus || 'Active';
  return (
    <li className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 p-4 sm:grid-cols-[4rem_minmax(0,1fr)_auto_auto] sm:gap-6 sm:px-6">
      <div className="aspect-[4/5] w-full bg-beige">
        {image && <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />}
      </div>
      <div className="min-w-0">
        <h2 className="break-words text-2xl leading-tight">{name}</h2>
        <p className="mt-1 text-xs text-taupe">{record.category || `${record.items.length} products`} · {status}{record.isFeatured && ' · Featured'}</p>
      </div>
      <div className="col-start-2 text-sm font-medium tabular-nums sm:col-auto">{formatPrice(record.price ?? record.comboPrice)}</div>
      <div className="col-start-2 flex gap-5 sm:col-auto">
        <button className={textButton} disabled={busy} onClick={() => onEdit(record)} aria-label={`Edit ${name}`}>Edit</button>
        <button className={dangerButton} disabled={busy} onClick={() => onDelete(record)} aria-label={`Delete ${name}`}>Delete</button>
      </div>
    </li>
  );
}

function OrderRow({ record, busy, onDelete, onStatus }) {
  const { id, customerName, customerPhone, totalAmount, createdAt, status, items } = record;
  return (
    <li className="p-4 sm:px-6 sm:py-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 break-words">
          <p className="text-xs text-taupe">Order #{id} · {new Date(createdAt).toLocaleString('en-IN')}</p>
          <h2 className="mt-1 text-2xl leading-tight">{customerName}</h2>
          <span className="text-sm text-taupe">{customerPhone}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-semibold tabular-nums">{formatPrice(totalAmount)}</span>
          <Field label="Status" aria-label={`Status for order #${id}`} disabled={busy} value={status} options={orderStatuses} onChange={value => onStatus(id, value)} />
          <button disabled={busy} className={dangerButton} onClick={() => onDelete(record)} aria-label={`Delete order #${id}`}>Delete</button>
        </div>
      </div>
      <details className="mt-2">
        <summary className="cursor-pointer py-1 text-sm font-medium text-bronze-dark">Order items ({items.length})</summary>
        <ul className="mt-2 divide-y divide-sand border-t border-sand">
          {items.map(item => (
            <li key={item.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <div className="min-w-0 break-words">{item.productName}<p className="text-xs text-taupe">{item.selectedSize} · {item.selectedColor}</p></div>
              <span>{item.quantity} × {formatPrice(item.price)} = {formatPrice(item.subtotal)}</span>
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

export default function Records({ section, records, busy, feedback, onRefresh, refreshing, ...actions }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All statuses');
  const orders = section === 'orders';
  const Row = orders ? OrderRow : CatalogueRow;
  const visible = records.filter(record => {
    const fields = orders ? [record.id, record.customerName, record.customerPhone] : [record.name, record.title, record.category, record.slug];
    return (filter === 'All statuses' || filter === record.status) && fields.join(' ').toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-full max-w-sm">
          <Field type="search" label={`Search ${section}`} value={search} onChange={setSearch} placeholder={orders ? 'Order number, name or phone' : 'Name or slug'} />
        </div>
        {orders && <Field label="Order status" options={['All statuses', ...orderStatuses]} value={filter} onChange={setFilter} />}
        <div className="flex items-center gap-4 sm:ml-auto">
          <span className="text-sm text-taupe" role="status">{visible.length} of {records.length}</span>
          <button className={textButton} disabled={busy || refreshing} onClick={onRefresh}>{refreshing ? 'Refreshing…' : 'Refresh'}</button>
        </div>
      </div>
      <Notice {...feedback} />
      {visible.length ? (
        <ul className="divide-y divide-sand border border-sand bg-soft-white">
          {visible.map(record => <Row key={record.id} record={record} busy={busy} {...actions} />)}
        </ul>
      ) : <p className="border border-sand bg-soft-white px-4 py-12 text-center text-taupe">{records.length ? 'No matching records.' : `No ${section} yet.`}</p>}
    </div>
  );
}
