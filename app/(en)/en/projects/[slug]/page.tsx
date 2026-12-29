import type { Metadata } from 'next';
import ProjectPage from '@/components/pages/ProjectPage';
import { projectMetadata } from '@/lib/meta';
import { getProjects } from '@/lib/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects('en').map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata('en', (await params).slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProjectPage locale="en" slug={slug} />;
}
