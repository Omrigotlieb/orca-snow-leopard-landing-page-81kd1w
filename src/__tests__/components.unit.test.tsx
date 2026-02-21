import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { Features } from '../components/Features';
import { Pricing } from '../components/Pricing';
import { Testimonials } from '../components/Testimonials';
import { SignupForm } from '../components/SignupForm';
import { ThemeToggle } from '../components/ThemeToggle';

describe('Hero', () => {
  it('should render headline and subheadline when mounted', () => {
    render(<Hero />);
    const headline = screen.getByRole('heading', { level: 1 });
    expect(headline).toBeInTheDocument();
    expect(headline.textContent!.length).toBeGreaterThan(0);
    const subheadline = screen.getByTestId('hero-subheadline');
    expect(subheadline).toBeInTheDocument();
  });

  it('should render a primary CTA button when mounted', () => {
    render(<Hero />);
    const ctaButton = screen.getByRole('button', { name: /get started/i });
    expect(ctaButton).toBeInTheDocument();
  });

  it('should scroll to signup section when CTA is clicked', () => {
    const mockElement = document.createElement('div');
    mockElement.scrollIntoView = vi.fn();
    vi.spyOn(document, 'getElementById').mockReturnValue(mockElement);

    render(<Hero />);
    fireEvent.click(screen.getByRole('button', { name: /get started/i }));
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });

    vi.restoreAllMocks();
  });
});

describe('Navbar', () => {
  it('should render navigation links for all major sections when mounted', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: /features/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /pricing/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /testimonials/i })).toBeInTheDocument();
  });

  it('should render a mobile menu toggle button when on narrow viewport', () => {
    render(<Navbar />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    expect(menuButton).toBeInTheDocument();
  });

  it('should toggle mobile menu visibility when hamburger is clicked', () => {
    render(<Navbar />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    fireEvent.click(menuButton);
    const mobileNav = screen.getByTestId('mobile-nav');
    expect(mobileNav).toBeVisible();
  });

  it('should smooth scroll to section when nav link is clicked', () => {
    const mockElement = document.createElement('div');
    mockElement.scrollIntoView = vi.fn();
    vi.spyOn(document, 'getElementById').mockReturnValue(mockElement);

    render(<Navbar />);
    fireEvent.click(screen.getByRole('link', { name: /features/i }));
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });

    vi.restoreAllMocks();
  });

  it('should close mobile menu when a nav link is clicked', () => {
    render(<Navbar />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    fireEvent.click(menuButton);
    expect(screen.getByTestId('mobile-nav')).toBeVisible();

    // Click a link inside the mobile nav
    const mobileLinks = screen.getByTestId('mobile-nav').querySelectorAll('a');
    fireEvent.click(mobileLinks[0]);
    expect(screen.queryByTestId('mobile-nav')).not.toBeInTheDocument();
  });
});

describe('Features', () => {
  it('should render at least 4 feature cards when mounted', () => {
    render(<Features />);
    const cards = screen.getAllByTestId('feature-card');
    expect(cards.length).toBeGreaterThanOrEqual(4);
  });

  it('should display icon, title, and description for each feature card', () => {
    render(<Features />);
    const cards = screen.getAllByTestId('feature-card');
    cards.forEach((card) => {
      expect(card.querySelector('[data-testid="feature-icon"]')).toBeInTheDocument();
      expect(card.querySelector('[data-testid="feature-title"]')).toBeInTheDocument();
      expect(card.querySelector('[data-testid="feature-description"]')).toBeInTheDocument();
    });
  });
});

describe('Pricing', () => {
  it('should render at least 3 pricing tiers when mounted', () => {
    render(<Pricing />);
    const tiers = screen.getAllByTestId('pricing-tier');
    expect(tiers.length).toBeGreaterThanOrEqual(3);
  });

  it('should visually distinguish the recommended tier with a Most Popular badge', () => {
    render(<Pricing />);
    const badge = screen.getByText(/most popular/i);
    expect(badge).toBeInTheDocument();
  });

  it('should render plan name, price, feature list, and CTA for each tier', () => {
    render(<Pricing />);
    const tiers = screen.getAllByTestId('pricing-tier');
    tiers.forEach((tier) => {
      expect(tier.querySelector('[data-testid="tier-name"]')).toBeInTheDocument();
      expect(tier.querySelector('[data-testid="tier-price"]')).toBeInTheDocument();
      expect(tier.querySelector('[data-testid="tier-features"]')).toBeInTheDocument();
      expect(tier.querySelector('button')).toBeInTheDocument();
    });
  });

  it('should scroll to signup section when a pricing CTA is clicked', () => {
    const mockElement = document.createElement('div');
    mockElement.scrollIntoView = vi.fn();
    mockElement.setAttribute = vi.fn();
    vi.spyOn(document, 'getElementById').mockReturnValue(mockElement);

    render(<Pricing />);
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[0]);
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(mockElement.setAttribute).toHaveBeenCalledWith('data-selected-plan', 'Starter');

    vi.restoreAllMocks();
  });
});

