import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { NEXT_EVENT_QUERY, SETTINGS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const [nextEvent, settings] = await Promise.all([
    client.fetch(NEXT_EVENT_QUERY),
    client.fetch(SETTINGS_QUERY)
  ]);

  const homeLabels = settings?.homePage || {
    heroTitle: "CONTROVERSE CONSPIRAȚII",
    heroSubtitle: "Colectiv interdisciplinar. Oscilăm între ironie și sinceritate.",
    nextOperationLabel: "Următoarea Operațiune",
    archiveLabel: "Arhivă"
  };

  const navLabels = settings?.mainNav || {
    about: "About",
    events: "Events",
    members: "Members",
    lexicon: "Lexicon"
  };

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale mix-blend-overlay" />
        <Container className="relative z-10 text-center">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 leading-none text-white uppercase">
            {homeLabels.heroTitle}
          </h1>
          <p className="text-lg md:text-xl font-mono text-gray-400 max-w-2xl mx-auto mb-8">
            {homeLabels.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/events" variant="primary" className="rounded-full">
              {navLabels.events}
            </Button>
            <Button href="/about" variant="ghost" className="rounded-full">
              {navLabels.about}
            </Button>
          </div>
        </Container>
      </section>

      {/* Next Event Section */}
      <section>
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-bunker/50 border border-white/5 backdrop-blur-xl group">
            <div className="absolute top-0 right-0 bg-signal text-white px-6 py-2 font-medium text-sm rounded-bl-2xl">
              {homeLabels.nextOperationLabel}
            </div>

            {nextEvent ? (
              <div className="grid md:grid-cols-2 gap-12 items-center p-8 md:p-12">
                <div>
                  <div className="text-signal font-medium mb-3">
                    {new Date(nextEvent.date).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight group-hover:text-signal transition-colors duration-300">
                    {nextEvent.title}
                  </h2>
                  <div className="text-gray-400 mb-8 text-lg leading-relaxed line-clamp-3">
                    {nextEvent.location}
                  </div>
                  <Button href={`/events/${nextEvent.slug}`} variant="glitch" className="rounded-full">
                    Detalii & Bilete
                  </Button>
                </div>
                <div className="h-80 rounded-2xl bg-black/50 border border-white/5 flex items-center justify-center text-gray-600 font-mono overflow-hidden relative">
                  {nextEvent.imageUrl ? (
                    <img
                      src={nextEvent.imageUrl}
                      alt={nextEvent.title}
                      className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black animate-pulse" />
                  )}
                </div>
              </div>
            ) : (
              <div className="p-12 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Liniște Radio</h2>
                <p className="text-gray-400 mb-6">Nicio operațiune planificată momentan.</p>
                <Button href="/events" variant="ghost" className="rounded-full">
                  {homeLabels.archiveLabel}
                </Button>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Entry Points */}
      <section>
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Cine suntem",
                desc: "Consiliul celor 12 și departamentele.",
                link: "/about",
                label: navLabels.about,
              },
              {
                title: "Agenții",
                desc: "Poeți, artiști, organizatori.",
                link: "/members",
                label: navLabels.members,
              },
              {
                title: "Lexicon",
                desc: "Glosarul mitologiei interne.",
                link: "/lexicon",
                label: navLabels.lexicon,
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className="block p-8 rounded-3xl bg-bunker/30 border border-white/5 hover:bg-bunker/50 hover:border-white/10 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="text-xs font-medium text-gray-500 mb-4 uppercase tracking-wider">
                  {item.label}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-signal transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
