import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { client } from "@/sanity/lib/client";
import { EVENT_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";

export const revalidate = 60;

interface PageProps {
    params: { slug: string };
}

export default async function EventPage({ params }: PageProps) {
    const event = await client.fetch(EVENT_BY_SLUG_QUERY, { slug: params.slug });

    if (!event) {
        notFound();
    }

    return (
        <div className="min-h-screen pb-24">
            {/* Hero Image */}
            <div className="h-[50vh] relative overflow-hidden">
                {event.imageUrl ? (
                    <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover grayscale"
                    />
                ) : (
                    <div className="w-full h-full bg-bunker flex items-center justify-center text-gray-700 font-mono">
                        [NO SIGNAL]
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <Container className="absolute bottom-0 left-0 right-0 pb-12">
                    <div className="inline-block px-4 py-1 bg-signal text-white text-sm font-medium rounded-full mb-4">
                        {event.type}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{event.title}</h1>
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-gray-300">
                        <div className="flex items-center gap-2">
                            <span className="text-signal">DATA:</span>
                            {new Date(event.date).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-signal">LOCAȚIE:</span>
                            {event.location}
                        </div>
                    </div>
                </Container>
            </div>

            <Container className="mt-12">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                        <div className="prose prose-invert max-w-none">
                            <p className="text-lg leading-relaxed text-gray-300">
                                {/* Fallback for description if it's just text, or we need PortableText for blocks */}
                                {Array.isArray(event.description) ? "Descrierea este formatată complex." : event.description || "Fără descriere."}
                            </p>
                        </div>

                        {event.gallery && event.gallery.length > 0 && (
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6">Galerie</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {event.gallery.map((img: any, i: number) => (
                                        <div key={i} className="aspect-video rounded-xl overflow-hidden bg-bunker">
                                            <img src={img.url} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-8">
                        <div className="p-6 rounded-3xl bg-bunker/30 border border-white/5">
                            <h3 className="text-xl font-bold text-white mb-4">Line-up</h3>
                            {event.lineup && event.lineup.length > 0 ? (
                                <ul className="space-y-3">
                                    {event.lineup.map((artist: any) => (
                                        <li key={artist.slug} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0">
                                            <span className="text-white font-medium">{artist.name}</span>
                                            <span className="text-xs text-gray-500 uppercase">{artist.role}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500 text-sm">Urmează să fie anunțat.</p>
                            )}
                        </div>

                        <Button href="/contact" variant="primary" className="w-full rounded-full">
                            Rezervă Loc
                        </Button>
                    </div>
                </div>
            </Container>
        </div>
    );
}
