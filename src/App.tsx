import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { SignupForm } from './components/SignupForm';
import { ThemeToggle } from './components/ThemeToggle';

export default function App() {
  return (
    <>
      <header>
        <Navbar />
        <ThemeToggle />
      </header>
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <SignupForm />
      </main>
    </>
  );
}
