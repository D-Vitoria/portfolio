import RootShell, { baseMetadata } from '@/components/RootShell';

export const metadata = baseMetadata('pt');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="pt">{children}</RootShell>;
}
