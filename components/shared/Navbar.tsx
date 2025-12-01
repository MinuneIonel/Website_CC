import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { client } from "@/sanity/lib/client";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";

export async function Navbar() {
    const settings = await client.fetch(SETTINGS_QUERY);
    const nav = settings?.mainNav || {
        about: "About",
        events: "Events",
        members: "Members",
        lexicon: "Lexicon",
        contact: "Contact"
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md supports-[backdrop-filter]:bg-black/40">
            <Container>
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-xl font-bold tracking-tight text-white hover:text-signal transition-colors">
                        {settings?.siteTitle || "CC"}<span className="text-signal">.</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-8">
                        <NavLink href="/about">{nav.about}</NavLink>
                        <NavLink href="/events">{nav.events}</NavLink>
                        <NavLink href="/members">{nav.members}</NavLink>
                        <NavLink href="/lexicon">{nav.lexicon}</NavLink>
                        <NavLink href="/contact">{nav.contact}</NavLink>
                    </div>

                    {/* Mobile Menu (Simplified for Server Component) */}
                    <div className="md:hidden">
                        {/* Note: Interactive mobile menu requires Client Component wrapper. 
                 For now, keeping it simple or we can make a client wrapper. 
                 Let's keep the link to 'Menu' or just a simple icon that goes to a full menu page if we don't want client JS here. 
                 Actually, the previous Navbar was a Client Component. I should keep it as Client Component but fetch data in a parent Server Component (Layout) or make Navbar async?
                 Next.js 13+ allows async components. But if it has state (isOpen), it must be 'use client'.
                 So we need a wrapper or pass data as props.
                 
                 Strategy: Make Navbar a Server Component that fetches data, and passes it to a Client Component 'NavbarClient'.
                 OR: Just fetch inside the client component? No, better to fetch on server.
                 
                 Simplest: Navbar becomes async (Server), fetches data, renders desktop links.
                 For mobile, it renders a <MobileNav nav={nav} /> which is a client component.
             */}
                        <MobileNav nav={nav} />
                    </div>
                </div>
            </Container>
        </nav>
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
        >
            {children}
        </Link>
    );
}

// Client Component for Mobile
import { MobileNav } from "./MobileNav";
