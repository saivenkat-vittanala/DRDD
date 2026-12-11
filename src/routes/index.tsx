import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Facebook, Linkedin, Menu, Twitter, Youtube, X } from "lucide-react";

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
  ["HOME", "/"], ["ABOUT ME", "about-me.html"], ["BOOKS", "books.html"],
  ["EVENTS", "events.html"], ["MEDIA", "media.html"], ["CONTACT", "contact.php"],
] as const;

const books = [
  { id: "brahmin", title: "THE BRAHMIN WARRIOR", description: "A fable that will change your life! A book that will provide answers to many daunting questions in the minds of every business exective today. A book that exquisitely weaves in many short stories, real events of the business world, quotes and anecdotes." },
  { id: "conquest", title: "THE CONQUEST OF THE EAST", description: "A tale of LOYALTY. DECEIT. STRATEGY. AND SACRIFICE , The Conquest Of The East - The Royal Crown Returns..." },
  { id: "indus", title: "THE INDUS CHALLENGE", description: "Humanity needs to be on the brink for the Nine Unknown Men to Reveal themselves and push us in the right direction. What was the origin of the Nine Unkown Men? How did they decode mysteries in the Chanakya era which even then were ancient? Coming soon the mythological thriller “The Indus Challenge”" },
];

function SocialLinks() {
  const social = [
    { name: "Facebook", href: "https://www.facebook.com/DrDurgadoss", icon: Facebook },
    { name: "Twitter", href: "https://twitter.com/DrDurgadoss", icon: Twitter },
    { name: "LinkedIn", href: "https://in.linkedin.com/in/dr-r-durgadoss-aiyer-294b7211", icon: Linkedin },
    { name: "Google Plus", href: "https://plus.google.com/107697928973372364348", icon: null },
    { name: "YouTube", href: "https://www.youtube.com/user/DurgadossAiyer", icon: Youtube },
  ];
  return <ul className="flex flex-wrap gap-3">{social.map(({ name, href, icon: Icon }) => <li key={name}><a className="flex size-9 items-center justify-center border border-current/25 transition-colors hover:bg-primary hover:text-primary-foreground" href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{Icon ? <Icon size={16} /> : <span className="text-sm font-bold">g+</span>}</a></li>)}</ul>;
}

// Missing source images are reserved, never replaced by fabricated author or book artwork.
function ArtworkSpace({ kind }: { kind: "portrait" | "book" }) {
  return <div aria-label={kind === "portrait" ? "Dr. Durgadoss artwork not supplied" : "Original book cover not supplied"} className={`bg-muted ${kind === "portrait" ? "aspect-[4/5] w-full" : "aspect-[2/3] w-full"}`} />;
}

