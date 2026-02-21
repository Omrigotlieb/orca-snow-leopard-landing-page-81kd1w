/** Feature data displayed in the highlights section */
const FEATURES = [
  {
    icon: '\u26A1',
    title: 'Lightning Fast',
    description: 'Blazing speed with optimized performance',
  },
  {
    icon: '\u{1F512}',
    title: 'Secure by Default',
    description: 'Enterprise-grade security built in',
  },
  {
    icon: '\u{1F4F1}',
    title: 'Responsive Design',
    description: 'Works on any device seamlessly',
  },
  {
    icon: '\u{1F504}',
    title: 'Auto Updates',
    description: 'Always up to date automatically',
  },
];

/** Feature highlights section with responsive card grid */
export function Features() {
  return (
    <section id="features" data-testid="features-section">
      <h2>Features</h2>
      <div>
        {FEATURES.map((feature, index) => (
          <div key={index} data-testid="feature-card">
            <span data-testid="feature-icon" aria-hidden="true">
              {feature.icon}
            </span>
            <h3 data-testid="feature-title">{feature.title}</h3>
            <p data-testid="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
