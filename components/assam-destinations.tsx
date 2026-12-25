const PLACES = [
  { name: "Manas National Park", image: "manas.png", text: "Forests and grasslands at the foothills of the Himalayas, a UNESCO World Heritage Site." },
  { name: "Majuli", image: "majuli.png", text: "A river island in the Brahmaputra, known for its Vaishnavite satras and mask making." },
  { name: "Kamakhya Temple", image: "kamakhya.png", text: "A revered Shakti shrine on Nilachal Hill in Guwahati." },
  { name: "Kaziranga National Park", image: "kaziranga.png", text: "A UNESCO World Heritage Site and home of the one-horned rhinoceros." },
];

export default function AssamDestinations() {
  return (
    <section id="destinations" className="relative z-10 bg-white px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-display text-3xl font-bold md:text-5xl">Destinations of Assam</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map((p) => (
            <article key={p.name} className="overflow-hidden rounded-3xl border border-border-subtle">
              {p.image ? (
                <img src={`/destinations/${p.image}`} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />
              ) : (
                <div className="flex aspect-square items-center justify-center bg-bg-dark p-6 text-center text-white">Photo coming soon</div>
              )}
              <div className="p-5">
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-2 text-sm text-text-muted">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
