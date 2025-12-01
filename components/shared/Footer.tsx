import { Container } from "@/components/ui/Container";
import { client } from "@/sanity/lib/client";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";

export async function Footer() {
    const settings = await client.fetch(SETTINGS_QUERY);
    const footerText = settings?.footer || "© 2025 Controverse Conspirații.";

    return (
        <footer className="border-t border-white/10 bg-black py-12 mt-auto">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-gray-500 text-sm font-medium">
                        {footerText}
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Instagram</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Email</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
