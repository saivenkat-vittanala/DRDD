import { BookOpen, Building2, Coins, ExternalLink, Layers3, Lightbulb } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { amazonAuthorUrl, newBookAmazonUrl } from "../lib/amazon-links";
import { siteAssets } from "../lib/site-assets";

export function AssetAlchemyPost() {
  return <article id="asset-alchemy" aria-label="Stop Raising Taxes, Stop Cutting Muscle" className="group mb-12 border border-edge bg-background/70">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-edge bg-primary p-6 text-primary-foreground sm:px-8">
      <span className="font-display text-sm font-bold tracking-wider">NEW ARTICLE · ASSET ALCHEMY</span>
      <div className="flex gap-5" aria-hidden="true"><Building2 className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" /><Coins className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" /><Lightbulb className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" /></div>
    </div>
    <div className="grid items-center gap-6 border-b border-edge bg-primary/5 p-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:p-8">
      <img src={siteAssets.featuredBook} alt="The Bankrupt Wealthy State — Volume II book cover" width={849} height={1041} fetchPriority="high" className="mx-auto h-auto w-[180px] max-w-full cover-shadow motion-safe:transition-transform motion-safe:group-hover:scale-105" />
      <div className="min-w-0 text-center sm:text-left"><p className="mb-3 font-display text-xl font-bold leading-8 text-primary">The Bankrupt Wealthy State</p><p className="inner-copy">Asset Alchemy, Zero Taxes</p><p className="mt-3 text-sm leading-7 text-nav">Volume II: Systemic Execution &amp; Sovereign Registries</p><Link to="/books.html" hash="bankrupt" className="mt-4 inline-flex items-center gap-2 text-primary hover:underline"><BookOpen size={18} aria-hidden="true" />Explore the book &amp; trailer</Link></div>
    </div>
    <div className="p-6 sm:p-8">
      <h2 className="mb-5 font-display text-2xl font-bold leading-10 text-primary">Stop Raising Taxes, Stop Cutting Muscle: How "Asset Alchemy" Unlocks Hidden Balance-Sheet Wealth</h2>
      <p className="mb-3 font-bold text-nav">By Dr. R. Durgadoss (Dr. DD)</p>
      <p className="mb-6 text-sm leading-7 text-nav">All-India CA Topper | Fellow, Chartered Cost-Management Accountant (UK &amp; India) | PhD in Corporate Governance | Author of "The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes"</p>
      <p className="inner-copy mb-6">Most institutions do not suffer from a lack of wealth. They suffer from "dead capital"—massive, under-monetized physical, spatial, and digital substrates sitting on their balance sheets earning zero yield.</p>
      <div className="mb-6 flex flex-wrap gap-3 text-sm text-primary" aria-label="Article topics">
        <span className="inline-flex items-center gap-2 border border-edge px-3 py-2"><Coins size={18} aria-hidden="true" />Public finance</span>
        <span className="inline-flex items-center gap-2 border border-edge px-3 py-2"><Layers3 size={18} aria-hidden="true" />Corporate strategy</span>
        <span className="inline-flex items-center gap-2 border border-edge px-3 py-2"><Lightbulb size={18} aria-hidden="true" />Innovation</span>
      </div>
      <details className="border-t border-edge pt-5">
        <summary className="cursor-pointer font-display font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">Read full article: Asset Alchemy</summary>
        <div className="mt-6 space-y-5">
          <p className="inner-copy">{"Whenever a modern nation—or a sprawling business conglomerate—hits a cash crunch, leaders almost always reach for the exact same tired playbook."}</p>
          <p className="inner-copy">{"In government, they raise taxes or float high-interest debt."}</p>
          <p className="inner-copy">{"In the boardroom, they slash R&D, freeze hiring, or sell off core crown-jewel subsidiaries at distressed valuations."}</p>
          <p className="inner-copy">{"Both responses share the same fatal flaw: they treat an asset-utilization problem as a scarcity problem."}</p>
          <p className="inner-copy">{"Over four decades of directing multi-sector corporate turnarounds across the Gulf and India, I learned a foundational truth that rarely appears in standard accounting textbooks: most institutions do not suffer from a lack of wealth. They suffer from \"dead capital\"—massive, under-monetized physical, spatial, and digital substrates sitting on their balance sheets earning zero yield."}</p>
          <p className="inner-copy">{"In my newly released two-volume treatise, The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes (Gulf Book Services Ltd, London), I introduce an engineering discipline designed to break this cycle permanently: Asset Alchemy."}</p>
          <h3 className="mt-8 font-display text-xl font-bold leading-8 text-primary">{"What Is Asset Alchemy? (And Why It Is Not Privatization)"}</h3>
          <p className="inner-copy">{"Traditional privatization is lazy. Selling off a public asset—or a legacy corporate division—gives you a one-time cash sugar rush while permanently stripping away your future equity upside."}</p>
          <p className="inner-copy">{"Asset Alchemy works on the exact opposite principle: 0% sale of title, 100% monetization of right-of-use."}</p>
          <p className="inner-copy">{"Instead of liquidating ownership, you unbundle the latent secondary capabilities of an asset—its physical footprint, vertical airspace, foot traffic, brand nomenclature, or digital data layer—and lease those commercial rights via ring-fenced Special Purpose Vehicles (SPVs) on 30- to 99-year concessions."}</p>
          <p className="inner-copy">{"Consider three practical applications from the book that apply equally to sovereign governance and corporate enterprise:"}</p>
          <h3 className="mt-8 font-display text-xl font-bold leading-8 text-primary">{"1. Absolute Nomenclature & Brand-As-CapEx Offsets"}</h3>
          <p className="inner-copy">{"Why should a state—or an infrastructure operator—drain tax revenue maintaining transit hubs, public screens, or welfare distribution networks when global consumer brands spend billions every year fighting for consumer attention?"}</p>
          <p className="inner-copy">{"By shifting from generic numbering to corporate-sponsored naming rights and district-level CSR/AdEx co-sponsorships, private brand equity absorbs 100% of operational maintenance costs while the institution retains 100% legal ownership."}</p>
          <h3 className="mt-8 font-display text-xl font-bold leading-8 text-primary">{"2. Spatial & High-Altitude Monetization (\"Sky-Level Capability Labs\")"}</h3>
          <p className="inner-copy">{"Traditional balance sheets value land on the ground while ignoring the unpriced vertical airspace and digital corridors above it. Whether leasing station airspace for transit-oriented commercial hubs or zoning high-altitude corridors for next-generation atmospheric and edge data labs, unbundling spatial rights unlocks massive upfront liquidity premiums without acquiring a single square meter of new land."}</p>
          <h3 className="mt-8 font-display text-xl font-bold leading-8 text-primary">{"3. Productizing Internal Digital Stacks (\"Sovereign & Enterprise SaaS\")"}</h3>
          <p className="inner-copy">{"Most organizations treat their internal IT and digital infrastructure purely as a cost center. Yet India’s world-class Digital Public Infrastructure (DPI) proves that battle-tested modular software architectures can be packaged and licensed globally as a high-margin Software-as-a-Service (SaaS) engine—turning an internal cost line into a recurring foreign-exchange royalty stream."}</p>
          <h3 className="mt-8 font-display text-xl font-bold leading-8 text-primary">{"Thinking As If There Is No Box"}</h3>
          <p className="inner-copy">{"When we apply this 20-sector Asset Alchemy matrix at national scale—backed by double-entry econometric ledgers and zero-human smart-contract verification—the math changes dramatically:"}</p>
          <p className="inner-copy">{"* Unlocking just 3.3% ($50 Billion / ~₹4,17,500 Crore) in upfront liquidity premiums from dormant public assets is enough to pre-fund a ₹1,67,000 Crore nationwide modernization grid while leaving a ₹2,50,500 Crore off-grid cash cushion for local municipal debt—and generating ₹6,00,000 Crore in recurring annual project savings."}</p>
          <p className="inner-copy">{"More importantly, the underlying mindset is universal. Whether you are a policymaker architecting Shreshtha Bharat, a CFO restructuring an industrial balance sheet, or an entrepreneur building a high-growth venture, the mandate is the same: stop staring at the constraints of the box—act as if there is no box restricting you at all."}</p>
          <p className="inner-copy">{"This article is just the first glimpse—the gold dust on the surface. If you want to examine the full double-entry ledgers, departmental blueprints, and execution mechanics, I invite you to step inside both volumes."}</p>
          <h3 className="mt-8 font-display text-xl font-bold leading-8 text-primary">{"Explore The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes"}</h3>
          <p className="inner-copy">{"* Volume I (The Macro-Fiscal Architecture): Order on Amazon India"}</p>
          <p className="inner-copy">{"* Volume II (Systemic Execution & Sovereign Registries): Order on Amazon India"}</p>
          <p className="inner-copy">{"* Official Portal & Book Trailer: www.drdd.co.in"}</p>
          <p className="inner-copy">{"Your patronage is our privilege. What is the single biggest \"under-monetized asset\" sitting on balance sheets in your industry today? Share your thoughts in the comments below."}</p>
          <p className="inner-copy">{"#AssetAlchemy #CorporateStrategy #PublicFinance #BalanceSheetOptimization #Innovation #OutOfTheBoxThinking #Leadership #ViksitBharat #DrDD"}</p>
          <div className="flex flex-wrap gap-4 border-t border-edge pt-6">
            <a href={newBookAmazonUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-primary-foreground">Buy Now on Amazon <ExternalLink size={16} aria-hidden="true" /></a>
            <a href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-edge px-5 py-3 text-primary hover:underline">Explore the author's books <ExternalLink size={16} aria-hidden="true" /></a>
            <Link to="/books.html" hash="bankrupt" className="inline-flex items-center gap-2 px-5 py-3 text-primary hover:underline"><BookOpen size={18} aria-hidden="true" />Book details &amp; trailer</Link>
          </div>
        </div>
      </details>
    </div>
  </article>;
}
