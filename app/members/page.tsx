import { Container } from "@/components/ui/Container";
import { MemberCard } from "@/components/members/MemberCard";
import { client } from "@/sanity/lib/client";
import { ALL_MEMBERS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function MembersPage() {
    const members = await client.fetch(ALL_MEMBERS_QUERY);

    return (
        <div className="py-24">
            <Container>
                <div className="mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">Agenții</h1>
                    <p className="text-gray-400 max-w-xl text-lg">
                        Cei care au depus jurământul. Sau doar au completat un formular.
                    </p>
                </div>

                {members.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {members.map((member: any) => (
                            <MemberCard key={member.slug} {...member} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 border border-white/10 rounded-3xl bg-bunker/30">
                        <p className="text-gray-500 text-xl font-medium">Nu există membri înregistrați.</p>
                    </div>
                )}
            </Container>
        </div>
    );
}
