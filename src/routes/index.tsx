import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ShareLinks, SiteFooter, SiteHeader, SocialLinks, Trailer } from "../components/site-chrome";
import { siteAssets } from "../lib/site-assets";
import { amazonAuthorUrl, newBookAmazonUrl } from "../lib/amazon-links";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Inspirational Books | Dr. Durgadoss" },
    { name: "description", content: "DrDD is an inspirational author, speaker and writer with experience spanning over 25 years comprising of depth from industry and width into these inspirational books." },
    { property: "og:title", content: "Inspirational Books | Dr. Durgadoss" },
    { property: "og:description", content: "Dr. Durgadoss — author, inspirational speaker and writer." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const books = [
  { id: "featuredBook", title: "THE BANKRUPT WEALTHY STATE", description: "Asset Alchemy, Zero Taxes. Volume II: Systemic Execution & Sovereign Registries. Dr. R. Durgadoss." },
  { id: "brahmin", title: "THE BRAHMIN WARRIOR", description: "A fable that will change your life! A book that will provide answers to many daunting questions in the minds of every business exective today. A book that exquisitely weaves in many short stories, real events of the business world, quotes and anecdotes." },
  { id: "conquest", title: "THE CONQUEST OF THE EAST", description: "A tale of LOYALTY. DECEIT. STRATEGY. AND SACRIFICE , The Conquest Of The East - The Royal Crown Returns..." },
  { id: "indus", title: "THE INDUS CHALLENGE", description: "Humanity needs to be on the brink for the Nine Unknown Men to Reveal themselves and push us in the right direction. What was the origin of the Nine Unkown Men? How did they decode mysteries in the Chanakya era which even then were ancient? Coming soon the mythological thriller “The Indus Challenge”" },
] as const;

function BookPromotion() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => { dialog?.close(); };
  }, []);
  return <dialog ref={dialogRef} aria-label="The Bankrupt Wealthy State promotion" className="book-promotion" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <div className="footer-panel grid items-center gap-6 border-2 border-edge p-6 text-foreground sm:grid-cols-[1fr_1.2fr] sm:p-8">
      <a href={newBookAmazonUrl} target="_blank" rel="noopener noreferrer" aria-label="Buy The Bankrupt Wealthy State"><img src={siteAssets.featuredBook} width={849} height={1041} fetchPriority="high" alt="The Bankrupt Wealthy State — Volume II book cover" className="mx-auto h-auto w-full max-w-[210px] cover-shadow sm:max-w-none" /></a>
      <div className="text-center sm:text-left">
        <p className="mb-3 font-display text-lg text-primary">NEW BOOK</p>
        <h2 className="font-display text-2xl font-bold leading-9">THE BANKRUPT WEALTHY STATE</h2>
        <p className="mt-4 text-lg">Asset Alchemy, Zero Taxes</p>
        <p className="mt-3 text-sm leading-6">Volume II: Systemic Execution &amp; Sovereign Registries</p>
        <p className="mt-4 font-display">By Dr. R. Durgadoss</p>
        <a href={newBookAmazonUrl} target="_blank" rel="noopener noreferrer" className="mt-6 block border border-edge bg-primary px-5 py-4 text-center font-display font-bold text-primary-foreground hover:underline">Buy Now on Amazon</a>
      </div>
    </div>
    <button onClick={() => dialogRef.current?.close()} aria-label="Close promotion" className="absolute right-1 top-1 flex size-7 items-center justify-center rounded-full bg-footer/90 text-primary-foreground"><X size={18} /></button>
  </dialog>;
}

