import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Facebook, Linkedin, Menu, Twitter, Youtube, X } from "lucide-react";
import { siteAssets } from "../lib/site-assets";

const navigation = [
  ["HOME", "/"], ["ABOUT ME", "/about-me.html"], ["BOOKS", "/books.html"],
  ["EVENTS", "https://drdd.co.in/events.html"], ["MEDIA", "https://drdd.co.in/media.html"], ["CONTACT", "https://drdd.co.in/contact.php"],
] as const;

export function SocialLinks() {
  const social = [
    { name: "Facebook", href: "https://www.facebook.com/DrDurgadoss", icon: Facebook },
    { name: "Twitter", href: "https://twitter.com/DrDurgadoss", icon: Twitter },
    { name: "LinkedIn", href: "https://in.linkedin.com/in/dr-r-durgadoss-aiyer-294b7211", icon: Linkedin },
    { name: "Google Plus", href: "https://plus.google.com/107697928973372364348", icon: null },
    { name: "YouTube", href: "https://www.youtube.com/user/DurgadossAiyer", icon: Youtube },
  ];
  return <ul className="flex flex-wrap justify-center gap-1">{social.map(({ name, href, icon: Icon }) => <li key={name}><a className="flex h-7 w-8 items-center justify-center border border-primary-foreground bg-primary text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary" href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{Icon ? <Icon size={14} /> : <span className="text-sm font-bold">g+</span>}</a></li>)}</ul>;
}

export function Trailer({ id, title }: { id: string; title: string }) {
  return <iframe title={title} className="aspect-video w-full border-0 bg-muted" src={`https://www.youtube.com/embed/${id}`} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />;
}

export function ShareLinks({ path }: { path: "/" | "/books.html" | "/blogs.html" | "/about-me.html" }) {
  const pageUrl = `https://drdd.co.in${path}`;
  return (
    <aside aria-label="Share this website" className="fixed left-0 top-1/4 z-10 hidden sm:block">
      <ul>{[
        { name: "facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`, icon: Facebook },
        { name: "twitter", href: `https://twitter.com/intent/tweet?url=${pageUrl}`, icon: Twitter },
        { name: "google-plus", href: `https://plus.google.com/share?url=${pageUrl}`, icon: null },
        { name: "linkedin", href: `https://www.linkedin.com/shareArticle?mini=true&url=${pageUrl}`, icon: Linkedin },
        { name: "pinterest", href: `https://pinterest.com/pin/create/button/?url=${pageUrl}`, icon: null },
      ].map(({ name, href, icon: Icon }) => <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`share with: ${name}`} className={`share-${name} flex size-8 items-center justify-center text-primary-foreground`}>{Icon ? <Icon size={17} /> : <span className="font-bold">{name === "pinterest" ? "p" : "g+"}</span>}</a></li>)}</ul>
    </aside>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);
  return (
    <header id="main-header">
      <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 pt-8 md:pt-[50px] lg:grid-cols-[1fr_2fr] lg:gap-9">
        <Link to="/" aria-label="Dr. Durgadoss home"><img src={siteAssets.logo} alt="Dr. Durgadoss" width={100} height={97} className="h-[97px] w-[100px]" /></Link>
        {hydrated && <button className="flex items-center gap-2 text-sm lg:hidden" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}{menuOpen ? "Hide Menu" : "Show Menu"}</button>}
        <nav id="main-navigation" aria-label="Main navigation" className={`${menuOpen ? "block" : "hidden"} col-span-2 lg:col-span-1 lg:block`}>
          <ul className="nav-frame flex flex-col px-5 font-display font-bold tracking-[1.5px] lg:flex-row lg:justify-center lg:px-6">{navigation.map(([name, href]) => {
            const className = "inline-block px-[9px] py-[17px] text-base leading-[38px] transition-colors hover:text-primary xl:text-lg";
            return <li key={name}>{href === "/" || href === "/books.html" || href === "/about-me.html"
              ? <Link to={href} activeOptions={{ exact: true, includeHash: false }} activeProps={{ className: "text-accent" }} inactiveProps={{ className: "text-nav" }} className={className}>{name}</Link>
              : <a href={href} className={`${className} text-nav`}>{name}</a>}</li>;
          })}</ul>
          <div className="mt-3 text-center"><Link to="/blogs.html" activeOptions={{ exact: true }} className="font-display text-sm font-bold tracking-wider text-primary hover:underline">BLOGS</Link></div>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="pb-3 pt-9">
      <div className="site-container">
        <div className="footer-panel grid gap-10 p-5 md:grid-cols-3 lg:p-[50px]">
          <div><h3 className="footer-title">Like Me</h3><img src={siteAssets.footerDivider} alt="" width={294} height={17} loading="lazy" className="mb-5 h-auto w-full" /><iframe title="Dr Durgadoss Facebook page" src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FDrDurgadoss&tabs=timeline&width=340&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=623124684515830" className="h-[285px] w-full border-0" loading="lazy" /></div>
          <div><h3 className="footer-title">Follow Me</h3><img src={siteAssets.footerDivider} alt="" width={294} height={17} loading="lazy" className="mb-5 h-auto w-full" /><a href="https://twitter.com/DrDurgadoss" target="_blank" rel="noopener noreferrer" className="text-sm text-nav hover:underline">Tweets by @DrDurgadoss</a></div>
          <div><h3 className="footer-title">QUICK LINKS</h3><img src={siteAssets.footerDivider} alt="" width={294} height={17} loading="lazy" className="mb-5 h-auto w-full" /><ul className="footer-links space-y-3 text-sm tracking-wider">{[["HOME", "/"], ["ABOUT ME", "/about-me.html"], ["BLOG", "/blogs.html"], ["INTERVIEW", "https://drdd.co.in/interview.html"], ["DISCLAIMER", "https://drdd.co.in/disclaimer.html"]].map(([name, href]) => <li key={name}>{href === "/blogs.html" || href === "/about-me.html" ? <Link to={href} className="hover:underline">{name}</Link> : <a href={href} className="hover:underline">{name}</a>}</li>)}</ul><div className="mt-7"><SocialLinks /></div></div>
        </div>
        <p className="pb-2 pt-6 text-[15px] font-semibold">Copyright © 2026. All Rights Reserved. Dr. DD.</p>
      </div>
    </footer>
  );
}
