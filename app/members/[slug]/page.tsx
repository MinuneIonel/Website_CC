import { Container } from "@/components/ui/Container";
import { client } from "@/sanity/lib/client";
import { MEMBER_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import { Instagram, Globe, Mail } from "lucide-react";

export const revalidate = 60;

interface PageProps {
    params: { slug: string };
}

export default async function MemberPage({ params }: PageProps) {
    const member = await client.fetch(MEMBER_BY_SLUG_QUERY, { slug: params.slug });

    if (!member) {
        notFound();
    }

    return (
        <div className="min-h-screen py-24">
            <Container>
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-bunker">
                        {member.imageUrl ? (
                            <img
                                src={member.imageUrl}
                                alt={member.name}
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-700 font-mono">
                                [NO IMAGE]
                            </div>
                        )}
                    </div>

                    <div className="space-y-8">
                        <div>
                            <div className="inline-block px-4 py-1 bg-white/10 text-white text-sm font-medium rounded-full mb-4 border border-white/10">
                                {member.department || "Agent Independent"}
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-2">{member.name}</h1>
                            <p className="text-xl text-signal font-medium">{member.role}</p>
                        </div>

                        <div className="prose prose-invert prose-lg text-gray-300">
                            <p>{member.bio || "Informațiile despre acest agent sunt clasificate."}</p>
                        </div>

                        <div className="flex gap-4 pt-8 border-t border-white/10">
                            {/* Mock Socials for now as schema defines 'socials' as array but structure is loose */}
                            <a href="#" className="p-3 bg-bunker rounded-full text-white hover:bg-signal transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-3 bg-bunker rounded-full text-white hover:bg-signal transition-colors">
                                <Globe size={20} />
                            </a>
                            <a href="#" className="p-3 bg-bunker rounded-full text-white hover:bg-signal transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