function Index() {
  return (
    <div className="site-wrapper min-h-screen text-foreground">
      <BookPromotion />
      <ShareLinks path="/" />
      <SiteHeader />

      <main>
        <section id="home-about" className="site-container grid gap-8 pb-[35px] pt-[50px] md:grid-cols-[calc(41.6667%_-_21px)_1fr] md:gap-9">
          <div className="w-full"><img src={siteAssets.portrait} width={525} height={523} fetchPriority="high" alt="Dr. R. Durgadoss" className="h-auto w-full" /></div>
          <div className="min-w-0 text-center">
            <h1 className="section-title">THE AUTHOR</h1>
            <hr className="source-rule" />
            <p className="source-copy">Dr. R. Durgadoss (His associates call him Dr.DD) is an author, inspirational speaker and writer. Dr. DD was a consistent Top rank holder and gold medalist through out his academics. He is a Chartered-Cost-Management Accountant from both India and UK, with a Phd on Corporate Governance. Dr.DD has had a career spanning over two decades comprising of depth from industry and width from management consultancy as highlights.</p>
            <hr className="source-rule" />
            <div className="author-button"><a href="https://drdd.co.in/about-me.html" className="font-display text-[22px] font-bold text-primary-foreground">READ MORE </a></div>
            <a href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block font-display text-lg text-primary underline">Visit my Amazon Author Page</a>
          </div>
        </section>

        <section id="home-quote" className="site-container py-[35px]">
          <div className="quote-panel grid gap-8 p-5 md:grid-cols-[3fr_8fr_1fr] md:gap-0 lg:min-h-[369px] lg:p-[50px]">
            <div className="flex flex-col items-center gap-4 md:px-[18px]"><h4 className="font-display text-2xl text-primary">FOLLOW ME</h4><img src={siteAssets.divider} width={539} height={77} loading="lazy" alt="" className="h-auto w-full max-w-[240px]" /><div className="mt-3"><SocialLinks /></div></div>
            <div className="text-center md:px-[18px]"><img src={siteAssets.weapon} width={220} height={82} loading="lazy" alt="" className="mx-auto h-auto w-[220px]" /><h3 className="mt-[30px] font-display text-xl leading-[30px] text-primary-foreground lg:text-[25px]">“The result <span className="text-primary">may crown you or crucify you</span> on a cross. But we should <span className="text-primary">focus on the roots</span> rather than the fruits. Chase your passion, but learn to face the outcome."</h3></div>
          </div>
        </section>

        <section id="home-upcoming" className="site-container grid gap-8 py-[35px] md:grid-cols-[calc(41.6667%_-_21px)_1fr] md:gap-9">
          <Link to="/books.html" hash="bankrupt" aria-label="The Bankrupt Wealthy State book" className="block self-start overflow-hidden border-[3px] border-edge"><img src={siteAssets.featuredBook} width={849} height={1041} loading="lazy" alt="The Bankrupt Wealthy State — Volume II book cover" className="h-auto w-full transition-transform duration-700 hover:scale-115" /></Link>
          <div className="min-w-0 text-center">
            <h1 className="mb-[34px] font-display text-3xl font-bold uppercase leading-[36px] tracking-[2.5px] text-primary md:text-[44px]">Previous Book: THE BANKRUPT WEALTHY STATE</h1>
            <h2 className="mb-5 mt-5 pt-5 font-display text-2xl font-semibold leading-[30px]">Trailer of the previous book by dr.dd</h2>
            <Trailer id="D9kK5DwPBPI" title="Trailer of the previous book by dr.dd" />
            <p className="source-copy mt-7">THE BANKRUPT WEALTHY STATE — Asset Alchemy, Zero Taxes. Volume II: Systemic Execution &amp; Sovereign Registries. Dr. R. Durgadoss.</p>
            <a href={newBookAmazonUrl} target="_blank" rel="noopener noreferrer" className="video-ribbon mt-6 inline-block px-8 py-5 text-lg text-primary-foreground hover:underline">Buy Now on Amazon</a>
          </div>
        </section>

        <section id="books" className="pb-20 pt-[45px]">
          <div className="site-container">
            <h1 className="section-title text-center">BOOKS</h1>
            <img src={siteAssets.divider} alt="" width={539} height={77} loading="lazy" className="mx-auto mb-9 h-auto w-full max-w-[539px]" />
            <div className="grid gap-9 md:grid-cols-3">{books.map(book => <article key={book.id} className="min-w-0">
              <Link to="/books.html" hash={book.id === "featuredBook" ? "bankrupt" : book.id} aria-label={book.title} className="group relative mx-auto block overflow-hidden focus-visible:outline-2 focus-visible:outline-primary">
                <img src={siteAssets[book.id]} width={book.id === "featuredBook" ? 849 : book.id === "indus" ? 360 : 410} height={book.id === "featuredBook" ? 1041 : book.id === "indus" ? 525 : 569} loading="lazy" alt={`${book.title} book cover`} className="aspect-[410/569] w-full object-cover transition-transform duration-300 group-hover:scale-120" />
                <div className="absolute inset-0 flex flex-col justify-center overflow-auto bg-primary/95 p-5 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 [@media(hover:none)]:relative [@media(hover:none)]:opacity-100">
                  <h3 className="mb-3 text-lg font-bold">{book.title}</h3><p className="text-sm leading-6">{book.description}</p>
                </div>
              </Link>
              <div className="book-ribbon mt-10 py-5 text-center text-base font-bold tracking-wide text-primary-foreground">{book.title}</div>
            </article>)}</div>
          </div>
        </section>

        <section id="home-video" className="site-container py-[35px]">
          <div className="video-panel p-5 lg:px-[50px] lg:py-10"><div className="video-inner grid gap-8 p-5 md:grid-cols-3 lg:-mt-[100px] lg:p-[50px]">{[
            ["AGw-nAFglx4", "Trailer : The Brahmin Warrior"],
            ["Zu0dFDmAECo", "Trailer : The Conquest of the East"],
            ["bSFsHxVSKMs", "THE SHACKLES OF THE WARRIOR BOOK TRAILOR"],
          ].map(([id, title]) => id && title && <div key={id} className="min-w-0"><div className="border-2 border-edge bg-primary"><Trailer id={id} title={title} /></div><div className="video-ribbon mt-5 px-5 py-[17px] text-center text-[11px] font-semibold uppercase leading-[17px] tracking-[0.7px] text-primary-foreground">{title}</div></div>)}</div></div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
