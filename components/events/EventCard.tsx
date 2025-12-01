import Link from "next/link";
import { Button } from "../ui/Button";

interface EventProps {
    title: string;
    slug: string;
    date: string;
    location: string;
    type: string;
    imageUrl?: string;
}

export function EventCard({ title, slug, date, location, type, imageUrl }: EventProps) {
    return (
        <div className="group relative flex flex-col h-full overflow-hidden rounded-2xl bg-bunker/50 hover:bg-bunker transition-colors duration-500">
            <div className="aspect-[4/5] relative overflow-hidden">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-700 font-mono text-xs uppercase bg-bunker">
                        [No Signal]
                    </div>
                )}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-medium text-white rounded-full border border-white/10">
                    {type}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="text-signal font-medium text-sm mb-2">{date}</div>
                <h3 className="text-2xl font-bold mb-2 leading-tight text-white group-hover:text-signal transition-colors">
                    {title}
                </h3>
                <div className="text-gray-400 text-sm mb-6">{location}</div>
                <div className="mt-auto">
                    <Button href={`/events/${slug}`} variant="ghost" className="w-full text-xs">
                        Detalii
                    </Button>
                </div>
            </div>
        </div>
    );
}
