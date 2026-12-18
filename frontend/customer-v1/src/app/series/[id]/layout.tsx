import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { alternates: { canonical: `/series/${encodeURIComponent(id)}` } };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
