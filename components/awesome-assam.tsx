import pages from "@/content/pages.json";

const BASE = "https://assamtourism.gov.in/";

// Uses the copied page once it exists, otherwise the old site.
const href = (page: string) => {
  const slug = page.replace(/\.(php|html)$/, "").toLowerCase();
  return slug in pages ? `/${slug}` : BASE + page;
};

const GROUPS = [
  {
    title: "Explore",
    text: "Wildlife, history, tea gardens, temples and satras across Assam.",
    links: [["Destinations", "Explore.php"], ["Wildlife", "Wildlife.php"], ["History", "History.php"], ["Tea & Golf", "tea-and-golf.php"], ["Rural Charm", "Rural-Charm.php"], ["Temples", "Temple.php"], ["Satras of Assam", "Satras-of-Assam.php"], ["Buddhism in Assam", "Buddhism.php"], ["Charaideo", "charaideo.php"]],
  },
  {
    title: "Experience",
    text: "Bihu celebrations, Assamese food and cruises on the Brahmaputra.",
    links: [["Events & Festivals", "bihu-festival.php"], ["Cuisines", "cuisine.php"], ["River Cruises", "River-Cruises.php"], ["Adventure", "Adrenaline-Rush.php"], ["Blog", "Blog.php"]],
  },
  {
    title: "Engage",
    text: "Plan your visit with tours, safaris, stays and local guides.",
    links: [["Tour Packages", "ConductedTour.php"], ["Safari Packages", "Safari-packages.php"], ["ATDC Properties", "atdc-properties.php"], ["Value Stay", "hotel-list.php"], ["Tour Operators", "Tour-Operators.php"], ["Tour Guides", "Tour-Guides.php"], ["Restaurants", "Restaurants.php"], ["Contact Us", "Contact-Us.php"]],
  },
];

const SOCIAL = [
  ["X", "https://x.com/aweassam"],
  ["Facebook", "https://www.facebook.com/aweassam"],
  ["Instagram", "https://www.instagram.com/awesomeassam"],
  ["YouTube", "https://www.youtube.com/@awesomeassam1699"],
];

export default function AwesomeAssam() {
  return (
    <section id="awesome-assam" className="relative z-10 bg-white px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-semibold">#AwesomeAssam</p>
        <h2 className="mt-2 text-center font-display text-3xl font-bold md:text-5xl">
          Explore a world unlike any other
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.title} className="rounded-3xl border border-border-subtle p-6">
              <h3 className="font-display text-2xl font-bold">{g.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{g.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.links.map(([label, page]) => (
                  <li key={page}>
                    <a href={href(page)} className="inline-block rounded-full border border-border-subtle px-4 py-2 text-sm hover:bg-accent-green">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm font-semibold">
          {SOCIAL.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
