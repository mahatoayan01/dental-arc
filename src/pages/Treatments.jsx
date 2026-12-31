import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { TREATMENTS, TREATMENT_CATEGORIES } from '../data/clinicData';
import { ImageCard } from '../components/ImageCard';
import { TagPill } from '../components/MotionPrimitives';

export default function Treatments() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return TREATMENTS.filter((t) => {
      const matchCat = category === 'All' || t.category === category;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
          Treatments Directory
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
          Care options, explained <em className="italic font-normal text-mauve-700">plainly</em>
        </h1>
        <p className="text-base text-navy-600 leading-relaxed">
          Items verified on the clinic’s Google Maps listing or exterior signboard are labelled
          accordingly. Additional standard dental treatments are marked{' '}
          <strong className="text-navy-900">“Sample: confirm with clinic”</strong> until verified
          by the practice.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-y border-ivory-300 py-5">
        <div className="flex flex-wrap gap-2">
          {TREATMENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                category === cat
                  ? 'bg-navy-900 text-ivory-50 border-navy-900'
                  : 'bg-white text-navy-700 border-ivory-300 hover:border-gold-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="relative w-full lg:w-64">
          <Search className="w-4 h-4 text-navy-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter treatments…"
            className="w-full rounded-full border border-ivory-300 bg-white pl-10 pr-4 py-2 text-xs text-navy-900 placeholder:text-navy-600/60 focus:border-gold-500 focus:outline-none"
          />
        </label>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ivory-300 bg-white p-12 text-center">
          <p className="font-serif text-2xl text-navy-900">No treatments match your filter.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-4 text-xs font-semibold text-gold-700 underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <Link
              key={t.slug}
              to={`/treatments/${t.slug}`}
              className="group hairline-card rounded-2xl overflow-hidden flex flex-col"
            >
              <ImageCard imageKey={t.imageKey} aspectClass="aspect-[16/10]" />
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-serif text-xl text-gold-600">{t.number}</span>
                  {t.verified ? (
                    <TagPill variant="gold">Listed by clinic</TagPill>
                  ) : (
                    <TagPill variant="mauve">Sample: confirm with clinic</TagPill>
                  )}
                </div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-navy-600 font-semibold">
                  {t.category}
                </p>
                <h2 className="mt-1 font-serif text-2xl text-navy-900 group-hover:text-gold-700 transition-colors">
                  {t.name}
                </h2>
                <p className="mt-2 text-sm text-navy-600 leading-relaxed flex-1">{t.shortDesc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                  View details & steps
                  <ArrowRight className="w-3.5 h-3.5 text-gold-600 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
