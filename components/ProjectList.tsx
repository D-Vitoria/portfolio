'use client';
import Link from 'next/link';
import { useState } from 'react';
import { LampIllustration } from './Illustrations';
import { basePath } from '@/lib/basePath';
import { content } from '@/lib/content';
import { routes, type Locale } from '@/lib/i18n';
import { catIds, getProjects, pad, type CatId } from '@/lib/projects';

/** Só as categorias que têm projeto; com uma só, o filtro não aparece. */
const usedCats = catIds.filter((c) => getProjects('pt').some((p) => p.catId === c));

export default function ProjectList({ locale }: { locale: Locale }) {
  const t = content[locale].projects;
  const [filter, setFilter] = useState<CatId | 'all'>('all');

  const list = getProjects(locale)
    .map((p, i) => ({ ...p, n: pad(i + 1) }))
    .filter((p) => filter === 'all' || p.catId === filter);

  return (
    <>
      <div className="proj-head">
        <LampIllustration className="lamp" />
        <div className="title-wrap">
          <span className="big-num" style={{ fontSize: 'clamp(56px, 7vw, 96px)' }}>03</span>
          <h1>{t.heading[0]}<br />{t.heading[1]}</h1>
        </div>
        {usedCats.length > 1 && (
          <div className="chips" role="group" aria-label={t.filterAria}>
            {(['all', ...usedCats] as const).map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={c === filter} onClick={() => setFilter(c)}>
                {c === 'all' ? t.all : t.cats[c]}
              </button>
            ))}
          </div>
        )}
      </div>

      <ul className="proj-list">
        {list.map((p) => (
          <li key={p.id}>
            <Link
              href={`${routes.projects[locale]}/${p.slug}`}
              className="proj-row"
            >
              <span className="n">{p.n}</span>
              <span className="i">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${basePath}${p.image}`} alt="" width={1400} height={1400} />
              </span>
              <span className="t"><strong>{p.title}</strong><span>{p.desc}</span></span>
              <span className="c"><span className="tag tag-outline">{t.cats[p.catId]}</span></span>
              <span className="y">{p.year}</span>
              <span className="a" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="empty">{t.empty}</li>}
      </ul>
    </>
  );
}
