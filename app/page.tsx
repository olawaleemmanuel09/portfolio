import type { Metadata } from "next";
import { homeTitle, homeDescription, pageMetadata, person, organization, website } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import PortfolioHome from "./design-preview/PortfolioHome";

export const metadata: Metadata = {
  ...pageMetadata("/", homeTitle, homeDescription, "/work/headshot.jpg"),
  // Public, domain-specific Bing Webmaster Tools ownership verification.
  verification: { other: { "msvalidate.01": "DAE4D688A134C54B9334CCD1AEC921DA" } },
};

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization, website] }} />
      <PortfolioHome />
    </>
  );
}
