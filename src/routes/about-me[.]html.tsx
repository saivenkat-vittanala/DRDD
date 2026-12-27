import { createFileRoute, Link } from "@tanstack/react-router";
import { ShareLinks, SiteFooter, SiteHeader } from "../components/site-chrome";
import { amazonAuthorUrl } from "../lib/amazon-links";
import { siteAssets } from "../lib/site-assets";

const title = "About Dr. R. Durgadoss (Dr. DD)";
const description = 'All-India CA Topper | Fellow, Chartered Cost-Management Accountant (UK & India) | PhD in Corporate Governance | Author of "The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes"';

export const Route = createFileRoute("/about-me.html")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutMe,
});

function AboutMe() {
  return (
    <div className="site-wrapper min-h-screen text-foreground">
      <ShareLinks path="/about-me.html" />
      <SiteHeader />
      <main className="site-container pt-[35px]">
        <div className="page-title-panel">
          <h1 className="my-3 font-display text-2xl font-bold leading-[30px] text-primary">ABOUT ME</h1>
          <img src={siteAssets.divider} alt="" width={539} height={77} className="mx-auto h-auto w-full max-w-[539px]" />
          <nav aria-label="Breadcrumb" className="px-[10px] py-[6px] text-xl">
            <ol className="flex justify-center gap-3 text-primary-foreground">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li aria-hidden="true">|</li>
              <li aria-current="page">About Me</li>
            </ol>
          </nav>
        </div>
        <section aria-labelledby="author-name" className="mx-auto max-w-4xl py-12 md:py-16">
          <h2 id="author-name" className="mb-6 font-display text-2xl font-bold leading-relaxed text-primary md:text-3xl">Dr. R. Durgadoss (Dr. DD)</h2>
          <p className="inner-copy mb-8">{description}</p>
          <p className="inner-copy mb-4">Know more visit DrDD Amazon author page</p>
          <a href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" className="inline-block border border-edge bg-primary px-6 py-4 text-center font-display text-primary-foreground hover:underline">Visit DrDD Amazon Author Page</a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}