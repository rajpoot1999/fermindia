import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';
import FurnitureImg from '../components/FurnitureImg.jsx';
import { PROJECTS, PRODUCTS } from '../data/content.js';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = PROJECTS[(+id - 1) % PROJECTS.length] || PROJECTS[0];
  const relatedProducts = PRODUCTS.slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={project.style}
        title={project.title}
        sub={`A ${project.style.toLowerCase()} project in ${project.city} — delivered in 48 days with a ${project.budget} budget.`}
        crumbs={[{ label: 'Projects', to: '/projects' }, { label: project.title }]}
      />

      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-[1fr_320px] gap-10">
            <div>
              <div className="aspect-[16/10] rounded-2xl overflow-hidden">
                <RoomImg palette={project.palette} vibe={project.vibe} />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {[0,1,2,3].map((i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden">
                    <RoomImg palette={project.palette} vibe={['living','bedroom','kitchen','bath'][i]} />
                  </div>
                ))}
              </div>

              <div className="mt-10 prose max-w-none">
                <h3 className="font-display text-2xl text-[color:var(--fern-900)]">About this project</h3>
                <p className="text-[color:var(--muted)] mt-3">
                  This {project.style.toLowerCase()} home in {project.city} was designed for a young family of four. The brief called for warmth, flexibility and durable finishes that could stand up to daily life — with a particular focus on the modular kitchen and a child-friendly living room.
                </p>
                <p className="text-[color:var(--muted)] mt-3">
                  Our team delivered the complete design, factory-manufactured furniture, and on-site civil execution. Every piece was tracked live in the customer dashboard — from first design review to final installation walkthrough.
                </p>
              </div>

              <div className="mt-10">
                <SectionHead eyebrow="Shop this project" title="The actual furniture used in this home." />
                <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {relatedProducts.map((p, i) => (
                    <Link to={`/shop/${toSlug(p.name)}`} key={p.name} className="group block">
                      <div className="aspect-square rounded-xl overflow-hidden bg-[color:var(--sand-50)]">
                        <FurnitureImg type={p.type} bg={i%2 ? '#efe6d4' : '#e8e2d1'} />
                      </div>
                      <div className="mt-2 text-sm font-medium">{p.name}</div>
                      <div className="text-sm text-[color:var(--muted)]">₹{p.price.toLocaleString('en-IN')}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside>
              <div className="bg-[color:var(--sand-50)] rounded-2xl p-6 lg:sticky lg:top-24">
                <div className="font-display text-xl text-[color:var(--fern-900)]">Project details</div>
                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    ['Location',project.city],
                    ['Style',project.style],
                    ['Scope','Full home — 3 BHK'],
                    ['Area','1,650 sq ft'],
                    ['Duration','48 days'],
                    ['Budget',project.budget],
                    ['Designer','Ritu Khandelwal'],
                  ].map(([k,v]) => (
                    <div key={k} className="flex justify-between">
                      <dt className="text-[color:var(--muted)]">{k}</dt>
                      <dd className="text-[color:var(--ink)] font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link to="/book-consultation" className="btn-primary mt-6 py-3 rounded-md text-sm w-full flex items-center justify-center gap-2">
                  Request a similar design <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <button className="mt-3 w-full border border-[color:var(--fern-800)] text-[color:var(--fern-800)] py-2.5 rounded-md text-sm flex items-center justify-center gap-2">
                  <Icon name="heart" className="w-4 h-4" /> Save project
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
