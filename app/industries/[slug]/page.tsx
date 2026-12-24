import { notFound } from "next/navigation";
import { acquisitionPages } from "@/lib/data/acquisition";
import { AcquisitionLanding, landingMetadata } from "@/components/sections/AcquisitionPage";

const pages = acquisitionPages.filter(p => p.kind === "industries");
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return pages.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = pages.find(p => p.slug === slug);
  return page ? landingMetadata(page) : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = pages.find(p => p.slug === slug);
  if (!page) notFound();
  return <AcquisitionLanding page={page} />;
}
