import PageHero from '../components/PageHero.jsx';
import Projects from '../components/Projects.jsx';
import BeforeAfter from '../components/BeforeAfter.jsx';

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Real homes. Real transformations."
        sub="Browse completed Fern India projects across 12 cities. Each one includes material details — and the actual furniture you can shop."
        crumbs={[{ label: 'Projects' }]}
      />
      <Projects />
      <BeforeAfter />
    </>
  );
}
