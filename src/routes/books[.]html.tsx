import { createFileRoute, Link } from "@tanstack/react-router";
import { ShareLinks, SiteFooter, SiteHeader, Trailer } from "../components/site-chrome";
import { books, type Book } from "../lib/books";
import { siteAssets } from "../lib/site-assets";
import { amazonAuthorUrl } from "../lib/amazon-links";

const title = "Buy Books by Dr. Durgadoss";
const description = "Choose any of these books written by Dr. Durgadoss, with trailers and links to buy. Includes the new book The Bankrupt Wealthy State.";

export const Route = createFileRoute("/books.html")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  // The site's own fonts have no Tamil letters; phones and computers without a Tamil font would show empty boxes.
  links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Noto+Serif+Tamil:wght@400;700&display=swap" }],
  }),
  component: Books,
});

function BookShelf() {
  return (
    <nav aria-label="All books" className="pt-10">
      <ul className="flex snap-x gap-5 overflow-x-auto px-3 pb-4 pt-3 md:grid md:grid-cols-7 md:gap-3 md:overflow-visible lg:gap-5">
        {books.map((book) => (
          <li key={book.id} className="w-32 shrink-0 snap-start scroll-ml-3 md:w-auto">
            <a href={`#${book.id}`} className="group block text-center">
              <span className="relative block">
                <img src={book.cover.src} width={book.cover.width} height={book.cover.height} alt="" className="cover-shadow aspect-[410/569] w-full object-cover transition-transform duration-300 group-hover:-translate-y-1" />
                {book.id === "bankrupt" && <span className="absolute inset-x-0 bottom-0 bg-primary py-1 text-sm text-primary-foreground md:text-xs lg:text-sm">{book.label}</span>}
              </span>
              <span className="mt-3 block text-base leading-5 md:text-sm lg:text-base group-hover:text-primary">{book.shortTitle}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function BookDetails({ book, first }: { book: Book; first: boolean }) {
  return (
    <article id={book.id} aria-labelledby={`${book.id}-title`} className="scroll-mt-6">
      {!first && <img src={siteAssets.divider} alt="" width={539} height={77} loading="lazy" className="mx-auto h-auto w-full max-w-[539px]" />}
      <div className="grid gap-8 py-12 md:grid-cols-[1fr_2fr] md:gap-9">
        <img src={book.cover.src} width={book.cover.width} height={book.cover.height} {...(first ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} alt={`${book.title} book cover`} className="cover-shadow mx-auto h-auto w-full max-w-[380px] self-start" />
        <div className="min-w-0">
          {book.label && <p className="mb-4 font-display text-[30px] font-bold leading-9">{book.label}</p>}
          <h2 id={`${book.id}-title`} className="mb-4 font-display text-2xl font-bold leading-[30px] text-primary">{book.title}</h2>
          {book.subtitle && <p className="mb-4 font-display text-lg font-bold leading-7">{book.subtitle}</p>}
          {book.paragraphs.map((text) => <p key={text} className="inner-copy mb-4">{text}</p>)}
          <div className={`mt-7 grid gap-7 ${book.trailer ? "lg:grid-cols-[1.6fr_1fr]" : ""}`}>
            {book.trailer && (
              <section aria-label={`${book.title} trailer`}>
                <h3 className="mb-3 font-display text-lg font-bold leading-7">Trailer</h3>
                <div className="border-2 border-edge bg-primary"><Trailer id={book.trailer} title={`Trailer : ${book.shortTitle}`} /></div>
              </section>
            )}
            <section aria-label={`Buy ${book.title}`}>
              <h3 className="mb-3 font-display text-lg font-bold leading-7">Buy at a bookstore or at</h3>
              <ul className={`grid gap-3 sm:grid-cols-2 ${book.trailer ? "lg:grid-cols-1" : ""}`}>
                {book.buyLinks.map(({ store, href }) => (
                  <li key={store}><a href={href} target="_blank" rel="noopener noreferrer" className="video-ribbon block px-4 py-[18px] text-center text-lg leading-6 tracking-[0.7px] text-primary-foreground hover:underline">{store}</a></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}

function Books() {
  return (
    <div className="site-wrapper min-h-screen text-foreground">
      <ShareLinks path="/books.html" />
      <SiteHeader />
      <main className="site-container pt-[35px]">
        <div className="page-title-panel">
          <h1 className="my-3 font-display text-2xl font-bold leading-[30px] text-primary">BOOKS</h1>
          <img src={siteAssets.divider} alt="" width={539} height={77} className="mx-auto h-auto w-full max-w-[539px]" />
          <nav aria-label="Breadcrumb" className="px-[10px] py-[6px] text-xl">
            <ol className="flex justify-center gap-3 text-primary-foreground">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li aria-hidden="true">|</li>
              <li aria-current="page">Books</li>
            </ol>
          </nav>
        </div>
        <div className="pt-8 text-center"><a href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" className="inline-block border border-edge bg-primary px-6 py-4 font-display text-primary-foreground hover:underline">Visit my Amazon Author Page</a></div>
        <BookShelf />
        {books.map((book, index) => <BookDetails key={book.id} book={book} first={index === 0} />)}
      </main>
      <SiteFooter />
    </div>
  );
}
