import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import FurnitureImg from './FurnitureImg.jsx';
import { PRODUCTS } from '../data/content.js';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Shop({ limit }) {
  const categories = [
    { n: 'Sofas', icon: 'sofa' }, { n: 'Beds', icon: 'bed' }, { n: 'Chairs', icon: 'chair' }, { n: 'Dining', icon: 'utensils' },
    { n: 'Wardrobes', icon: 'layers' }, { n: 'Storage', icon: 'layers' }, { n: 'Recliners', icon: 'sofa' }, { n: 'Decor', icon: 'palette' },
  ];
  const [active, setActive] = useState('Bestsellers');
  const tabs = ['Bestsellers', 'New Arrivals', 'Trending', 'Room Packages'];
  const products = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;

  return (
    <section id="shop" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHead eyebrow="Furniture E-commerce" title="Shop premium, built-to-last furniture." />
          <div className="flex gap-2 overflow-x-auto scroll-x">
            {tabs.map((t) => (
              <button key={t} onClick={() => setActive(t)} className={`${active === t ? 'tab-active' : 'tab-inactive'} px-4 py-2 rounded-full text-xs whitespace-nowrap`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-3 mb-12">
          {categories.map((c) => (
            <Link to={`/shop?category=${c.n}`} key={c.n} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[color:var(--sand-50)] hover:bg-[color:var(--fern-50)] border border-transparent hover:border-[color:var(--fern-100)] transition">
              <Icon name={c.icon} className="w-6 h-6 text-[color:var(--fern-800)]" />
              <span className="text-[11px] text-center">{c.n}</span>
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <Link to={`/shop/${toSlug(p.name)}`} key={p.name} className="group block">
              <div className="relative overflow-hidden rounded-xl bg-[color:var(--sand-50)] aspect-[4/5]">
                <div className="absolute inset-0 ken-img">
                  <FurnitureImg type={p.type} bg={i % 2 ? '#efe6d4' : '#e8e2d1'} />
                </div>
                {p.tag && <span className="absolute top-3 left-3 bg-[color:var(--fern-900)] text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded">{p.tag}</span>}
                <button onClick={(e)=>e.preventDefault()} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center hover:bg-white">
                  <Icon name="heart" className="w-4 h-4" />
                </button>
                <div className="absolute inset-x-3 bottom-3 translate-y-20 group-hover:translate-y-0 transition-transform">
                  <button onClick={(e)=>e.preventDefault()} className="w-full bg-white py-2.5 rounded-md text-sm font-medium flex items-center justify-center gap-2 shadow-lg">
                    <Icon name="bag" className="w-4 h-4" /> Add to cart
                  </button>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">{p.cat}</div>
                <div className="font-medium text-sm mt-0.5">{p.name}</div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-semibold">₹{p.price.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-[color:var(--muted)] line-through">₹{p.mrp.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-[color:var(--fern-700)] font-medium">{Math.round((1 - p.price / p.mrp) * 100)}% off</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-xs text-[color:var(--muted)]">
                  <Icon name="star" className="w-3 h-3 text-[color:var(--gold)]" stroke="none" />
                  <span>4.{6 + (i % 4)} · {120 + i * 38} reviews</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
