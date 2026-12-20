import { useState } from 'react';
import { Field, dangerButton, Notice } from './Fields.jsx';

export default function ImageField({ label, value, onChange, onRemove, upload, required = false }) {
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  async function choose(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > 5 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPEG, PNG or WebP image up to 5 MB.');
      return;
    }
    setError('');
    setUploading(true);
    try {
      onChange(await upload(file));
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed. Choose the file again.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4">
        {value && /^(https:\/\/|\/uploads\/)/.test(value) && (
          <img src={value} alt={label + ' preview'} referrerPolicy="no-referrer" className="h-24 w-20 bg-beige object-cover" />
        )}
        <label className="block min-w-0 flex-1 basis-48 text-sm font-medium">
          Upload {label.toLowerCase()}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choose}
            className="mt-2 block w-full text-sm font-normal text-taupe file:mr-3 file:cursor-pointer file:border file:border-sand file:bg-ivory file:px-3 file:py-2 file:text-sm file:text-charcoal" />
        </label>
        {value && <button type="button" className={dangerButton} onClick={() => { setError(''); onRemove(); }}>Remove image</button>}
      </div>
      {uploading && <p className="text-sm text-taupe" role="status">Uploading…</p>}
      <Notice error={error} />
      <Field label={label + ' URL'} value={value} required={required} onChange={onChange} placeholder="/uploads/… or https://…" />
    </div>
  );
}
