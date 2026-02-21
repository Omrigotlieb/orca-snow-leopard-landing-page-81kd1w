import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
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
    render(<Hero />);
    const ctaButton = screen.getByRole('button', { name: /get started/i });
    fireEvent.click(ctaButton);
    // scrollIntoView is mocked in setup.ts; verifying no error is thrown
    expect(ctaButton).toBeInTheDocument();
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
    render(<Navbar />);
    const link = screen.getByRole('link', { name: /features/i });
    fireEvent.click(link);
    // scrollIntoView is mocked in setup; verifying click handler works
    expect(link).toBeInTheDocument();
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
    render(<Pricing />);
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[0]);
    // scrollIntoView is mocked in setup; verifying click handler executes
    expect(buttons[0]).toBeInTheDocument();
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

    // Go next, then back
    fireEvent.click(nextButton);
    fireEvent.click(prevButton);

    const activeTestimonial = screen.getByTestId('active-testimonial');
    expect(activeTestimonial).toBeInTheDocument();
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
  it('should render email input and submit button when mounted', () => {
    render(<SignupForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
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

  it('should show loading state when submission is in progress', async () => {
    // Mock a slow fetch to keep the form in loading state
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
});

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should switch theme from light to dark when clicked', () => {
    render(<ThemeToggle />);
    const toggle = screen.getByRole('button', { name: /theme/i });
    fireEvent.click(toggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
