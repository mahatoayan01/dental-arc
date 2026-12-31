import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ARTICLES } from '../data/clinicData';
import { ImageCard } from '../components/ImageCard';
import { TagPill } from '../components/MotionPrimitives';

export default function DentalTips() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold inline-flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          Dental Health Tips
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
          Everyday oral care <em className="italic font-normal text-mauve-700">reading</em>
        </h1>
        <p className="text-base text-navy-600 leading-relaxed">
          General educational articles prepared as drafts. Each article is marked for clinical
          review by the dentist before final publication and does not replace personalised advice.
        </p>
      </div>

      <div className="space-y-10">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            id={article.slug}
            className="hairline-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 scroll-mt-28"
          >
            <div className="md:col-span-5">
              <ImageCard
                imageKey={article.imageKey}
                aspectClass="aspect-[4/3] md:aspect-auto md:h-full"
              />
            </div>
            <div className="md:col-span-7 p-7 sm:p-9 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <TagPill variant="mauve">{article.status}</TagPill>
                <span className="text-xs text-navy-600">
                  {article.category} · {article.readTime}
                </span>
              </div>
              <h2 className="font-serif text-3xl text-navy-900 leading-snug">{article.title}</h2>
              <div className="space-y-3 text-sm text-navy-600 leading-relaxed">
                {article.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 underline underline-offset-4 decoration-gold-500 hover:text-gold-700"
                >
                  Have a question? Request a visit
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
