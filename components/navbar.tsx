"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/competences", label: "Skills" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    
    const headerRef = useRef<HTMLElement>(null);
    const brandRef = useRef<HTMLAnchorElement>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);

    // Detect scroll for navbar background
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    useGSAP(() => {
        const brandElement = brandRef.current;

        if (brandElement) {
            const firstName = "ZARCIA";
            const lastName = "MAEVASON";

            const firstNameHtml = firstName
                .split("")
                .map(
                    (char) =>
                        `<span class="brand-char opacity-0 inline-block text-[var(--text-primary)]">${char}</span>`
                )
                .join("");

            const lastNameHtml = lastName
                .split("")
                .map(
                    (char) =>
                        `<span class="brand-char opacity-0 inline-block text-[var(--text-secondary)]">${char}</span>`
                )
                .join("");

            brandElement.innerHTML =
                `${firstNameHtml}<span>&nbsp;</span>${lastNameHtml}`;
        }

        // Initialise les états avant animation
        gsap.set(".nav-cta", { opacity: 0, x: 20 });
        gsap.set(".mobile-menu-btn", { opacity: 0, scale: 0.8 });

        const tl = gsap.timeline();

        tl.from(headerRef.current, {
            y: -40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
        });

        tl.to(
            ".brand-char",
            {
                opacity: 1,
                stagger: 0.04,
                duration: 0.1,
            },
            "-=0.4"
        );

        tl.from(
            ".nav-item",
            {
                y: -15,
                opacity: 0,
                stagger: 0.08,
                duration: 0.4,
            },
            "-=0.3"
        );

        tl.to(
            ".nav-cta",
            {
                opacity: 1,
                x: 0,
                duration: 0.4,
                clearProps: "all",
            },
            "-=0.2"
        );
        
        tl.to(
            ".mobile-menu-btn",
            {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                clearProps: "all",
            },
            "-=0.2"
        );
    }, { scope: headerRef });

    // Animation for mobile menu
    useEffect(() => {
        if (isMobileMenuOpen && mobileMenuRef.current) {
            gsap.fromTo(mobileMenuRef.current,
                { opacity: 0, x: "100%" },
                { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }
            );
            gsap.fromTo(".mobile-nav-item",
                { x: 30, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.05, duration: 0.3, delay: 0.2 }
            );
        }
    }, [isMobileMenuOpen]);

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <header
                ref={headerRef}
                className={`navbar-custom fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    scrolled ? "bg-[var(--cafe-body)]/95 backdrop-blur-md shadow-lg" : ""
                }`}
            >
                <nav className="mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-8 max-w-7xl">
                    {/* Brand Logo */}
                    <Link
                        ref={brandRef}
                        href="/"
                        className="navbar-brand text-sm md:text-base font-black tracking-wider uppercase whitespace-nowrap"
                    >
                        ZARCIA MAEVASON
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-10">
                        <ul className="flex items-center gap-6 lg:gap-8" role="list">
                            {NAV_LINKS.map(({ href, label }) => {
                                const isActive =
                                    href === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(href);

                                return (
                                    <li
                                        key={href}
                                        className="nav-item relative group"
                                    >
                                        <Link
                                            href={href}
                                            className={`text-sm lg:text-base transition-colors duration-300 ${
                                                isActive
                                                    ? "navbar-link-active"
                                                    : "navbar-link hover:text-[var(--cafe-mousse)]"
                                            }`}
                                        >
                                            {label}
                                        </Link>

                                        <span
                                            className={`navbar-underline absolute left-0 -bottom-1 h-[2px] transition-all duration-300 ${
                                                isActive
                                                    ? "w-full"
                                                    : "w-0 group-hover:w-full"
                                            }`}
                                        />
                                    </li>
                                );
                            })}
                        </ul>

                        <Link
                            href="/contact"
                            className="nav-cta hidden md:inline-flex btn-primary text-sm lg:text-base"
                        >
                            Let's Talk
                            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn md:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-300 hover:bg-[var(--cafe-mousse)]/10"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X size={24} className="text-[var(--text-primary)]" />
                        ) : (
                            <Menu size={24} className="text-[var(--text-primary)]" />
                        )}
                    </button>
                </nav>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                ref={mobileMenuRef}
                className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
                    isMobileMenuOpen ? "pointer-events-auto" : "pointer-events-none opacity-0"
                }`}
                style={{
                    background: "linear-gradient(135deg, rgba(62, 39, 35, 0.98) 0%, rgba(30, 20, 18, 0.98) 100%)",
                    backdropFilter: "blur(20px)",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    transform: isMobileMenuOpen ? "translateX(0)" : "translateX(100%)",
                }}
            >
                <div className="flex flex-col h-full pt-20 px-6">
                    {/* Mobile Navigation Links */}
                    <ul className="flex flex-col gap-4 mb-8">
                        {NAV_LINKS.map(({ href, label }) => {
                            const isActive =
                                href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(href);

                            return (
                                <li
                                    key={href}
                                    className="mobile-nav-item"
                                >
                                    <Link
                                        href={href}
                                        onClick={closeMobileMenu}
                                        className={`block py-3 text-lg font-medium transition-all duration-300 ${
                                            isActive
                                                ? "text-[var(--cafe-mousse)] border-l-3 border-[var(--cafe-mousse)] pl-4"
                                                : "text-[var(--text-primary)] hover:text-[var(--cafe-mousse)] hover:pl-4"
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Mobile CTA Button */}
                    <div className="mobile-nav-item">
                        <Link
                            href="/contact"
                            onClick={closeMobileMenu}
                            className="btn-primary w-full justify-center text-center"
                            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                        >
                            Let's Talk
                            <span className="ml-2">→</span>
                        </Link>
                    </div>

                    {/* Footer info in mobile menu */}
                    <div className="mobile-nav-item mt-auto pt-8 pb-6">
                        <div className="w-12 h-0.5 bg-[var(--cafe-mousse)]/30 mx-auto mb-6" />
                        <p className="text-center text-xs text-[var(--text-secondary)]">
                            Full Stack Developer<br />
                            Building modern web applications
                        </p>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .navbar-link {
                    color: var(--text-secondary);
                    transition: color 0.3s ease;
                }
                
                .navbar-link:hover {
                    color: var(--cafe-mousse);
                }
                
                .navbar-link-active {
                    color: var(--cafe-mousse);
                    font-weight: 500;
                }
                
                .navbar-underline {
                    background: linear-gradient(90deg, var(--cafe-mousse), #c9a96e);
                }
                
                @media (max-width: 768px) {
                    .navbar-custom {
                        padding: 0;
                    }
                }
            `}</style>
        </>
    );
}