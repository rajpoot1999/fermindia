import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';

export default function BlogPostPage() {
  const { slug } = useParams();
  const title = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <PageHero
        eyebrow="Design Journal · Guide"
        title={title}
        sub="By Ritu Khandelwal · Principal Designer · 8 min read"
        crumbs={[{ label: 'Blog', to: '/blog' }, { label: title }]}
      />

      <article className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8">
            <RoomImg palette={['#eaddc1', '#7b7055', '#2a2a2a']} vibe="kitchen" />
          </div>
          <div className="prose max-w-none text-[color:var(--ink)] space-y-5 leading-relaxed">
            <p className="text-lg text-[color:var(--muted)]">The choices you make at the planning stage decide whether your kitchen looks like new in year 15 — or year 3. Here's what actually matters.</p>
            <h2 className="font-display text-2xl text-[color:var(--fern-900)] mt-8">The carcass is everything</h2>
            <p>The box your cabinets are built out of — the carcass — is 70% of why some kitchens sag and some don't. We use HDHMR with Green Label certification, 17mm thickness, and dowel-and-cam joinery. The price difference versus particle board is marginal; the lifespan difference is a decade.</p>
            <h2 className="font-display text-2xl text-[color:var(--fern-900)] mt-8">Hardware before finishes</h2>
            <p>People spend months choosing shutter colours and 10 minutes picking hinges. Reverse that. Soft-close hinges from Hettich or Blum last 20+ years and are the single biggest quality signal a daily user feels. Shutter finish you'll live with; cheap hardware you'll replace.</p>
            <h2 className="font-display text-2xl text-[color:var(--fern-900)] mt-8">Plan your workflow, not your layout</h2>
            <p>Great kitchens are planned around the fridge → prep → cook → serve sequence. Not around a Pinterest photo. If you cook North Indian daily, your counter prep space needs to be deeper than standard. If you bake, your oven height matters more than your hood design.</p>
            <h2 className="font-display text-2xl text-[color:var(--fern-900)] mt-8">The three upgrades worth paying for</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Quartz countertop over granite — easier to maintain, doesn't stain.</li>
              <li>Pull-out tandem baskets instead of fixed shelves.</li>
              <li>One deep pot-and-pan drawer under the hob, not cabinets.</li>
            </ul>
          </div>
          <div className="mt-12 border-t pt-8 border-neutral-200 flex items-center justify-between">
            <Link to="/blog" className="text-sm text-[color:var(--fern-800)] font-medium flex items-center gap-1">
              <Icon name="chevLeft" className="w-4 h-4" /> Back to journal
            </Link>
            <div className="flex items-center gap-2 text-sm text-[color:var(--muted)]">Share:
              <button className="p-2 hover:bg-neutral-100 rounded"><Icon name="facebook" className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-neutral-100 rounded"><Icon name="pinterest" className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-neutral-100 rounded"><Icon name="mail" className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
