import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { loginUser, signupUser, isBackendConfigured } from '../utils/api';
import { useAuthStore } from '../store/authStore';
import ProductImage from '../components/ProductImage';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', identifier: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === 'signup') {
        if (!form.fullName || !form.email || !form.phone || !form.password) {
          throw new Error('Please fill in all fields.');
        }
        if (!/^\d{10}$/.test(form.phone.replace(/\D/g, '').slice(-10))) {
          throw new Error('Please enter a valid 10-digit mobile number.');
        }
        const user = await signupUser({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          password: form.password,
        });
        setUser(user);
        toast.success('Welcome to Priyanka Jewellery! 🎉');
        navigate('/account');
      } else {
        const user = await loginUser({
          identifier: form.identifier || form.email,
          password: form.password,
        });
        setUser(user);
        toast.success(`Welcome back, ${user.fullName?.split(' ')[0] || 'friend'}!`);
        navigate(user.role === 'ADMIN' ? '/account' : '/account');
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-0 px-4 py-10 md:grid-cols-2 md:py-16 animate-fade-in">
      {/* Left visual */}
      <div className="hidden overflow-hidden rounded-l-2xl bg-gradient-to-br from-maroon to-maroon-dark p-10 text-cream md:flex md:flex-col md:justify-between">
        <div>
          <div className="grid h-14 w-14 place-items-center rounded-full bg-white/10 text-gold-light">
            <span className="font-serif text-3xl">P</span>
          </div>
          <h2 className="mt-6 font-serif text-3xl leading-tight">
            {mode === 'signup' ? 'Join the Priyanka Family' : 'Welcome Back'}
          </h2>
          <p className="mt-3 text-sm text-cream/80">
            Save your favourites, track enquiries and get early access to new collections & offers.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {['rings', 'necklaces', 'earrings'].map((c) => (
            <div key={c} className="overflow-hidden rounded-xl border border-gold/30">
              <ProductImage category={c} theme="gold" className="aspect-square w-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="rounded-2xl border border-gold-light/60 bg-white p-7 shadow-card md:rounded-l-none md:border-l-0 sm:p-9">
        <div className="mb-6 flex rounded-full bg-cream p-1">
          {['login', 'signup'].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 rounded-full py-2 text-sm font-medium capitalize transition ${
                mode === m ? 'bg-maroon text-white' : 'text-gray-500'
              }`}
            >
              {m === 'login' ? 'Login' : 'Register'}
            </button>
          ))}
        </div>

        {!isBackendConfigured() && (
          <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            Demo mode — connect the Google Sheet (see README) to store real accounts. You can log in
            with <b>admin / admin123</b>.
          </p>
        )}

        <form onSubmit={submit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <Field label="Full Name" value={form.fullName} onChange={upd('fullName')} placeholder="Priya Sharma" />
              <Field label="Mobile Number" value={form.phone} onChange={upd('phone')} placeholder="9876543210" type="tel" />
              <Field label="Email" value={form.email} onChange={upd('email')} placeholder="you@email.com" type="email" />
            </>
          )}
          {mode === 'login' && (
            <Field
              label="Email / Mobile"
              value={form.identifier}
              onChange={upd('identifier')}
              placeholder="Email or mobile number"
            />
          )}

          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="mt-1 flex items-center rounded-lg border border-gold-light bg-cream px-3">
              <input
                type={showPw ? 'text' : 'password'}
                value={form.password}
                onChange={upd('password')}
                placeholder="••••••••"
                className="w-full bg-transparent py-2.5 text-sm outline-none"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="text-gray-400">
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-maroon py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-60"
          >
            {busy && <Loader2 size={16} className="animate-spin" />}
            {mode === 'signup' ? 'Create Account' : 'Login'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-500">
          {mode === 'signup' ? 'Already have an account?' : 'New to Priyanka Jewellery?'}{' '}
          <button
            onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
            className="font-medium text-maroon underline"
          >
            {mode === 'signup' ? 'Login' : 'Create one'}
          </button>
        </p>
        <p className="mt-4 text-center text-xs text-gray-400">
          Need help? <Link to="/contact" className="underline">Contact us</Link>
        </p>
      </div>
    </div>
  );
}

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
