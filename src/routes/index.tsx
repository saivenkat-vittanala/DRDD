import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Facebook, Linkedin, Menu, Twitter, Youtube, X } from "lucide-react";
import { siteAssets } from "../lib/site-assets";

export const Route = createFileRoute("/")({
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

const navigation = [
  ["HOME", "/"], ["ABOUT ME", "https://drdd.co.in/about-me.html"], ["BOOKS", "https://drdd.co.in/books.html"],
  ["EVENTS", "https://drdd.co.in/events.html"], ["MEDIA", "https://drdd.co.in/media.html"], ["CONTACT", "https://drdd.co.in/contact.php"],
] as const;

const books = [
  { id: "featuredBook", title: "THE BANKRUPT WEALTHY STATE", description: "Asset Alchemy, Zero Taxes. Volume II: Systemic Execution & Sovereign Registries. Dr. R. Durgadoss." },
  { id: "brahmin", title: "THE BRAHMIN WARRIOR", description: "A fable that will change your life! A book that will provide answers to many daunting questions in the minds of every business exective today. A book that exquisitely weaves in many short stories, real events of the business world, quotes and anecdotes." },
  { id: "conquest", title: "THE CONQUEST OF THE EAST", description: "A tale of LOYALTY. DECEIT. STRATEGY. AND SACRIFICE , The Conquest Of The East - The Royal Crown Returns..." },
  { id: "indus", title: "THE INDUS CHALLENGE", description: "Humanity needs to be on the brink for the Nine Unknown Men to Reveal themselves and push us in the right direction. What was the origin of the Nine Unkown Men? How did they decode mysteries in the Chanakya era which even then were ancient? Coming soon the mythological thriller “The Indus Challenge”" },
] as const;

function SocialLinks() {
  const social = [
    { name: "Facebook", href: "https://www.facebook.com/DrDurgadoss", icon: Facebook },
    { name: "Twitter", href: "https://twitter.com/DrDurgadoss", icon: Twitter },
    { name: "LinkedIn", href: "https://in.linkedin.com/in/dr-r-durgadoss-aiyer-294b7211", icon: Linkedin },
    { name: "Google Plus", href: "https://plus.google.com/107697928973372364348", icon: null },
    { name: "YouTube", href: "https://www.youtube.com/user/DurgadossAiyer", icon: Youtube },
  ];
  return <ul className="flex flex-wrap justify-center gap-1">{social.map(({ name, href, icon: Icon }) => <li key={name}><a className="flex h-7 w-8 items-center justify-center border border-primary-foreground bg-primary text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary" href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{Icon ? <Icon size={14} /> : <span className="text-sm font-bold">g+</span>}</a></li>)}</ul>;
}

function BookPromotion() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => { dialog?.close(); };
  }, []);
  return <dialog ref={dialogRef} aria-label="The Brahmin Warrior promotion" className="book-promotion" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <a href="https://amzn.to/32oMhYs" target="_blank" rel="noopener noreferrer" aria-label="Buy The Brahmin Warrior"><img src={siteAssets.popup} width={662} height={472} alt="The Brahmin Warrior — Buy Now — By Dr. Durgadoss" className="block h-auto w-full" /></a>
    <button onClick={() => dialogRef.current?.close()} aria-label="Close promotion" className="absolute right-1 top-1 flex size-7 items-center justify-center rounded-full bg-footer/90 text-primary-foreground"><X size={18} /></button>
  </dialog>;
}

