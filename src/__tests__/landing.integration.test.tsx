import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from '../App';

describe('Landing Page Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render all major sections when the app mounts', () => {
    render(<App />);
    expect(screen.getByTestId('hero-section')).toBeInTheDocument();
    expect(screen.getByTestId('features-section')).toBeInTheDocument();
    expect(screen.getByTestId('pricing-section')).toBeInTheDocument();
    expect(screen.getByTestId('testimonials-section')).toBeInTheDocument();
    expect(screen.getByTestId('signup-section')).toBeInTheDocument();
  });

  it('should persist theme preference in localStorage when toggled', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /theme/i });
    fireEvent.click(toggle);
    expect(localStorage.getItem('theme')).toBe('dark');
    fireEvent.click(toggle);
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('should display success message when a valid email is submitted', async () => {
    global.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    );

    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /sign up|submit/i });

    fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/thanks for signing up/i)).toBeInTheDocument();
    });
  });

  it('should display error message when form submission fails due to network error', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /sign up|submit/i });

    fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });

  it('should advance testimonial carousel when next button is clicked', () => {
    render(<App />);
    const firstTestimonial = screen.getAllByTestId('testimonial-card')[0];
    const nextButton = screen.getByRole('button', { name: /next/i });

    fireEvent.click(nextButton);

    // After clicking next, the active testimonial should have changed
    const activeTestimonial = screen.getByTestId('active-testimonial');
    expect(activeTestimonial).toBeInTheDocument();
    expect(activeTestimonial).not.toHaveTextContent(firstTestimonial.textContent!);
  });

  it('should wrap carousel to first testimonial when clicking next on the last one', () => {
    render(<App />);
    const firstContent = screen.getByTestId('active-testimonial').textContent;
    const testimonials = screen.getAllByTestId('testimonial-card');
    const nextButton = screen.getByRole('button', { name: /next/i });

    // Click next enough times to cycle through all and wrap around
    for (let i = 0; i < testimonials.length; i++) {
      fireEvent.click(nextButton);
    }

    // Should wrap back to the first testimonial
    expect(screen.getByTestId('active-testimonial').textContent).toBe(firstContent);
  });
});