function Trailer({ id, title }: { id: string; title: string }) {
  return <iframe title={title} className="aspect-video w-full border-0 bg-muted" src={`https://www.youtube.com/embed/${id}`} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header id="main-header" className="border-b border-border bg-card">
        <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-7 lg:grid-cols-[1fr_2fr]">
          <a href="/" aria-label="Dr. Durgadoss home" className="font-display text-3xl font-bold text-primary">Dr. Durgadoss</a>
          {hydrated && <button className="flex items-center gap-2 text-sm lg:hidden" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}{menuOpen ? "Hide Menu" : "Show Menu"}</button>}
          <nav id="main-navigation" aria-label="Main navigation" className={`${menuOpen ? "block" : "hidden"} col-span-2 lg:col-span-1 lg:block`}>
            <ul className="flex flex-col gap-5 text-xs font-bold tracking-wider lg:flex-row lg:justify-end lg:gap-7">{navigation.map(([name, href]) => <li key={name}><a href={href} {...(name === "HOME" ? { "aria-current": "page" as const } : {})} className={`inline-block py-2 transition-colors hover:text-primary ${name === "HOME" ? "text-primary" : ""}`}>{name}</a></li>)}</ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="home-about" className="site-container grid gap-10 py-12 md:grid-cols-[5fr_7fr] md:gap-14 md:py-16">
          <div className="mx-auto w-full max-w-96"><ArtworkSpace kind="portrait" /></div>
          <div className="min-w-0 self-center">
            <h1 className="section-title">THE AUTHOR</h1>
            <hr className="my-6 border-border" />
            <p className="text-base leading-8 text-muted-foreground">Dr. R. Durgadoss (His associates call him Dr.DD) is an author, inspirational speaker and writer. Dr. DD was a consistent Top rank holder and gold medalist through out his academics. He is a Chartered-Cost-Management Accountant from both India and UK, with a Phd on Corporate Governance. Dr.DD has had a career spanning over two decades comprising of depth from industry and width from management consultancy as highlights.</p>
            <hr className="my-6 border-border" />
            <a href="about-me.html" className="inline-block border border-primary px-7 py-3 text-xs font-bold tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground">READ MORE </a>
          </div>
        </section>

        <section id="home-quote" className="bg-secondary">
          <div className="site-container grid gap-8 py-12 md:grid-cols-[3fr_8fr] md:gap-16">
            <div className="flex flex-col gap-6 md:border-r md:border-border md:pr-7"><h4 className="text-sm font-bold tracking-widest">FOLLOW ME</h4><SocialLinks /></div>
            <h3 className="font-display text-2xl leading-relaxed md:text-3xl">“The result <span className="text-primary">may crown you or crucify you</span> on a cross. But we should <span className="text-primary">focus on the roots</span> rather than the fruits. Chase your passion, but learn to face the outcome."</h3>
          </div>
        </section>

        <section id="home-upcoming" className="site-container grid gap-10 py-14 md:grid-cols-[5fr_7fr] md:gap-14 md:py-20">
          <a href="books.html" aria-label="The Brahmin Warrior book" className="mx-auto block w-full max-w-80"><ArtworkSpace kind="book" /></a>
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-bold leading-tight md:text-[44px]">Previous Book: The Brahmin Warrior</h1>
            <h2 className="mb-6 mt-5 text-2xl font-semibold">Trailer of the previous book by dr.dd</h2>
            <Trailer id="AGw-nAFglx4" title="Trailer of the previous book by dr.dd" />
            <p className="mt-7 text-base leading-8 text-muted-foreground">The Brahmin Warrior - Aditya &amp; his mother were rescued from the slave market by a Sufi ascetic, who hands them over to Abdul gafoor, a Mughal commander. Aditya grows up to become the most skilful warrior in the army of the Hindu king hemu. But, can he be trusted? Find out in this action-packed page-turner."</p>
          </div>
        </section>

        <section id="books" className="bg-secondary py-14 md:py-20">
          <div className="site-container">
            <h1 className="section-title mb-10 text-center">BOOKS</h1>
            <div className="grid gap-10 md:grid-cols-3">{books.map(book => <article key={book.id} className="min-w-0">
              <a href={`books.html#${book.id}`} aria-label={book.title} className="group relative mx-auto block max-w-72 focus-visible:outline-2 focus-visible:outline-primary">
                <ArtworkSpace kind="book" />
                <div className="absolute inset-0 flex flex-col justify-center overflow-auto bg-primary/95 p-5 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 [@media(hover:none)]:relative [@media(hover:none)]:opacity-100">
                  <h3 className="mb-3 text-lg font-bold">{book.title}</h3><p className="text-sm leading-6">{book.description}</p>
                </div>
              </a>
              <div className="mt-5 text-center text-sm font-bold tracking-wide">{book.title}</div>
            </article>)}</div>
          </div>
        </section>

        <section id="home-video" className="site-container py-14 md:py-20">
          <div className="grid gap-8 md:grid-cols-3">{[
            ["AGw-nAFglx4", "Trailer : The Brahmin Warrior"],
            ["Zu0dFDmAECo", "Trailer : The Conquest of the East"],
            ["bSFsHxVSKMs", "THE SHACKLES OF THE WARRIOR BOOK TRAILOR"],
          ].map(([id, title]) => id && title && <div key={id} className="min-w-0"><Trailer id={id} title={title} /><div className="mt-4 text-sm font-semibold leading-6">{title}</div></div>)}</div>
        </section>
      </main>

      <footer className="bg-footer text-footer-foreground">
        <div className="site-container py-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div><h3 className="footer-title">Like Me</h3><hr className="mb-6 w-12 border-primary" /><iframe title="Dr Durgadoss Facebook page" src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FDrDurgadoss&tabs=timeline&width=340&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=623124684515830" className="h-[285px] w-full border-0" loading="lazy" /></div>
            <div><h3 className="footer-title">Follow Me</h3><hr className="mb-6 w-12 border-primary" /><a href="https://twitter.com/DrDurgadoss" target="_blank" rel="noopener noreferrer" className="text-sm hover:underline">Tweets by @DrDurgadoss</a></div>
            <div><h3 className="footer-title">QUICK LINKS</h3><hr className="mb-6 w-12 border-primary" /><ul className="space-y-3 text-xs tracking-wider">{[["HOME", "/"], ["ABOUT ME", "about-me.html"], ["BLOG", "http://drdurgadoss.blogspot.in/"], ["INTERVIEW", "interview.html"], ["DISCLAIMER", "disclaimer.html"]].map(([name, href]) => <li key={name}><a href={href} className="hover:underline" {...(name === "BLOG" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{name}</a></li>)}</ul><div className="mt-7"><SocialLinks /></div></div>
          </div>
          <p className="mt-10 border-t border-current/15 pt-6 text-xs">Copyright © 2026. All Rights Reserved. Dr. DD.</p>
        </div>
      </footer>
    </div>
  );
}
