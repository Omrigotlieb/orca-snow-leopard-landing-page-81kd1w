/** Pricing tier configuration */
const TIERS = [
  {
    name: 'Starter',
    price: '$9/mo',
    features: ['5 Projects', '10GB Storage', 'Email Support'],
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29/mo',
    features: [
      'Unlimited Projects',
      '100GB Storage',
      'Priority Support',
      'API Access',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$99/mo',
    features: [
      'Unlimited Everything',
      '1TB Storage',
      'Dedicated Support',
      'Custom Integrations',
      'SLA',
    ],
    popular: false,
  },
];

/** Pricing tiers section with plan comparison */
export function Pricing() {
  const handleChoose = (planName: string) => {
    const signupSection = document.getElementById('signup');
    if (signupSection) {
      signupSection.scrollIntoView({ behavior: 'smooth' });
      signupSection.setAttribute('data-selected-plan', planName);
    }
  };

  return (
    <section id="pricing" data-testid="pricing-section">
      <h2>Pricing</h2>
      <div>
        {TIERS.map((tier, index) => (
          <div key={index} data-testid="pricing-tier">
            {tier.popular && <span>Most Popular</span>}
            <h3 data-testid="tier-name">{tier.name}</h3>
            <p data-testid="tier-price">{tier.price}</p>
            <ul data-testid="tier-features">
              {tier.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button type="button" onClick={() => handleChoose(tier.name)}>
              Choose {tier.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
