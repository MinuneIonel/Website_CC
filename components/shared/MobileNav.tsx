"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export function MobileNav({ nav }: { nav: any }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                className="text-white"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X /> : <Menu />}
            </button>

            {isOpen && (
                <div className="absolute top-16 left-0 right-0 bg-black/95 border-b border-white/10 p-4 space-y-4 backdrop-blur-xl animate-in slide-in-from-top-2">
                    <MobileNavLink href="/about" onClick={() => setIsOpen(false)}>{nav.about}</MobileNavLink>
                    <MobileNavLink href="/events" onClick={() => setIsOpen(false)}>{nav.events}</MobileNavLink>
                    <MobileNavLink href="/members" onClick={() => setIsOpen(false)}>{nav.members}</MobileNavLink>
                    <MobileNavLink href="/lexicon" onClick={() => setIsOpen(false)}>{nav.lexicon}</MobileNavLink>
                    <MobileNavLink href="/contact" onClick={() => setIsOpen(false)}>{nav.contact}</MobileNavLink>
                </div>
            )}
        </>
    );
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="block text-lg font-medium text-gray-300 hover:text-white transition-colors py-2"
        >
            {children}
        </Link>
    );
}
