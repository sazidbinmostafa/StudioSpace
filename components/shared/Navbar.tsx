"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import { Aperture, Menu, Moon, Sun } from "lucide-react";
import logo from "../../app/icon.png"

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Studios", href: "/studios" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "About Us", href: "/about-us" },
];

function Navbar() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl">
            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link href="/" className="flex shrink-0 items-center gap-2 group">
                    <Image
                        src={logo}
                        alt="StudioSpace Logo"
                        width={32}
                        height={32}
                        className="transition-transform duration-500 ease-in-out group-hover:rotate-180"
                    />
                    <span className="text-xl font-bold text-foreground">
                        Studio<span className="text-purple-500">Space</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${isActive(link.href)
                                ? "bg-purple-500/10 text-purple-500"
                                : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden items-center gap-3 lg:flex">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-accent"
                    >
                        <Sun className="h-5 w-5 hidden dark:block text-foreground" />
                        <Moon className="h-5 w-5 block dark:hidden text-foreground" />
                    </button>

                    <Link
                        href="/login"
                        className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                        Login
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Navigation */}
                <div className="flex items-center gap-2 lg:hidden">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-accent"
                    >
                        <Sun className="h-5 w-5 hidden dark:block" />
                        <Moon className="h-5 w-5 block dark:hidden" />
                    </button>

                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger
                            render={
                                <Button variant="outline" size="icon" aria-label="Open menu" />
                            }
                        >
                            <Menu className="h-5 w-5" />
                        </SheetTrigger>

                        <SheetContent side="right" className="w-75">
                            <SheetHeader>
                                <SheetTitle className="flex items-center gap-2">
                                    <Aperture className="h-6 w-6 text-purple-500" />
                                    Studio<span className="text-purple-500">Space</span>
                                </SheetTitle>
                            </SheetHeader>

                            <div className="mt-8 flex flex-col gap-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive(link.href)
                                            ? "bg-purple-500/10 text-purple-500"
                                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>

                            <div className="mt-8 flex flex-col gap-3 border-t pt-6">
                                <Link
                                    href="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full rounded-lg border px-4 py-2.5 text-center text-sm font-medium transition-colors hover:bg-accent"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full rounded-lg bg-purple-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                                >
                                    Get Started
                                </Link>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;