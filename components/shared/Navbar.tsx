"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
    Aperture,
    Menu,
    Moon,
    Sun,
    ChevronDown,
    User,
    LayoutDashboard,
    Plus,
    Building2,
    CalendarDays,
    LogOut,
    Loader2,
} from "lucide-react";

import logo from "../../app/icon.png";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import { signOut, useSession } from "@/lib/auth-client";
import { toast } from "sonner";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Studios", href: "/studios" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "About Us", href: "/about" },
];

function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { theme, setTheme } = useTheme();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [tabletOpen, setTabletOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const { data: session, isPending } = useSession();
    const user = session?.user;

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const handleLogout = async () => {
        try {
            setLoading(true);

            const { error } = await signOut();

            if (error) {
                toast.error(error.message || "Logout failed.");
                return;
            }

            setProfileOpen(false);
            setMobileOpen(false);
            setTabletOpen(false);

            toast.success("Logged out successfully!");

            router.push("/");
            router.refresh();
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const userLinks = [
        {
            name: "Profile",
            href: "/profile",
            icon: User,
        },
        {
            name: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "Add New Studio",
            href: "/add-studio",
            icon: Plus,
        },
        {
            name: "My Studio Listings",
            href: "/my-listings",
            icon: Building2,
        },
        {
            name: "My Bookings",
            href: "/my-bookings",
            icon: CalendarDays,
        },
    ];

    const initials = user?.name
        ? user.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "U";

    const AuthLinks = isPending ? (
        <></>
    ) : user ? (
        <div className="relative">
            <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-label="Open user menu"
                className="flex items-center gap-2 rounded-full border border-border p-1.5 pr-3 transition-colors hover:bg-accent"
            >
                {user.image ? (
                    <Image
                        width={32}
                        height={32}
                        src={user.image}
                        alt={user.name || "User"}
                        className="h-8 w-8 rounded-full object-cover"
                    />
                ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-sm font-semibold text-white">
                        {initials}
                    </div>
                )}

                <span className="max-w-28 truncate text-sm font-medium text-foreground">
                    {user.name}
                </span>

                <ChevronDown
                    size={16}
                    className={`text-muted-foreground transition-transform ${profileOpen ? "rotate-180" : ""}`}
                />
            </button>

            {profileOpen && (
                <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-xl border border-border bg-card p-2 shadow-xl">
                    <div className="border-b border-border px-3 py-3">
                        <p className="truncate text-sm font-semibold text-foreground">
                            {user.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                        </p>
                    </div>

                    <div className="py-2">
                        {userLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setProfileOpen(false)}
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${isActive(link.href)
                                        ? "bg-purple-500/10 text-purple-500"
                                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                        }`}
                                >
                                    <Icon size={17} />
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="border-t border-border pt-2">
                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={loading}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-500/10 disabled:opacity-60"
                        >
                            {loading ? (
                                <Loader2 size={17} className="animate-spin" />
                            ) : (
                                <LogOut size={17} />
                            )}
                            {loading ? "Logging out..." : "Logout"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    ) : (
        <>
            <Link
                href="/login"
                onClick={() => {
                    setMobileOpen(false);
                    setTabletOpen(false);
                }}
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
                Login
            </Link>

            <Link
                href="/register"
                onClick={() => {
                    setMobileOpen(false);
                    setTabletOpen(false);
                }}
                className="rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
            >
                Get Started
            </Link>
        </>
    );

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-xl">
            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link href="/" className="group flex shrink-0 items-center gap-2">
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
                        <Sun className="hidden h-5 w-5 text-foreground dark:block" />
                        <Moon className="block h-5 w-5 text-foreground dark:hidden" />
                    </button>

                    {AuthLinks}
                </div>

                {/* Tablet Actions */}
                <div className="hidden items-center gap-3 md:flex lg:hidden">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-accent"
                    >
                        <Sun className="hidden h-5 w-5 text-foreground dark:block" />
                        <Moon className="block h-5 w-5 text-foreground dark:hidden" />
                    </button>

                    {AuthLinks}

                    <Sheet open={tabletOpen} onOpenChange={setTabletOpen}>
                        <SheetTrigger
                            render={
                                <Button variant="outline" size="icon" aria-label="Open Tablet Menu" />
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

                            <div className="mt-3 flex flex-col gap-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setTabletOpen(false)}
                                        className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive(link.href)
                                            ? "bg-purple-500/10 text-purple-500"
                                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                {/* Mobile Navigation */}
                <div className="flex items-center gap-2 md:hidden">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent hover:bg-accent"
                    >
                        <Sun className="hidden h-5 w-5 dark:block" />
                        <Moon className="block h-5 w-5 dark:hidden" />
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
                                {AuthLinks}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
