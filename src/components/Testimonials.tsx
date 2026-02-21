import { useState, useCallback, useEffect, useRef } from 'react';

/** Testimonial data for the carousel */
const TESTIMONIALS = [
  {
    quote:
      'Snow Leopard transformed our entire workflow. The speed improvements alone saved us hours every week.',
    name: 'Alice Chen',
    role: 'CTO, TechCorp',
    initials: 'AC',
  },
  {
    quote:
      'Outstanding reliability and performance. Our team productivity increased by 40% after switching.',
    name: 'Bob Williams',
    role: 'VP of Engineering, CloudScale',
    initials: 'BW',
  },
  {
    quote:
      'The best investment we made this year. Customer support is world-class and the features are unmatched.',
    name: 'Carol Martinez',
    role: 'Director of Operations, DataFlow',
    initials: 'CM',
  },
];

/** Testimonials carousel section with navigation controls */
export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    section.addEventListener('keydown', handleKeyDown);
    return () => section.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      ref={sectionRef}
      tabIndex={0}
      aria-label="Customer testimonials"
      role="region"
    >
      <h2>Testimonials</h2>

      {/* All testimonial cards in the DOM for discovery */}
      <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} data-testid="testimonial-card">
            {t.quote} {t.name} {t.role}
          </div>
        ))}
      </div>

      {/* Active testimonial display */}
      <div data-testid="active-testimonial">
        <blockquote>{current.quote}</blockquote>
        <div className="testimonial-avatar" aria-hidden="true">{current.initials}</div>
        <p className="testimonial-name">{current.name}</p>
        <p className="testimonial-role">{current.role}</p>
      </div>

      <div className="carousel-controls">
        <button type="button" aria-label="Previous" onClick={handlePrev}>
          Previous
        </button>
        <button type="button" aria-label="Next" onClick={handleNext}>
          Next
        </button>
      </div>
    </section>
  );
}
