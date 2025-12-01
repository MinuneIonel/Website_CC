import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
    return (
        <div className="py-24">
            <Container>
                <div className="grid md:grid-cols-2 gap-16">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                            CONTACT
                        </h1>
                        <p className="text-gray-400 text-lg mb-12">
                            Ai o propunere? O reclamație? O teorie a conspirației?
                            <br />
                            Scrie-ne. Răspundem când avem chef.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <h3 className="font-mono uppercase text-sm text-gray-500 mb-2">Email</h3>
                                <a href="mailto:contact@cc.ro" className="text-2xl font-bold hover:text-signal transition-colors">
                                    contact@cc.ro
                                </a>
                            </div>
                            <div>
                                <h3 className="font-mono uppercase text-sm text-gray-500 mb-2">Social</h3>
                                <div className="flex flex-col space-y-2">
                                    <a href="#" className="text-xl hover:text-signal transition-colors">Instagram</a>
                                    <a href="#" className="text-xl hover:text-signal transition-colors">Facebook</a>
                                    <a href="#" className="text-xl hover:text-signal transition-colors">Telegram</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-bunker/20 border border-bunker p-8">
                        <h2 className="text-2xl font-bold mb-6">Formular de Contact</h2>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-mono uppercase text-gray-500 mb-2">Nume</label>
                                <input
                                    type="text"
                                    className="w-full bg-void border border-bunker px-4 py-3 text-smoke focus:outline-none focus:border-signal transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-mono uppercase text-gray-500 mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-void border border-bunker px-4 py-3 text-smoke focus:outline-none focus:border-signal transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-mono uppercase text-gray-500 mb-2">Subiect</label>
                                <select className="w-full bg-void border border-bunker px-4 py-3 text-smoke focus:outline-none focus:border-signal transition-colors">
                                    <option>Colaborare</option>
                                    <option>Presă</option>
                                    <option>Fan Mail</option>
                                    <option>Hate Mail</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-mono uppercase text-gray-500 mb-2">Mesaj</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-void border border-bunker px-4 py-3 text-smoke focus:outline-none focus:border-signal transition-colors"
                                />
                            </div>
                            <Button type="submit" variant="primary" className="w-full">
                                Trimite Mesaj
                            </Button>
                        </form>
                    </div>
                </div>
            </Container>
        </div>
    );
}
