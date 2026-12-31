import { createFileRoute, Link } from "@tanstack/react-router";
import { ShareLinks, SiteFooter, SiteHeader } from "../components/site-chrome";
import { siteAssets } from "../lib/site-assets";
import { AssetAlchemyPost } from "../components/asset-alchemy-post";
import { WorldwideBookPost } from "../components/worldwide-book-post";
import { BookOpen, BriefcaseBusiness, Car, GraduationCap, HeartHandshake, Lightbulb } from "lucide-react";

const title = "Blogs | Dr. Durgadoss";
const description = "Discover worldwide availability of The Bankrupt Wealthy State, Volumes I and II, plus Dr. Durgadoss's Asset Alchemy article and selected blog excerpts.";
export const Route = createFileRoute("/blogs.html")({
  staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Blogs,
});
// A fixed selection of excerpts, not an automatically updated archive.
const excerpts = [
  { title: "Have You Remitted to PM Cares?", date: "29 March 2020", iso: "2020-03-29", path: "2020/03/if-you-have-life-you-have-world.html", text: "Many worry about survival from attack others post survival economy. For survival stay in & be safe. The cure will come quickly. At rapid speed, various agencies working." },
  { title: "Rajni New Mantra", date: "13 March 2020", iso: "2020-03-13", path: "2020/03/rajni-new-mantra.html", text: "A great leader builds a wave & ride on it. Just by saying waves should come from an airconditioned room, it will not come. Someone has to work for it." },
  { title: "The Indian Economy", date: "22 December 2019", iso: "2019-12-22", path: "2019/12/the-indian-economy.html", text: "If a country or economy fails to invest in technology/productivity increases/resource development/education training so that they lack the expertise or infrastructure to handle economic shocks then the economy WILL go into recession." },
  { title: "My Speech to Businessmen of Small Medium sector in UAE", date: "21 September 2019", iso: "2019-09-21", path: "2019/09/my-speech-to-businessmen-of-small.html", text: "A calm sea never produces a skillful mariner. Navigating on shallow water near the shore without exploring the sea is a sin. Not taking a risk in our life is a sin in my opinion." },
  { title: "My Speech at Annamalai University - drdd", date: "19 September 2019", iso: "2019-09-19", path: "2019/09/my-speech-at-annamalai-university-drdd.html", text: "Count your blessings, not your curses. Convert the sparks of “possibilities” in you into flames of “achievements”" },
  { title: "#Auto sector in first gear.. How do accelerate? A micro approach", date: "11 September 2019", iso: "2019-09-11", path: "2019/09/auto-demand-micro-approach.html", text: "The govt can not solve all the industry problems. The industry has to strategically plan itself with a micro approach first. The govt can not go back to create jobless growth by once again creating speculative gains in the market such as real estate etc." },
] as const;
const topicIcons = [HeartHandshake, Lightbulb, BriefcaseBusiness, BookOpen, GraduationCap, Car] as const;
function Blogs() {
  return <div className="site-wrapper min-h-screen text-foreground">
    <ShareLinks path="/blogs.html" /><SiteHeader />
    <main className="site-container pt-[35px]">
      <div className="page-title-panel">
        <h1 className="my-3 font-display text-2xl font-bold leading-[30px] text-primary">BLOGS</h1>
        <img src={siteAssets.divider} alt="" width={539} height={77} className="mx-auto h-auto w-full max-w-[539px]" />
        <nav aria-label="Breadcrumb" className="px-[10px] py-[6px] text-xl"><ol className="flex justify-center gap-3 text-primary-foreground"><li><Link to="/" className="hover:text-primary">Home</Link></li><li aria-hidden="true">|</li><li aria-current="page">Blogs</li></ol></nav>
      </div>
      <div className="mx-auto max-w-3xl py-10 text-center">
        <h2 className="mb-4 font-display text-2xl font-bold text-primary">Thoughts, insights &amp; inspiration</h2>
        <p className="inner-copy">Read my latest book announcement and article below, followed by selected excerpts from my original blog. The excerpts retain their original publication dates and link to the full posts on Blogger.</p>
        <a href="https://drdurgadoss.blogspot.com/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-primary underline">Visit the full blog archive</a>
      </div>
      <WorldwideBookPost />
      <AssetAlchemyPost />
      <div className="grid gap-8 pb-12 md:grid-cols-2">
        {excerpts.map((post, index) => { const Icon = topicIcons[index] ?? BookOpen; return <article key={post.path} aria-label={post.title} className="group flex flex-col border border-edge bg-background/70 p-6 transition-colors hover:border-primary focus-within:border-primary sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-edge pb-4 text-primary"><Icon size={30} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:scale-110 motion-safe:group-focus-within:scale-110" /><span className="font-display text-xs tracking-wider">FROM THE BLOG</span></div>
          <time dateTime={post.iso} className="mb-4 text-sm text-nav">{post.date}</time>
          <h2 className="mb-5 font-display text-xl font-bold leading-8 text-primary"><a href={`https://drdurgadoss.blogspot.com/${post.path}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{post.title}</a></h2>
          <blockquote className="inner-copy mb-6 flex-1">{post.text}</blockquote>
          <a href={`https://drdurgadoss.blogspot.com/${post.path}`} target="_blank" rel="noopener noreferrer" aria-label={`Read full article: ${post.title}`} className="self-start border border-edge bg-primary px-5 py-3 font-display text-sm text-primary-foreground hover:underline">Read full article →</a>
        </article>; })}
      </div>
    </main><SiteFooter />
  </div>;
}
