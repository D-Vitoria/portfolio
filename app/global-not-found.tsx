import Link from 'next/link';
import RootShell, { baseMetadata } from '@/components/RootShell';

export const metadata = { ...baseMetadata('pt'), title: 'Página não encontrada — Diana Vitória de Araújo' };

export default function NotFound() {
  return (
    <RootShell locale="pt">
      <section className="not-found">
        <span className="big-num" style={{ fontSize: 'clamp(96px, 16vw, 220px)' }}>404</span>
        <h1>Esta página não existe.</h1>
        <p>O endereço pode ter mudado. <span lang="en">This page doesn’t exist; the address may have changed.</span></p>
        <div className="not-found-links">
          <Link className="btn btn-primary" href="/trabalhos">Ver projetos <span aria-hidden="true">→</span></Link>
          <Link className="btn btn-secondary" href="/">Ir para o início</Link>
          <Link className="btn btn-secondary" href="/en" lang="en">Home in English</Link>
        </div>
      </section>
    </RootShell>
  );
}
