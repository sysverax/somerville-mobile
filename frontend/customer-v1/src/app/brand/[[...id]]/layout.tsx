import type { Metadata } from "next";

type Props = { params: Promise<{ id?: string[] }> };

// The page only uses the first segment (/brand/<id>), so that is the canonical URL.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const brandId = id?.[0];
  return {
    alternates: {
      canonical: brandId ? `/brand/${encodeURIComponent(brandId)}` : "/brand",
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
