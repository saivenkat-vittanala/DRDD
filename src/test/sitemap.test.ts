import { describe, expect, it } from "vitest";
import { getRouter } from "@/router";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public sitemap", () => {
  it("lists the homepage, About Me, Books and Blogs pages, not the sitemap endpoint", () => {
    expect(sitemapStaticPaths(getRouter())).toEqual(["/", "/about-me.html", "/blogs.html", "/books.html"]);
  });

  it("uses the public domain and omits unverified modification dates", () => {
    const entries = sitemapStaticPaths(getRouter()).map((path) => ({ path }));
    const xml = sitemapXML("https://www.drdd.co.in", entries);
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(Array.from(document.querySelectorAll("loc"), (node) => node.textContent)).toEqual([
      "https://www.drdd.co.in/",
      "https://www.drdd.co.in/about-me.html",
      "https://www.drdd.co.in/blogs.html",
      "https://www.drdd.co.in/books.html",
    ]);
    expect(document.querySelector("lastmod")).toBeNull();
  });
});