import { useState } from 'react';

/** Email validation pattern */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Signup form with email validation and submission handling */
export function SignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    setError('');

    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: name || undefined }),
      });
      if (!response.ok) {
        throw new Error('Request failed');
      }
      setSuccess(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="signup" data-testid="signup-section">
        <p>Thanks for signing up!</p>
      </section>
    );
  }

  return (
    <section id="signup" data-testid="signup-section">
      <h2>Sign Up</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="signup-name">Name (optional)</label>
        <input
          id="signup-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        {error && <p role="alert">{error}</p>}
        <button type="button" disabled={loading} onClick={handleSubmit}>
          {loading && <span className="spinner" aria-hidden="true" />}
          {loading ? 'Submitting...' : 'Sign Up'}
        </button>
      </form>
    </section>
  );
}
