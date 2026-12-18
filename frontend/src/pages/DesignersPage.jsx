import PageHero from '../components/PageHero.jsx';
import Designers from '../components/Designers.jsx';
import Testimonials from '../components/Testimonials.jsx';

export default function DesignersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Designers"
        title="Meet the principals who design your home."
        sub="48 full-time designers across 12 cities. Each project is led by a principal — not a junior — with weekly on-site reviews."
        crumbs={[{ label: 'Designers' }]}
      />
      <Designers />
      <Testimonials />
    </>
  );
}
