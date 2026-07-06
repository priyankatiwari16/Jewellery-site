import { useState } from 'react';
import toast from 'react-hot-toast';
import { MapPin, Phone, Mail, Clock, Loader2, MessageCircle } from 'lucide-react';
import { submitEnquiry } from '../utils/api';
import { CATEGORIES } from '../data/catalog';
import { BUSINESS } from '../config';

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', interest: 'General Enquiry', message: '' });
  const [busy, setBusy] = useState(false);
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone) return toast.error('Name and mobile are required.');
    setBusy(true);
    try {
      await submitEnquiry(form);
      toast.success('Thank you! We will reach out to you shortly. 💐');
      setForm({ fullName: '', phone: '', email: '', interest: 'General Enquiry', message: '' });
    } catch (err) {
      toast.error(err.message || 'Could not send enquiry.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-gradient-to-r from-maroon to-maroon-dark py-12 text-center text-cream">
        <h1 className="font-serif text-4xl">Visit or Contact Us</h1>
        <p className="mt-2 text-cream/80">We'd love to help you find the perfect piece.</p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
        {/* Info + map */}
        <div>
          <div className="space-y-4">
            <Info icon={<MapPin size={20} />} title="Showroom" text={`${BUSINESS.address}, ${BUSINESS.city}`} />
            <Info icon={<Phone size={20} />} title="Call / WhatsApp" text={BUSINESS.phoneDisplay} href={`tel:${BUSINESS.phone}`} />
            <Info icon={<Mail size={20} />} title="Email" text={BUSINESS.email} />
            <Info icon={<Clock size={20} />} title="Opening Hours" text={BUSINESS.hours} />
          </div>

          <a
            href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20Priyanka%20Jewellery`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-semibold text-white"
          >
            <MessageCircle size={17} /> Chat on WhatsApp
          </a>

          <div className="mt-6 overflow-hidden rounded-2xl border border-gold-light/60">
            <iframe
              title="Priyanka Jewellery Location"
              src="https://www.google.com/maps?q=Pandri+Bus+Stand+Raipur&output=embed"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </div>

        {/* Enquiry form */}
        <div className="rounded-2xl border border-gold-light/60 bg-white p-7 shadow-card">
          <h2 className="font-serif text-2xl text-maroon">Book an Appointment / Enquiry</h2>
          <p className="mt-1 text-sm text-gray-500">Fill this and our team will get in touch.</p>
          <form onSubmit={submit} className="mt-5 space-y-4">
            <Field label="Full Name *" value={form.fullName} onChange={upd('fullName')} placeholder="Your name" />
            <Field label="Mobile Number *" value={form.phone} onChange={upd('phone')} placeholder="9876543210" type="tel" />
            <Field label="Email" value={form.email} onChange={upd('email')} placeholder="you@email.com" type="email" />
            <div>
              <label className="text-sm font-medium text-gray-700">Interested In</label>
              <select
                value={form.interest}
                onChange={upd('interest')}
                className="mt-1 w-full rounded-lg border border-gold-light bg-cream px-3 py-2.5 text-sm outline-none focus:border-maroon"
              >
                <option>General Enquiry</option>
                {CATEGORIES.map((c) => <option key={c.slug}>{c.name}</option>)}
                <option>Bridal Collection</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Message</label>
              <textarea
                value={form.message}
                onChange={upd('message')}
                rows={3}
                placeholder="Tell us what you're looking for…"
                className="mt-1 w-full rounded-lg border border-gold-light bg-cream px-3 py-2.5 text-sm outline-none focus:border-maroon"
              />
            </div>
            <button
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-maroon py-3 text-sm font-semibold text-white hover:bg-maroon-dark disabled:opacity-60"
            >
              {busy && <Loader2 size={16} className="animate-spin" />} Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const Info = ({ icon, title, text, href }) => (
  <div className="flex gap-4 rounded-xl border border-gold-light/60 bg-cream p-4">
    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-maroon text-gold-light">{icon}</div>
    <div>
      <p className="text-sm font-semibold text-maroon">{title}</p>
      {href ? <a href={href} className="text-sm text-gray-600 hover:text-maroon">{text}</a> : <p className="text-sm text-gray-600">{text}</p>}
    </div>
  </div>
);

function Field({ label, type = 'text', ...rest }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        {...rest}
        className="mt-1 w-full rounded-lg border border-gold-light bg-cream px-3 py-2.5 text-sm outline-none focus:border-maroon"
      />
    </div>
  );
}