describe('Testimonials', () => {
  it('should render at least 3 testimonial cards when mounted', () => {
    render(<Testimonials />);
    const testimonials = screen.getAllByTestId('testimonial-card');
    expect(testimonials.length).toBeGreaterThanOrEqual(3);
  });

  it('should navigate to previous testimonial when previous button is clicked', () => {
    render(<Testimonials />);
    const nextButton = screen.getByRole('button', { name: /next/i });
    const prevButton = screen.getByRole('button', { name: /previous/i });

    const initialContent = screen.getByTestId('active-testimonial').textContent;

    // Go next, then back — should return to original
    fireEvent.click(nextButton);
    expect(screen.getByTestId('active-testimonial').textContent).not.toBe(initialContent);
    fireEvent.click(prevButton);
    expect(screen.getByTestId('active-testimonial').textContent).toBe(initialContent);
  });

  it('should support keyboard navigation with arrow keys', () => {
    render(<Testimonials />);
    const section = screen.getByTestId('testimonials-section');
    const initialContent = screen.getByTestId('active-testimonial').textContent;

    fireEvent.keyDown(section, { key: 'ArrowRight' });
    const afterRight = screen.getByTestId('active-testimonial').textContent;
    expect(afterRight).not.toBe(initialContent);

    fireEvent.keyDown(section, { key: 'ArrowLeft' });
    const afterLeft = screen.getByTestId('active-testimonial').textContent;
    expect(afterLeft).toBe(initialContent);
  });
});

describe('SignupForm', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render email input, optional name field, and submit button when mounted', () => {
    render(<SignupForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up|submit/i })).toBeInTheDocument();
  });

  it('should show validation error when submitting an invalid email', async () => {
    render(<SignupForm />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /sign up|submit/i });

    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
  });

  it('should show validation error for email without TLD', async () => {
    render(<SignupForm />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'foo@' } });
    fireEvent.click(screen.getByRole('button', { name: /sign up|submit/i }));

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
  });

  it('should show loading state when submission is in progress', async () => {
    global.fetch = vi.fn().mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve(new Response(JSON.stringify({ ok: true }), { status: 200 })), 5000))
    );

    render(<SignupForm />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /sign up|submit/i });

    fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(submitButton).toBeDisabled();
      expect(screen.getByText(/submitting/i)).toBeInTheDocument();
    });
  });

  it('should show success message after valid email submission', async () => {
    global.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    );

    render(<SignupForm />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /sign up|submit/i }));

    await waitFor(() => {
      expect(screen.getByText(/thanks for signing up/i)).toBeInTheDocument();
    });
  });

  it('should show error when server returns non-ok response', async () => {
    global.fetch = vi.fn().mockResolvedValue(
      new Response('Server Error', { status: 500 })
    );

    render(<SignupForm />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /sign up|submit/i });

    fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });

  it('should show error on network failure and keep form editable', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    render(<SignupForm />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /sign up|submit/i }));

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign up|submit/i })).not.toBeDisabled();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    });
  });

  it('should include name in submission when provided', async () => {
    global.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    );

    render(<SignupForm />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'jane@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /sign up|submit/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/signup', expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ email: 'jane@example.com', name: 'Jane Doe' }),
      }));
    });
  });
});

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('should switch theme from light to dark when clicked', () => {
    render(<ThemeToggle />);
    const toggle = screen.getByRole('button', { name: /theme/i });
    expect(toggle).toHaveTextContent('Dark Mode');
    fireEvent.click(toggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(toggle).toHaveTextContent('Light Mode');
  });

  it('should switch theme from dark back to light when clicked twice', () => {
    render(<ThemeToggle />);
    const toggle = screen.getByRole('button', { name: /theme/i });
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(toggle).toHaveTextContent('Dark Mode');
  });

  it('should restore dark theme from localStorage on mount', () => {
    localStorage.setItem('theme', 'dark');
    render(<ThemeToggle />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: /theme/i })).toHaveTextContent('Light Mode');
  });

  it('should restore light theme from localStorage on mount', () => {
    localStorage.setItem('theme', 'light');
    render(<ThemeToggle />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(screen.getByRole('button', { name: /theme/i })).toHaveTextContent('Dark Mode');
  });

  it('should default to dark theme when prefers-color-scheme is dark', () => {
    // Override matchMedia to return dark preference
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<ThemeToggle />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: /theme/i })).toHaveTextContent('Light Mode');
  });
});
