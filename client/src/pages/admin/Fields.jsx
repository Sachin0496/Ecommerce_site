import { useId } from 'react';

export const inputClass = 'block w-full min-w-0 rounded-none border border-sand bg-soft-white px-3 py-2.5 text-base leading-6 text-charcoal placeholder:text-taupe focus:border-bronze-dark sm:text-sm';
export const textButton = 'inline-flex min-h-10 items-center gap-1 text-sm font-medium text-bronze-dark underline-offset-4 hover:underline disabled:opacity-50';
export const dangerButton = textButton.replace('text-bronze-dark', 'text-red-800');

export function Field({ label, value, onChange, options, rows, hint, children, ...props }) {
  const id = useId();
  const attributes = {
    ...props, id, className: inputClass, value,
    onChange: event => onChange(event.target.value),
    'aria-describedby': hint ? id + '-hint' : undefined,
  };
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-sm font-medium" htmlFor={id}>{label}</label>
      {options || children ? (
        <select {...attributes}>
          {children || options.map(option => <option key={option}>{option}</option>)}
        </select>
      ) : rows ? <textarea {...attributes} rows={rows} /> : <input {...attributes} />}
      {hint && <p id={id + '-hint'} className="mt-1 text-xs leading-5 text-taupe">{hint}</p>}
    </div>
  );
}

export function Check({ label, checked, onChange, ...props }) {
  return (
    <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium">
      <input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)}
        className="h-4 w-4 accent-charcoal" {...props} />
      {label}
    </label>
  );
}

export function Panel({ title, children }) {
  return (
    <section className="min-w-0 border border-sand bg-soft-white px-4 py-5 sm:p-7">
      <h2 className="mb-5 font-display text-3xl leading-tight">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Notice({ error, message }) {
  if (!error && !message) return null;
  return (
    <p className={`break-words border px-4 py-3 text-sm ${error ? 'border-red-200 bg-red-50 text-red-900' : 'border-green-200 bg-green-50 text-green-900'}`}
      role={error ? 'alert' : 'status'}>{error || message}</p>
  );
}
