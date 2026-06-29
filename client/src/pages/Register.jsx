import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Chrome } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('Deal Hunter');
  const [email, setEmail] = useState('hunter@dealhunt.local');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register({ name, email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  }

  if (user) {
    return <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">You are already signed in.</div>;
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-white/5">
        <h1 className="text-3xl font-black">Register</h1>
        <button
          type="button"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 dark:border-white/10 dark:text-slate-200"
          onClick={() => setError('Google OAuth is ready to wire once credentials are added.')}
        >
          <Chrome size={17} />
          Continue with Google
        </button>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-2">
            <span className="text-sm font-bold">Name</span>
            <input
              className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 outline-none focus:border-brand-500 dark:border-white/10"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-bold">Email</span>
            <input
              className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 outline-none focus:border-brand-500 dark:border-white/10"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-bold">Password</span>
            <input
              type="password"
              className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 outline-none focus:border-brand-500 dark:border-white/10"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-950"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-brand-600">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
