import RootShell, { baseMetadata } from '@/components/RootShell';

export const metadata = baseMetadata('en');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
