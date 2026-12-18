const BASE = import.meta.env.VITE_API_URL || '';

export async function sendContact(payload) {
  let res;
  try {
    res = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, error: 'Could not reach the server. Please check your connection and try again.' };
  }
  let data = {};
  try { data = await res.json(); } catch { /* non-JSON response */ }
  if (res.ok && data.ok) return { ok: true };
  return { ok: false, errors: data.errors, error: data.error || 'Something went wrong. Please try again.' };
}
