import Link from "next/link";

interface MemberProps {
    name: string;
    slug: string;
    role: string;
    imageUrl?: string;
}

export function MemberCard({ name, slug, role, imageUrl }: MemberProps) {
    return (
        <Link href={`/members/${slug}`} className="group block relative aspect-[4/5] overflow-hidden rounded-2xl bg-bunker">
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={name}
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-700 font-mono text-xs uppercase">
                    [No Image]
                </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />

            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-xl font-bold text-white group-hover:text-signal transition-colors">
                    {name}
                </h3>
                <p className="text-sm font-medium text-gray-400">
                    {role}
                </p>
            </div>
        </Link>
    );
}
