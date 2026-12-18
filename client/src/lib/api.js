const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

/** Free hosting puts the API to sleep. Ping it as soon as the site loads so it is awake by the time someone submits. */
export function warmUp() {
  if (!BASE) return;
  fetch(`${BASE}/api/health`, { mode: 'cors' }).catch(() => {});
}

export async function sendContact(payload) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 70000); // cold starts can take ~50s
  let res;
  try {
    res = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
  } catch (e) {
    return {
      ok: false,
      error: e.name === 'AbortError'
        ? 'The server is taking a while to wake up. Please try again in a moment.'
        : 'Could not reach the server. Please check your connection and try again.',
    };
  } finally {
    clearTimeout(timer);
  }
  let data = {};
  try { data = await res.json(); } catch { /* non-JSON response */ }
  if (res.ok && data.ok) return { ok: true };
  return { ok: false, errors: data.errors, error: data.error || 'Something went wrong. Please try again.' };
}