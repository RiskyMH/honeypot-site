"use client";

import { Link } from '@tanstack/react-router'
import { DiscordIcon } from "@/components/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DISCORD_APP_DIRECTORY_URL, DISCORD_BOT_INVITE_URL } from "@/lib/constants";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it Works" },
  { href: "/#stats", label: "Stats" },
  { href: "/#faq", label: "FAQ" },
  { href: "/docs", label: "Docs" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:outline-2 focus:outline-ring"
      >
        Skip to content
      </a>
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/honeypot.svg"
            alt="Honeypot Logo"
            width={32}
            height={32}
            className="rounded"
          />
          <span className="text-lg font-semibold text-foreground">
            Honeypot
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hidden border-border bg-secondary text-foreground hover:bg-surface-hover sm:flex hover:text-foreground"
          >
            <a
              href={DISCORD_APP_DIRECTORY_URL}
              target="_blank"
            >
              <DiscordIcon className="mr-2 size-4" />
              View on Discord
            </a>
          </Button>
          <Button
            size="sm"
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
          >
            <a
              href={DISCORD_BOT_INVITE_URL}
              target="_blank"
            >
              Invite <span className="sr-only">Honeypot</span> Bot
            </a>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Menu"
                className="border-border bg-secondary hover:bg-surface-hover lg:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 p-1 lg:hidden">
              {navLinks.map((link) => (
                <DropdownMenuItem key={link.href} asChild className="cursor-pointer">
                  <Link to={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

