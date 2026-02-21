/** Hero section with headline, subheadline, and primary call-to-action */
export function Hero() {
  const handleCTA = () => {
    document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" data-testid="hero-section">
      <h1>Snow Leopard</h1>
      <p data-testid="hero-subheadline">
        Premium performance for the modern world
      </p>
      <button type="button" onClick={handleCTA}>Get Started</button>
    </section>
  );
}
