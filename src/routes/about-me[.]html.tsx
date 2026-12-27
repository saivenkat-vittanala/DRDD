import { createFileRoute, Link } from "@tanstack/react-router";
import { ShareLinks, SiteFooter, SiteHeader } from "../components/site-chrome";
import { amazonAuthorUrl } from "../lib/amazon-links";
import { siteAssets } from "../lib/site-assets";

const title = "About Dr. R. Durgadoss (Dr. DD)";
const description = 'All-India CA Topper | Fellow, Chartered Cost-Management Accountant (UK & India) | PhD in Corporate Governance | Author of "The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes"';

const biography = [
  {
    heading: "A strategist who connects vision with action",
    paragraphs: [
      "Dr. R. Durgadoss brings an unconventional perspective to the economic and organisational challenges that shape businesses and nations. His work centres on turning complex structural problems into practical ideas that create value.",
      "Across four decades, he has combined the broad perspective of international consulting with the operational understanding gained from leading industrial businesses. This blend of strategic thinking and hands-on experience anchors his approach to change.",
    ],
  },
  {
    heading: "Academic excellence, grounded in financial discipline",
    paragraphs: [
      "His academic journey includes gold medals, a university-topping undergraduate performance, and all-India ranks and top honours in Chartered Accountancy and the Post Graduate Diploma in Management Accountancy. He holds a PhD in Corporate Governance and is a Fellow and Chartered Cost-Management Accountant in the UK and India.",
      "These foundations inform a distinctive professional outlook: ambitious ideas must be supported by financial discipline, clear accountability and sound systems.",
    ],
  },
  {
    heading: "Leadership across borders and institutions",
    paragraphs: [
      "A retired Group Director with experience in Oman and Dubai, Dr. DD has led commercial businesses across sectors, territories and cultures. His work spans home-grown enterprises, multinational corporations and quasi-government organisations.",
      "His consulting experience includes corporations advised by Harvard Business School faculty, alongside advisory engagements with international institutions such as the United Nations Industrial Development Organization (UNIDO). This exposure has shaped his understanding of how different organisations build and sustain value.",
    ],
  },
  {
    heading: "Making transformation achievable",
    paragraphs: [
      "From shaping a corporate vision to reviving a struggling business, Dr. DD focuses on the structures that make progress possible. His experience encompasses value creation, corporate turnaround and organisational restructuring.",
      "He looks beyond conventional responses to identify bottlenecks and remove the constraints that hold performance back. Throughout this work, he keeps long-term ambition connected to the realities of everyday execution.",
    ],
  },
  {
    heading: "An author with a wider conversation",
    paragraphs: [
      "Alongside his corporate career, Dr. DD has written bestselling historical and business books, with titles published by Rupa Publications and Konark Publishers. His writing extends his ideas beyond the boardroom to an international readership and an engaged digital community.",
    ],
  },
  {
    heading: "A legacy dedicated to India",
    paragraphs: [
      "After a lifetime spent helping private and international corporations create wealth, Dr. DD reached a personal turning point at seventy. He chose to direct that experience towards a larger purpose: expanding the economic possibilities of his homeland.",
      '"The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes" expresses that commitment. Conceived as a contribution to the nation rather than a pursuit of personal reward or recognition, the book explores how India can put its collective wealth to work for the benefit of future generations.',
      "It brings together the lessons of his career and his conviction that national prosperity begins with fresh thinking, responsible stewardship and the determination to turn ideas into action.",
    ],
  },
];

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
          {biography.map(({ heading, paragraphs }) => (
            <section key={heading} className="mb-9">
              <h3 className="mb-4 font-display text-xl font-bold leading-8 text-primary">{heading}</h3>
              {paragraphs.map((paragraph) => <p key={paragraph} className="inner-copy mb-4">{paragraph}</p>)}
            </section>
          ))}
          <p className="inner-copy mb-4">Discover Dr. DD’s books on his Amazon author page.</p>
          <a href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" className="inline-block border border-edge bg-primary px-6 py-4 text-center font-display text-primary-foreground hover:underline">Visit DrDD Amazon Author Page</a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}