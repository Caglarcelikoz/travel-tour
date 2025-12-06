"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tripTypes } from "@/lib/data/constants";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
            <span className="hidden sm:inline">Xplore Turkiye & Beyond</span>
            <span className="sm:hidden">Xplore</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:space-x-6">
          <Link
            href="/"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Home
          </Link>
          <div className="relative group">
            <button className="text-sm font-medium text-foreground transition-colors hover:text-primary flex items-center">
              Reizen
            </button>
            <div className="absolute left-0 mt-2 w-56 rounded-md bg-white shadow-lg border border-primary/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="py-2">
                {tripTypes.map((type) => (
                  <Link
                    key={type.id}
                    href={`/reizen/${type.id}`}
                    className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary"
                  >
                    {type.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link
            href="/over-ons"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Over Ons
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Contact
          </Link>
          <Button asChild>
            <Link href="/contact">Reis Aanvragen</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-primary/20 bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link
              href="/"
              className="block text-sm font-medium text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-primary">Reizen</div>
              {tripTypes.map((type) => (
                <Link
                  key={type.id}
                  href={`/reizen/${type.id}`}
                  className="block pl-4 text-sm text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {type.name}
                </Link>
              ))}
            </div>
            <Link
              href="/over-ons"
              className="block text-sm font-medium text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Over Ons
            </Link>
            <Link
              href="/contact"
              className="block text-sm font-medium text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="w-full">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Reis Aanvragen
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

