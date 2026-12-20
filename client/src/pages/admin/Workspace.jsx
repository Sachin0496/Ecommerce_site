import { useState } from 'react';
import { QueryClient, useQuery, useQueryClient } from '@tanstack/react-query';
import Button from '../../components/common/Button.jsx';
import { IconPlus } from '../../components/common/icons.jsx';
import { api } from '../../services/api.js';
import { Notice, textButton } from './Fields.jsx';
import Records from './Records.jsx';
import Editor from './Editor.jsx';

const sections = { products: 'Products', combos: 'Combos', orders: 'Orders', settings: 'Settings' };
const singular = { products: 'product', combos: 'combo', orders: 'order' };
const messageFor = error => error?.response?.data?.error || 'Something went wrong. Please try again.';

export default function Workspace({ token, onExpired }) {
  const publicCache = useQueryClient();
  // This cache belongs to this mounted session. No order or admin data enters the storefront cache.
  const [cache] = useState(() => new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0, refetchOnWindowFocus: false } },
  }));
  const [section, setSection] = useState('products');
  const [editor, setEditor] = useState(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState({});

  async function request(method, path, data, signal) {
    const headers = { Authorization: `Bearer ${token}` };
    if (data instanceof FormData) headers['Content-Type'] = 'multipart/form-data';
    try {
      const result = await api.request({ method, url: '/admin/' + path, headers, data, signal });
      return result.data;
    } catch (error) {
      if (error.response?.status === 401) onExpired();
      throw error;
    }
  }

  function resource(name, enabled = true) {
    return {
      queryKey: [name], enabled,
      queryFn: async ({ signal }) => (await request('get', name, undefined, signal))[name],
    };
  }
  const listing = useQuery(resource(section), cache);
  const products = useQuery(resource('products', section === 'combos'), cache);
  const editing = Boolean(editor) || section === 'settings';
  const loadError = listing.error || (section === 'combos' && products.error);
  const loading = listing.isPending || (section === 'combos' && products.isPending);

  function show(nextSection, nextEditor = null) {
    setSection(nextSection);
    setEditor(nextEditor);
    setFeedback({});
    window.scrollTo(0, 0);
  }

  async function write(method, id, body) {
    if (busy) return;
    setBusy(true);
    setFeedback({});
    try {
      await request(method, section + (id ? '/' + id : ''), body);
      await cache.invalidateQueries();
      publicCache.invalidateQueries();
      setEditor(null);
      setFeedback({ message: method === 'delete' ? 'Deleted successfully.' : 'Changes saved.' });
      if (section !== 'orders') window.scrollTo(0, 0);
    } catch (error) {
      setFeedback({ error: messageFor(error) });
    } finally {
      setBusy(false);
    }
  }

  async function upload(file) {
    const form = new FormData();
    form.append('image', file);
    const result = await request('post', 'upload', form);
    return result.imageUrl;
  }

  function remove(record) {
    const label = record.name || record.title || `order #${record.id} from ${record.customerName}`;
    if (window.confirm(`Delete ${label}? This cannot be undone.`)) write('delete', record.id);
  }

  const title = editor ? `${editor.id ? 'Edit' : 'Add'} ${singular[section]}` : sections[section];
  return (
    <main className="container pb-16">
      <nav aria-label="Administration" className="flex justify-between gap-1 border-b border-sand sm:justify-start sm:gap-10">
        {Object.entries(sections).map(([key, label]) => (
          <button key={key} disabled={busy} aria-current={section === key ? 'page' : undefined}
            className={`border-b-2 py-4 text-xs font-medium sm:text-sm ${section === key ? 'border-charcoal text-charcoal' : 'border-transparent text-taupe hover:text-charcoal'}`}
            onClick={() => { if (key !== section || editor) show(key); }}>{label}</button>
        ))}
      </nav>
      <div className="mb-6 mt-8 flex flex-wrap items-center justify-between gap-3">
        <div><p className="eyebrow text-bronze-dark">Store administration</p><h1 className="mt-1 text-display-sm">{title}</h1></div>
        {!editing && section !== 'orders' && (
          <Button variant="dark" disabled={busy || Boolean(loadError) || loading} onClick={() => show(section, {})}>
            <IconPlus width={16} height={16} /> Add {singular[section]}
          </Button>
        )}
      </div>
      {loadError ? (
        <div><Notice error={messageFor(loadError)} /><button className={textButton} onClick={() => cache.refetchQueries()}>Try again</button></div>
      ) : loading ? <p role="status" className="text-taupe">Loading {section}…</p> : editing ? (
        <Editor key={section + (editor?.id || '')} section={section} record={editor || listing.data || {}}
          products={products.data || []} upload={upload} busy={busy} feedback={feedback}
          onCancel={() => show(section)}
          onSave={data => write(editor && !editor.id ? 'post' : 'put', editor?.id, data)} />
      ) : (
        <Records key={section} section={section} records={listing.data} busy={busy} feedback={feedback}
          onEdit={record => show(section, record)} onDelete={remove}
          onStatus={(id, status) => write('patch', id, { status })}
          onRefresh={() => listing.refetch()} refreshing={listing.isFetching} />
      )}
    </main>
  );
}
