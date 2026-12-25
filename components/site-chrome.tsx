import Link from "next/link";
import pages from "@/content/pages.json";

const MENU: [string, [string, string][]][] = [
  ["Explore", [["Destinations", "explore"], ["Wildlife", "wildlife"], ["History", "history"], ["Tea & Golf", "tea-and-golf"], ["Temples", "temple"], ["Satras", "satras-of-assam"], ["Buddhism", "buddhism"], ["Charaideo", "charaideo"]]],
  ["Experience", [["Festivals", "bihu-festival"], ["Cuisine", "cuisine"], ["River Cruises", "river-cruises"], ["Blog", "blog"]]],
  ["Engage", [["Tour Packages", "conductedtour"], ["Safari Packages", "safari-packages"], ["Tour Operators", "tour-operators"], ["Tour Guides", "tour-guides"], ["Restaurants", "restaurants"], ["Value Stay", "hotel-list"]]],
  ["About", [["About Us", "about-us"], ["Contact Us", "contact-us"], ["Downloads", "download"]]],
];

export function SiteHeader() {
  return (
    <header className="border-b border-border-subtle bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-4 px-6 py-3">
        <Link href="/">
          <img src="/assam-tourism-logo.png" alt="Awesome Assam home" className="h-16 w-auto" />
        </Link>
        <nav className="flex flex-wrap items-start gap-2 pt-4 text-sm font-semibold">
          {MENU.map(([title, links]) => (
            <details key={title} className="rounded-2xl border border-border-subtle px-4 py-2">
              <summary className="cursor-pointer">{title}</summary>
              <ul className="mt-2 space-y-2 font-normal">
                {links.filter(([, slug]) => slug in pages).map(([label, slug]) => (
                  <li key={slug}>
                    <a href={`/${slug}`} className="hover:underline">{label}</a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-bg-dark px-6 py-10 text-center text-sm text-white">
      <div className="flex flex-wrap justify-center gap-5">
        {[["Terms of Use", "terms-of-use"], ["Privacy Policy", "privacy-policy"], ["Disclaimer", "disclaimer"], ["Site Map", "site-map"], ["Contact Us", "contact-us"]].map(([label, slug]) => (
          <a key={slug} href={`/${slug}`} className="hover:underline">{label}</a>
        ))}
      </div>
      <p className="mt-4">© 2026 Assam Tourism Development Corporation</p>
    </footer>
  );
}
