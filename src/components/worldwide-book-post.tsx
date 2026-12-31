import { Globe2 } from "lucide-react";
import announcement from "../assets/bankrupt-worldwide.jpeg.asset.json";
import { newBookAmazonUrl } from "../lib/amazon-links";

export function WorldwideBookPost() {
  return <article aria-labelledby="worldwide-title" className="mb-10 border border-edge bg-background/70 p-6 sm:p-8">
    <div className="mb-5 flex items-center gap-3 font-display text-sm text-primary"><Globe2 aria-hidden="true" size={26} />NOW AVAILABLE WORLDWIDE</div>
    <h2 id="worldwide-title" className="mb-6 font-display text-2xl font-bold leading-9 text-primary">Now Available Worldwide: The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes (Vol. I &amp; II) by Dr. R. Durgadoss</h2>
    <div className="grid items-start gap-8 md:grid-cols-[307px_minmax(0,1fr)]">
      <img src={announcement.url} alt="The Bankrupt Wealthy State — now available worldwide, Volumes I and II" width={307} height={307} className="mx-auto h-auto w-full max-w-[307px]" />
      <div className="min-w-0">
        <p className="inner-copy mb-5">The Bankrupt Wealthy State: Asset Alchemy, Zero Taxes, Volumes I and II, by Dr. R. Durgadoss is now available worldwide.</p>
        <h3 className="mb-3 font-display text-xl font-bold text-primary">Order your copies in India</h3>
        <div className="mb-7 flex flex-wrap gap-3">
          <a href={newBookAmazonUrl} target="_blank" rel="noopener noreferrer" className="border border-edge bg-primary px-5 py-3 font-display text-primary-foreground hover:underline">Amazon India</a>
          <a href="https://bookscape.com/product-details/the-bankrupt-wealthy-state-9781917529488" target="_blank" rel="noopener noreferrer" className="border border-edge bg-primary px-5 py-3 font-display text-primary-foreground hover:underline">Bookscape</a>
        </div>
        <h3 className="mb-3 font-display text-xl font-bold text-primary">Online availability around the world</h3>
        <p className="inner-copy mb-6">Also available at Amazon (US, UK, UAE and EU), Barnes &amp; Noble, Walmart.com, Target.com, Waterstones, Blackwell’s, Foyles, Saxo, GulfBooks.ae, Kinokuniya and YES24.</p>
        <h3 className="mb-3 font-display text-xl font-bold text-primary">Order at an overseas bookstore</h3>
        <p className="inner-copy mb-4">Visit the counter at Barnes &amp; Noble in the US or Waterstones in the UK and request your copies using these ISBNs:</p>
        <ul className="inner-copy mb-6 list-disc space-y-2 pl-6"><li>Volume I: 9781917529488</li><li>Volume II: 9781917529495</li></ul>
        <p className="inner-copy">More details: <a href="https://www.drdd.co.in" className="text-primary underline">www.drdd.co.in</a></p>
      </div>
    </div>
  </article>;
}