function Trailer({ id, title }: { id: string; title: string }) {
  return <iframe title={title} className="aspect-video w-full border-0 bg-muted" src={`https://www.youtube.com/embed/${id}`} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);
  return (
    <div className="site-wrapper min-h-screen text-foreground">
      <BookPromotion />
      <aside aria-label="Share this website" className="fixed left-0 top-1/4 z-10 hidden sm:block">
        <ul>{[
          { name: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=https://drdd.co.in/", icon: Facebook },
          { name: "twitter", href: "https://twitter.com/intent/tweet?url=https://drdd.co.in/", icon: Twitter },
          { name: "google-plus", href: "https://plus.google.com/share?url=https://drdd.co.in/", icon: null },
          { name: "linkedin", href: "https://www.linkedin.com/shareArticle?mini=true&url=https://drdd.co.in/", icon: Linkedin },
          { name: "pinterest", href: "https://pinterest.com/pin/create/button/?url=https://drdd.co.in/", icon: null },
        ].map(({ name, href, icon: Icon }) => <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`share with: ${name}`} className={`share-${name} flex size-8 items-center justify-center text-primary-foreground`}>{Icon ? <Icon size={17} /> : <span className="font-bold">{name === "pinterest" ? "p" : "g+"}</span>}</a></li>)}</ul>
      </aside>
      <header id="main-header">
        <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 pt-8 md:pt-[50px] lg:grid-cols-[1fr_2fr] lg:gap-9">
          <a href="/" aria-label="Dr. Durgadoss home"><img src={siteAssets.logo} alt="Dr. Durgadoss" width={100} height={97} className="h-[97px] w-[100px]" /></a>
          {hydrated && <button className="flex items-center gap-2 text-sm lg:hidden" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}{menuOpen ? "Hide Menu" : "Show Menu"}</button>}
          <nav id="main-navigation" aria-label="Main navigation" className={`${menuOpen ? "block" : "hidden"} col-span-2 lg:col-span-1 lg:block`}>
            <ul className="nav-frame flex flex-col px-5 font-display font-bold tracking-[1.5px] lg:flex-row lg:justify-center lg:px-6">{navigation.map(([name, href]) => <li key={name}><a href={href} {...(name === "HOME" ? { "aria-current": "page" as const } : {})} className={`inline-block px-[9px] py-[17px] text-base leading-[38px] transition-colors hover:text-primary xl:text-lg ${name === "HOME" ? "text-accent" : "text-nav"}`}>{name}</a></li>)}</ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="home-about" className="site-container grid gap-8 pb-[35px] pt-[50px] md:grid-cols-[calc(41.6667%_-_21px)_1fr] md:gap-9">
          <div className="w-full"><img src={siteAssets.portrait} width={525} height={523} fetchPriority="high" alt="Dr. R. Durgadoss" className="h-auto w-full" /></div>
          <div className="min-w-0 text-center">
            <h1 className="section-title">THE AUTHOR</h1>
            <hr className="source-rule" />
            <p className="source-copy">Dr. R. Durgadoss (His associates call him Dr.DD) is an author, inspirational speaker and writer. Dr. DD was a consistent Top rank holder and gold medalist through out his academics. He is a Chartered-Cost-Management Accountant from both India and UK, with a Phd on Corporate Governance. Dr.DD has had a career spanning over two decades comprising of depth from industry and width from management consultancy as highlights.</p>
            <hr className="source-rule" />
            <div className="author-button"><a href="https://drdd.co.in/about-me.html" className="font-display text-[22px] font-bold text-primary-foreground">READ MORE </a></div>
          </div>
        </section>

        <section id="home-quote" className="site-container py-[35px]">
          <div className="quote-panel grid gap-8 p-5 md:grid-cols-[3fr_8fr_1fr] md:gap-0 lg:min-h-[369px] lg:p-[50px]">
            <div className="flex flex-col items-center gap-4 md:px-[18px]"><h4 className="font-display text-2xl text-primary">FOLLOW ME</h4><img src={siteAssets.divider} width={539} height={77} loading="lazy" alt="" className="h-auto w-full max-w-[240px]" /><div className="mt-3"><SocialLinks /></div></div>
            <div className="text-center md:px-[18px]"><img src={siteAssets.weapon} width={220} height={82} loading="lazy" alt="" className="mx-auto h-auto w-[220px]" /><h3 className="mt-[30px] font-display text-xl leading-[30px] text-primary-foreground lg:text-[25px]">“The result <span className="text-primary">may crown you or crucify you</span> on a cross. But we should <span className="text-primary">focus on the roots</span> rather than the fruits. Chase your passion, but learn to face the outcome."</h3></div>
          </div>
        </section>

        <section id="home-upcoming" className="site-container grid gap-8 py-[35px] md:grid-cols-[calc(41.6667%_-_21px)_1fr] md:gap-9">
          <a href="https://drdd.co.in/books.html" aria-label="The Bankrupt Wealthy State book" className="block self-start overflow-hidden border-[3px] border-edge"><img src={siteAssets.featuredBook} width={849} height={1041} loading="lazy" alt="The Bankrupt Wealthy State — Volume II book cover" className="h-auto w-full transition-transform duration-700 hover:scale-115" /></a>
          <div className="min-w-0 text-center">
            <h1 className="mb-[34px] font-display text-3xl font-bold uppercase leading-[36px] tracking-[2.5px] text-primary md:text-[44px]">Previous Book: THE BANKRUPT WEALTHY STATE</h1>
            <h2 className="mb-5 mt-5 pt-5 font-display text-2xl font-semibold leading-[30px]">Trailer of the previous book by dr.dd</h2>
            <Trailer id="D9kK5DwPBPI" title="Trailer of the previous book by dr.dd" />
            <p className="source-copy mt-7">THE BANKRUPT WEALTHY STATE — Asset Alchemy, Zero Taxes. Volume II: Systemic Execution &amp; Sovereign Registries. Dr. R. Durgadoss.</p>
          </div>
        </section>

        <section id="books" className="pb-20 pt-[45px]">
          <div className="site-container">
            <h1 className="section-title text-center">BOOKS</h1>
            <img src={siteAssets.divider} alt="" width={539} height={77} loading="lazy" className="mx-auto mb-9 h-auto w-full max-w-[539px]" />
            <div className="grid gap-9 md:grid-cols-3">{books.map(book => <article key={book.id} className="min-w-0">
              <a href={book.id === "featuredBook" ? "https://drdd.co.in/books.html" : `https://drdd.co.in/books.html#${book.id}`} aria-label={book.title} className="group relative mx-auto block overflow-hidden focus-visible:outline-2 focus-visible:outline-primary">
                <img src={siteAssets[book.id]} width={book.id === "featuredBook" ? 849 : book.id === "indus" ? 360 : 410} height={book.id === "featuredBook" ? 1041 : book.id === "indus" ? 525 : 569} loading="lazy" alt={`${book.title} book cover`} className="aspect-[410/569] w-full object-cover transition-transform duration-300 group-hover:scale-120" />
                <div className="absolute inset-0 flex flex-col justify-center overflow-auto bg-primary/95 p-5 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 [@media(hover:none)]:relative [@media(hover:none)]:opacity-100">
                  <h3 className="mb-3 text-lg font-bold">{book.title}</h3><p className="text-sm leading-6">{book.description}</p>
                </div>
              </a>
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

      <footer className="pb-3 pt-9">
        <div className="site-container">
          <div className="footer-panel grid gap-10 p-5 md:grid-cols-3 lg:p-[50px]">
            <div><h3 className="footer-title">Like Me</h3><img src={siteAssets.footerDivider} alt="" width={294} height={17} loading="lazy" className="mb-5 h-auto w-full" /><iframe title="Dr Durgadoss Facebook page" src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FDrDurgadoss&tabs=timeline&width=340&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=623124684515830" className="h-[285px] w-full border-0" loading="lazy" /></div>
            <div><h3 className="footer-title">Follow Me</h3><img src={siteAssets.footerDivider} alt="" width={294} height={17} loading="lazy" className="mb-5 h-auto w-full" /><a href="https://twitter.com/DrDurgadoss" target="_blank" rel="noopener noreferrer" className="text-sm text-nav hover:underline">Tweets by @DrDurgadoss</a></div>
            <div><h3 className="footer-title">QUICK LINKS</h3><img src={siteAssets.footerDivider} alt="" width={294} height={17} loading="lazy" className="mb-5 h-auto w-full" /><ul className="footer-links space-y-3 text-sm tracking-wider">{[["HOME", "/"], ["ABOUT ME", "https://drdd.co.in/about-me.html"], ["BLOG", "http://drdurgadoss.blogspot.in/"], ["INTERVIEW", "https://drdd.co.in/interview.html"], ["DISCLAIMER", "https://drdd.co.in/disclaimer.html"]].map(([name, href]) => <li key={name}><a href={href} className="hover:underline" {...(name === "BLOG" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{name}</a></li>)}</ul><div className="mt-7"><SocialLinks /></div></div>
          </div>
          <p className="pb-2 pt-6 text-[15px] font-semibold">Copyright © 2026. All Rights Reserved. Dr. DD.</p>
        </div>
      </footer>
    </div>
  );
}
