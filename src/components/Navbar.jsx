import React, { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';

const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#architect' },
    { name: 'Process', href: '#process' },
    { name: 'Try it live', href: '#demo' },
];

const whatsappHref = 'https://wa.me/918793198054?text=Hi%20Sarang,%20I%20have%20a%20project%20in%20mind.';

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan';

// Name split across the middle of each letter: solid white above, a flowing cyan gradient below.
const styles = `
    html { scroll-padding-top: 4rem; }
    .nav-name {
        color: transparent;
        background-image:
            linear-gradient(to bottom, #fff 54%, transparent 54%),
            linear-gradient(90deg, #00F0FF, #2F7BFF, #B8FBFF, #00F0FF);
        background-size: 100% 100%, 200% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        animation: nav-name-flow 5s linear infinite;
    }
    @keyframes nav-name-flow {
        from { background-position: 0 0, 0% 0; }
        to { background-position: 0 0, 200% 0; }
    }
    @media (prefers-reduced-motion: reduce) {
        .nav-name { animation: none; }
    }
`;

const WhatsAppButton = ({ className = '', onClick }) => (
    <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[--neon-cyan] font-semibold text-black transition-shadow hover:shadow-[0_0_24px_rgba(0,240,255,0.4)] active:scale-[0.98] ${focusRing} ${className}`}
    >
        <MessageCircle size={18} aria-hidden="true" />
        WhatsApp me
    </a>
);

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const toggleRef = useRef(null);
    const close = () => setOpen(false);

    // While the mobile menu is open: lock the page, close on Escape or when the screen widens.
    useEffect(() => {
        if (!open) return;
        // The panel is hidden on wide screens, so never take the scroll lock there.
        const wide = window.matchMedia('(min-width: 768px)');
        if (wide.matches) {
            setOpen(false);
            return;
        }
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKeyDown = (e) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            toggleRef.current?.focus();
        };
        const onWide = () => wide.matches && setOpen(false);

        document.addEventListener('keydown', onKeyDown);
        wide.addEventListener('change', onWide);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', onKeyDown);
            wide.removeEventListener('change', onWide);
        };
    }, [open]);

    // Tabbing out of the open menu closes it, so focus never sits behind the panel.
    const onBlur = (e) => {
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
    };

    return (
        <div onBlur={onBlur}>
            {/* Includes scroll padding: the bar stays on screen, so section jumps must stop below it. */}
            <style>{styles}</style>

            {/* Above the mobile tab bar only while the menu is open, so page modals still cover the bar. */}
            <header data-lenis-prevent={open || undefined} className={`fixed inset-x-0 top-0 border-b border-white/10 bg-[#050505]/95 backdrop-blur-md ${open ? 'z-[70]' : 'z-50'}`}>
                <nav aria-label="Main" className="container mx-auto flex h-16 items-center justify-between gap-4 px-6">
                    <a href="#" onClick={close} className={`flex min-h-[44px] items-center rounded-md ${focusRing}`}>
                        <span className="nav-name whitespace-nowrap text-[1.35rem] font-bold leading-[1.3]">Sarang Kumbhar</span>
                    </a>

                    <div className="hidden items-center gap-5 md:flex lg:gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`whitespace-nowrap rounded-md py-2.5 text-base font-medium text-[#C9C9C9] transition-colors hover:text-[--neon-cyan] ${focusRing}`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <WhatsAppButton className="inline-flex h-11 px-5 text-[15px]" />
                    </div>

                    <button
                        ref={toggleRef}
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        className={`inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-[15px] font-semibold text-white active:scale-[0.98] md:hidden ${focusRing}`}
                    >
                        {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                        {open ? 'Close' : 'Menu'}
                    </button>
                </nav>
            </header>

            {/* A sibling of the header: a blurred parent would trap a fixed panel inside the bar. */}
            <div
                id="mobile-menu"
                data-lenis-prevent
                hidden={!open}
                className="fixed inset-x-0 bottom-0 top-16 z-[70] overflow-y-auto overscroll-contain bg-[#050505] px-6 pb-24 pt-2 md:hidden"
            >
                <ul className="divide-y divide-white/10 border-b border-white/10">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={close}
                                className={`block py-4 text-2xl font-medium text-white active:text-[--neon-cyan] ${focusRing}`}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <WhatsAppButton onClick={close} className="mt-6 flex h-14 w-full text-lg" />
            </div>
        </div>
    );
};

export default Navbar;
