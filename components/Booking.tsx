'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { full, WA, WA_BOOK, WA_NUMBER, IG_DM, PHONE_DISPLAY } from '@/lib/site';
import Magnetic from './Magnetic';
import { FORM_EVENTS } from '@/lib/events';

gsap.registerPlugin(ScrollTrigger);


const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></svg>
);
export const IgIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);
export { WaIcon };

export default function Booking() {
  const root = useRef<HTMLElement>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.book-card', { clipPath: 'inset(12% 8% 12% 8% round 40px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 30px)', ease: 'none',
        scrollTrigger: { trigger: '.book-card', start: 'top bottom', end: 'top 30%', scrub: true },
      });
      gsap.fromTo('.book-bg', { yPercent: -10, scale: 1.15 }, {
        yPercent: 10, scale: 1.15, ease: 'none',
        scrollTrigger: { trigger: '.book-card', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from('.book-copy > *', { y: 50, opacity: 0, stagger: 0.08, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.book-card', start: 'top 60%' } });
      gsap.from('.book-form', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.book-card', start: 'top 55%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.dataset.via || 'wa';
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    if (!name) { setNote('Please enter your name.'); (e.currentTarget.elements.namedItem('name') as HTMLInputElement).focus(); return; }
    const text = [
      'Hi Naushad Virani Pictures! I would like to check availability.',
      'Name: ' + name,
      'Date: ' + (f.get('date') || 'TBD'),
      'Venue: ' + (String(f.get('venue') || '').trim() || 'TBD'),
      'Events: ' + (f.getAll('events').join(', ') || 'Not sure yet'),
      String(f.get('msg') || '').trim(),
    ].filter(Boolean).join('\n');
    if (via === 'wa') {
      setNote('Opening WhatsApp with your message…');
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      return;
    }
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch {}
    setNote(copied ? 'Message copied! Paste it in the Instagram chat that just opened.' : 'Instagram is opening. Please send us your date, venue and events.');
    window.open(IG_DM, '_blank', 'noopener');
  };

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="book-card">
        <div className="book-bg-wrap"><div className="book-bg" style={{ backgroundImage: `url(${full(48)})` }} /></div>
        <div className="book-shade" />
        <div className="book-inner">
          <div className="book-copy">
            <p className="book-badge"><span className="live" />Now booking 2027</p>
            <h2 className="book-title">Let's capture your<br /><em>best moments.</em></h2>
            <p className="book-text">Dates fill up fast. Tell us your date and events and we'll reply on WhatsApp with availability and a quotation.</p>
            <div className="book-actions">
              <Magnetic><a href={WA_BOOK} target="_blank" rel="noopener" className="btn-wa"><WaIcon /><span>Book on WhatsApp</span></a></Magnetic>
              <Magnetic><a href={IG_DM} target="_blank" rel="noopener" className="btn-ig"><IgIcon /><span>Instagram</span></a></Magnetic>
            </div>
            <p className="book-number">or call / text <a href={WA} target="_blank" rel="noopener">{PHONE_DISPLAY}</a></p>
            <ul className="book-points">
              <li>Weddings &amp; events of every culture</li>
              <li>Colour + black &amp; white</li>
              <li>Available for travel</li>
            </ul>
          </div>

          <form className="form book-form" onSubmit={submit} noValidate>
            <p className="form-title">Send your details <em>in 30 seconds</em></p>
            <div className="row2">
              <label>Your name<input name="name" required placeholder="Full name" autoComplete="name" /></label>
              <label>Event date<input name="date" type="date" /></label>
            </div>
            <label>Venue / city<input name="venue" placeholder="Venue or city" /></label>
            <fieldset>
              <legend>Events (pick all that apply)</legend>
              {FORM_EVENTS.map((g) => (
                <div className="chip-group" key={g.title}>
                  <p className="chip-group-title">{g.title}</p>
                  {g.items.map((ev) => (
                    <label className="chip" key={ev}><input type="checkbox" name="events" value={ev} /><span>{ev}</span></label>
                  ))}
                </div>
              ))}
            </fieldset>
            <label>Message<textarea name="msg" rows={2} placeholder="Tell us about your celebration and traditions" /></label>
            <button type="submit" className="send-wa" data-via="wa"><WaIcon /> Send on WhatsApp</button>
            <button type="submit" className="form-alt" data-via="ig">or send on Instagram</button>
            <p className="form-note" role="status">{note}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
