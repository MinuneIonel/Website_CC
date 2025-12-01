import { Container } from "@/components/ui/Container";

export default function AboutPage() {
    return (
        <div className="py-24">
            <Container>
                {/* Manifesto */}
                <div className="mb-24">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                        MANIFEST
                    </h1>
                    <div className="prose prose-invert prose-xl max-w-3xl">
                        <p className="text-smoke leading-relaxed">
                            Controverse Conspirații (CC) este un colectiv interdisciplinar născut din plictiseală și frustrare.
                        </p>
                        <p className="text-gray-400">
                            Suntem anti-elitiști, dar avem standarde.
                            <br />
                            Suntem serioși, dar râdem de noi înșine.
                            <br />
                            Suntem o conspirație deschisă.
                        </p>
                        <p className="text-gray-400">
                            Nu avem curatori. Nu avem "statement-uri" academice.
                            Avem doar energie, haos și dorința de a construi ceva viu.
                        </p>
                    </div>
                </div>

                {/* Timeline */}
                <div className="grid md:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-2xl font-bold mb-8 border-b border-bunker pb-4">
                            Cronologie
                        </h2>
                        <div className="space-y-12 border-l border-bunker pl-8 relative">
                            {[
                                { year: "2025", title: "CC 4", desc: "Violență și Vitalitate. Lansarea antologiei." },
                                { year: "2025", title: "CC 3", desc: "Haos Organizat. Primul performance colectiv major." },
                                { year: "2024", title: "Geneza", desc: "Prima întâlnire a Consiliului. S-a băut multă cafea." },
                            ].map((item) => (
                                <div key={item.title} className="relative">
                                    <div className="absolute -left-[37px] top-1 w-4 h-4 bg-void border border-signal rounded-full" />
                                    <div className="font-mono text-signal text-sm mb-1">{item.year}</div>
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Structure */}
                    <div>
                        <h2 className="text-2xl font-bold mb-8 border-b border-bunker pb-4">
                            Structura
                        </h2>
                        <div className="space-y-6">
                            {[
                                { dept: "Propagandă", desc: "Design, Social Media, Minciuni Frumoase" },
                                { dept: "Logistică", desc: "Cabluri, Lumini, Bere" },
                                { dept: "Creație", desc: "Poezie, Teatru, Muzică, Zgomot" },
                                { dept: "Finanțe", desc: "Departament inexistent momentan" },
                            ].map((item) => (
                                <div key={item.dept} className="group border border-bunker p-6 hover:border-signal transition-colors">
                                    <h3 className="text-lg font-bold mb-2 group-hover:text-signal transition-colors">
                                        {item.dept}
                                    </h3>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
