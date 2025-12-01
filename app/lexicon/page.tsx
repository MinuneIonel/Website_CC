"use client";

import { Container } from "@/components/ui/Container";
import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client";
import { ALL_LEXICON_QUERY } from "@/sanity/lib/queries";

export default function LexiconPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [entries, setEntries] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        client.fetch(ALL_LEXICON_QUERY).then((data) => {
            setEntries(data);
            setLoading(false);
        });
    }, []);

    const filteredEntries = entries.filter((entry) =>
        entry.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.definition.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="py-24">
            <Container>
                <div className="mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Lexicon</h1>
                    <p className="text-gray-400 max-w-xl text-lg mb-8">
                        Glosarul termenilor interni. Dacă nu înțelegi, înseamnă că nu trebuie să înțelegi.
                    </p>

                    <input
                        type="text"
                        placeholder="Caută în arhivă..."
                        className="w-full max-w-md bg-bunker/50 border border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-signal transition-colors"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block w-8 h-8 border-2 border-signal border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {filteredEntries.map((entry) => (
                            <div key={entry.slug} className="p-6 rounded-2xl bg-bunker/30 border border-white/5 hover:bg-bunker/50 transition-colors group">
                                <h3 className="text-xl font-bold text-signal mb-2 group-hover:text-white transition-colors">
                                    {entry.term}
                                </h3>
                                <p className="text-gray-300 leading-relaxed">
                                    {entry.definition}
                                </p>
                            </div>
                        ))}
                        {!loading && filteredEntries.length === 0 && (
                            <p className="text-gray-500">Niciun rezultat găsit.</p>
                        )}
                    </div>
                )}
            </Container>
        </div>
    );
}
