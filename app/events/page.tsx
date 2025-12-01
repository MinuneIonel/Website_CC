import { Container } from "@/components/ui/Container";
import { EventCard } from "@/components/events/EventCard";
import { client } from "@/sanity/lib/client";
import { ALL_EVENTS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function EventsPage() {
    const events = await client.fetch(ALL_EVENTS_QUERY);

    return (
        <div className="py-24">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">Arhiva Operațiunilor</h1>
                        <p className="text-gray-400 max-w-xl text-lg">
                            Istoricul intervențiilor noastre publice. Viitorul este nescris, trecutul este editabil.
                        </p>
                    </div>
                </div>

                {events.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {events.map((event: any) => (
                            <div key={event.slug} className="h-full">
                                <EventCard {...event} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 border border-white/10 rounded-3xl bg-bunker/30">
                        <p className="text-gray-500 text-xl font-medium">Nu există date în arhivă.</p>
                    </div>
                )}
            </Container>
        </div>
    );
}
