import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import { api } from '../../services/api.js';
import { Field, Notice, textButton } from './Fields.jsx';
import Workspace from './Workspace.jsx';

function SignIn({ onSuccess, expired }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(expired ? 'Your session has expired. Sign in again.' : '');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/admin/login', { identifier: identifier.trim(), password });
      onSuccess(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not sign in. Check your connection and try again.');
      setBusy(false);
    }
  }

  return (
    <main className="container grid min-h-[73vh] place-items-center py-12">
      <form className="w-full max-w-md border border-sand bg-soft-white p-6 sm:p-10" onSubmit={submit}>
        <p className="eyebrow text-bronze-dark">Store administration</p>
        <h1 className="mb-7 mt-2 text-display-sm">Sign in</h1>
        <div className="space-y-5">
          <Field label="Username or email" name="identifier" value={identifier} onChange={setIdentifier} autoComplete="username" required />
          <Field label="Password" name="password" type="password" value={password} onChange={setPassword} autoComplete="current-password" required />
          <Notice error={error} />
          <Button variant="dark" full disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
        </div>
      </form>
    </main>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null);
  const [expired, setExpired] = useState(false);
  function signOut(timedOut) {
    if (!timedOut) {
      // A network error must not prevent local sign-out.
      api.post('/admin/logout', {}, { headers: { Authorization: `Bearer ${session.token}` } }).catch(() => {});
    }
    setSession(null);
    setExpired(timedOut);
  }

  return (
    <>
      <Helmet><title>Admin — SHONA GARMENTS</title><meta name="robots" content="noindex, nofollow" /></Helmet>
      <header className="border-b border-sand bg-soft-white">
        <div className="container flex min-h-20 items-center justify-between gap-4">
          <Link to="/" className="flex flex-col leading-none" aria-label="SHONA GARMENTS home">
            <span className="font-display text-2xl tracking-[0.18em]">SHONA</span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-taupe">Garments</span>
          </Link>
          <div className="flex min-w-0 items-center gap-5">
            {session && <span className="hidden truncate text-sm text-taupe sm:block">{session.admin.username}</span>}
            <Link className={textButton} to="/" target="_blank" rel="noreferrer">View store</Link>
            {session && <button className={textButton} onClick={() => signOut(false)}>Sign out</button>}
          </div>
        </div>
      </header>
      {session
        ? <Workspace token={session.token} onExpired={() => signOut(true)} />
        : <SignIn expired={expired} onSuccess={setSession} />}
    </>
  );
}
