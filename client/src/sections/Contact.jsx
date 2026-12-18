import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { INDUSTRIES, CONTACT } from '../data/content';
import { sendContact } from '../lib/api';
import { MaskLines, Roll } from '../components/Text';
import Magnetic from '../components/Magnetic';

const PROMPTS = ['We run everything on spreadsheets', 'We need a booking system', 'Our team needs a portal', 'Can you connect our tools?', 'We have an idea for a platform'];
const EMPTY = { name: '', email: '', phone: '', industry: '', message: '', website: '' };

function Field({ id, label, type = 'text', area, inputRef, value, onChange, error, ...p }) {
  const common = { id, value, onChange, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-e` : undefined, className: 'field', ...p };
  return (
    <div>
      <label htmlFor={id} className="mono block opacity-60">{label}</label>
      {area ? <textarea ref={inputRef} rows={3} {...common} /> : <input type={type} {...common} />}
      {error && <p id={`${id}-e`} className="err" role="alert">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const { search } = useLocation();
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [serverMsg, setServerMsg] = useState('');
  const msg = useRef(null);

  useEffect(() => {
    const q = new URLSearchParams(search);
    const slug = q.get('industry');
    const ind = INDUSTRIES.find((i) => i.slug === slug);
    if (ind) setF((x) => ({ ...x, industry: ind.name, message: x.message || `Hi — we're in ${ind.name} and would like to talk about ` }));
  }, [search]);

  const set = (k) => (e) => { setF((x) => ({ ...x, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };
  const prompt = (p) => { setF((x) => ({ ...x, message: `Hi — ${p.toLowerCase()}. ` })); setTimeout(() => { msg.current?.focus(); msg.current?.setSelectionRange(999, 999); }, 0); };

  const validate = () => {
    const e = {};
    if (f.name.trim().length < 2) e.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
    if (f.phone && !/^[0-9+()\-\s]{6,40}$/.test(f.phone)) e.phone = 'Digits, spaces, + ( ) - only.';
    if (f.message.trim().length < 10) e.message = 'A few more words please — at least 10 characters.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { document.querySelector('#contact [aria-invalid="true"]')?.focus(); return; }
    setStatus('sending'); setServerMsg('');
    const res = await sendContact({ ...f, source: 'website' });
    if (res.ok) { setStatus('ok'); setF(EMPTY); return; }
    if (res.errors) setErrors(res.errors);
    setServerMsg(res.error || 'Please check the highlighted fields.');
    setStatus('error');
  };

  return (
    <section id="contact" data-nav-theme="ink" className="relative bg-ink px-[var(--pad)] pb-[14vh] pt-[16vh] text-bone">
      <p className="mono mb-5 text-vermilion">(08) Start a project</p>
      <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <MaskLines as="h2" className="display text-[clamp(3.2rem,8.4vw,10rem)]" lines={['Tell us', <>what’s still</>, <>on <span className="serif text-vermilion" style={{ fontSize: '1.08em' }}>paper.</span></>]} />
          <p className="mono mb-3 mt-10 opacity-60">Or start with one of these</p>
          <ul className="flex flex-wrap gap-2">{PROMPTS.map((p) => <li key={p}><button type="button" className="chip" onClick={() => prompt(p)}>{p} ↗</button></li>)}</ul>
          <div className="mono mt-12 grid gap-1.5 opacity-80">
            <span>{CONTACT.city}</span>
            <a href={`mailto:${CONTACT.email}`} className="w-fit hover:text-vermilion">{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="w-fit hover:text-vermilion">{CONTACT.phone}</a>
          </div>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {status === 'ok' ? (
              <motion.div key="ok" role="status" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid h-full content-center gap-5 border-[1.5px] border-vermilion p-8">
                <span className="display text-[clamp(3rem,6vw,6rem)] text-vermilion">Received.</span>
                <p className="serif text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.1]">Thank you — your message is in. We’ll reply to you by email.</p>
                <button type="button" className="btn btn--ghost w-fit" onClick={() => setStatus('idle')}>Send another message</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-7" aria-label="Contact form">
                <Field id="name" label="Your name" autoComplete="name" placeholder="Full name" value={f.name} onChange={set('name')} error={errors.name} />
                <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@company.com" value={f.email} onChange={set('email')} error={errors.email} />
                <Field id="phone" label="Phone (optional)" type="tel" autoComplete="tel" placeholder="+91" value={f.phone} onChange={set('phone')} error={errors.phone} />
                <div>
                  <p className="mono mb-3 opacity-60" id="ind-l">Your industry</p>
                  <div className="flex flex-wrap gap-2" role="group" aria-labelledby="ind-l">
                    {[...INDUSTRIES.map((i) => i.name), 'Something else'].map((n) => <button key={n} type="button" className="chip" aria-pressed={f.industry === n} onClick={() => setF((x) => ({ ...x, industry: x.industry === n ? '' : n }))}>{n}</button>)}
                  </div>
                </div>
                <Field id="message" label="What would you like to fix?" area inputRef={msg} placeholder="Tell us how the work runs today…" value={f.message} onChange={set('message')} error={errors.message} />
                {/* honeypot — hidden from people, bots fill it */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>
                {status === 'error' && <p className="err" role="alert">{serverMsg}</p>}
                <div>
                  <Magnetic><button type="submit" className="btn" disabled={status === 'sending'} data-cursor="Send" style={{ fontSize: '1.05rem', padding: '1.3rem 2.2rem' }}>
                    <Roll>{status === 'sending' ? 'Sending…' : 'Send message'}</Roll><span aria-hidden="true">→</span>
                  </button></Magnetic>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
