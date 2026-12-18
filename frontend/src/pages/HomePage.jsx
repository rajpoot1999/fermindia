import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import AIToolsShowcase from '../components/AIToolsShowcase.jsx';
import Shop from '../components/Shop.jsx';
import AIStudio from '../components/AIStudio.jsx';
import Projects from '../components/Projects.jsx';
import BeforeAfter from '../components/BeforeAfter.jsx';
import Calculator from '../components/Calculator.jsx';
import Process from '../components/Process.jsx';
import Designers from '../components/Designers.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Blog from '../components/Blog.jsx';
import Faq from '../components/Faq.jsx';
import Newsletter from '../components/Newsletter.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services limit={6} />
      <AIToolsShowcase />
      <Shop limit={8} />
      <Projects limit={6} />
      <BeforeAfter />
      <Calculator />
      <Process />
      <Designers />
      <Testimonials />
      <Blog />
      <Faq />
      <Newsletter />
    </>
  );
}
