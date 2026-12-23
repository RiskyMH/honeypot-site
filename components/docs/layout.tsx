"use client"

import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  Search,
  Home,
  Rocket,
  Settings,
  Zap,
  Server,
  Command,
  Scale,
  FileCheck,
  Heart,
  ExternalLink,
  InfoIcon,
  Menu,
  X,
  Lightbulb,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DiscordIcon } from "@/components/icons"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { useEffect, useState } from "react"
import { DISCORD_INVITE_URL_, DISCORD_APP_DIRECTORY_URL, DISCORD_BOT_INVITE_URL, GITHUB_REPO_URL } from "@/lib/constants"

const sidebarNav = [
  {
    title: null,
    items: [{ name: "Overview", icon: Home, href: "/docs", active: true }],
  },
  {
    title: "Getting started",
    items: [
      { name: "Setup Guide", icon: Rocket, href: "/docs/setup-guide" },/*
      Subheadings in setup
        - Inviting the Bot
        - Setting Permissions
        - Honeypot Channel Creation (ie a channel will be created with the message)
        - Configuration Options (basic) - look at /docs/configuration for more details

      */
      { name: "How It Works", icon: Zap, href: "/docs/how-it-works" }, /*
      Subheadings in how it works
        - Whats the logic behind it?
      */
      { name: "Configuration", icon: Settings, href: "/docs/configuration" }, /*
      Subheadings in configuration
        - /honeypot modal
           - Honeypot Channel
           - Log Channel
           - Action (kick/ban/disabled)
           - options & experimental features (eg no-warning-msg, no-dm, reinvite, timeout-first, forward-message, channel-warmer, random-channel-name, etc)
        - /honeypot-messages modal 
          (the custom messages you can set for the bot to use)
           - Honeypot Warning 
           - DM Message
           - Log Message

      */
    ],
  },
  {
    title: "Reference",
    items: [
      { name: "Commands", icon: Command, href: "/docs/commands" },
      { name: "Self-hosting", icon: Server, href: "/docs/self-hosting" },
      { name: "Recommendations", icon: InfoIcon, href: "/docs/tips" },
      { name: "FAQ", icon: Lightbulb, href: "/docs/faq" },
    ],
  },
  {
    title: "Legal",
    items: [
      { name: "Privacy Policy", icon: Scale, href: "/docs/legal/privacy" },
      { name: "Terms of Service", icon: FileCheck, href: "/docs/legal/terms" },
      { name: "Credits", icon: Heart, href: "/docs/credits" },
    ],
  },
]





export default function DocsLayout({ children }: { children: React.ReactNode }) {

  const matchRoute = useMatchRoute()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [drawerClosing, setDrawerClosing] = useState(false)

  const closeDrawer = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMobileOpen(false)
      return
    }
    setDrawerClosing(true)
    window.setTimeout(() => {
      setMobileOpen(false)
      setDrawerClosing(false)
    }, 200)
  }

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileOpen])

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:outline-2 focus:outline-ring"
      >
        Skip to content
      </a>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6 container-bigger mx-auto ">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-surface-hover lg:hidden"
            aria-label="Open docs navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/honeypot.svg"
              alt="Honeypot"
              width={32}
              height={32}
              className="rounded"
            />
            <span className="text-lg font-semibold text-foreground">Honeypot</span>
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground max-lg:hidden flex items-center"
            >
              GitHub
              <ExternalLink className="ml-1 h-4 w-4" />
            </a>
            <a
              href={DISCORD_APP_DIRECTORY_URL}
              target="_blank"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground max-lg:hidden flex items-center"
            >
              View on Discord
              <ExternalLink className="ml-1 h-4 w-4" />
            </a>
            <Button
              size="sm"
              asChild
            >
              <a
                href={DISCORD_BOT_INVITE_URL}
                target="_blank"
              >
                Invite <span className="max-sm:sr-only">Bot</span>
                <ExternalLink className="ml-1 h-3 w-3 " />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex w-screen container-bigger mx-auto">
        {/* Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-4rem)] flex flex-col w-64 shrink-0 overflow-y-auto border-r border-border bg-background p-4 max-lg:hidden">
          {/* Search */}
          <HoverCard>
            <HoverCardTrigger asChild>
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search docs..."
                  className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/40"
                />
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 text-xs text-muted-foreground">
                  ⌘K
                </kbd>
              </div>
            </HoverCardTrigger>
            <HoverCardContent>
              {/* show a todo message */}
              {/* <div className="max-w-xs rounded-lg border border-border bg-card p-4"> */}
              <p className="text-sm text-muted-foreground">Search functionality coming soon!</p>
              {/* </div> */}
            </HoverCardContent>
          </HoverCard>

          {/* Navigation */}
          <nav aria-label="Documentation" className="space-y-6">
            {sidebarNav.map((section, idx) => (
              <div key={idx}>
                {section.title && (
                  <p className="mb-2 px-3 text-sm font-semibold text-foreground/70">
                    {section.title}
                  </p>
                )}
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${matchRoute({ to: item.href })
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                          }`}
                      // onClick={(e) => {
                      //   if (item.expandable) {
                      //     e.preventDefault()
                      //     toggleExpand(item.name)
                      //   }
                      // }}
                      >
                        <span className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          {item.name}
                        </span>
                        {/* {item.expandable &&
                          (expandedItems.includes(item.name) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          ))} */}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Need Help Card */}
          <div className="mt-auto"></div>
          <div className="mt-8 rounded-xl border border-border bg-card p-4">
            <div className="mb-3 flex justify-center">
              <div className="rounded-xl bg-primary/15 p-3">
                <img
                  src="/honeypot.svg"
                  alt="Honeypot"
                  width={40}
                  height={40}
                />
              </div>
            </div>
            <p className="mb-1 text-center text-sm font-medium text-foreground">
              Need help?
            </p>
            <p className="mb-4 text-center text-xs text-muted-foreground">
              Join our support server
              <br />
              on Discord.
            </p>
              <Button className="w-full rounded-lg bg-[#5865F2] text-white hover:bg-[#4752C4]" asChild>
              <a href={DISCORD_INVITE_URL_} target="_blank">
                <DiscordIcon className="mr-2 h-4 w-4" />
                Join Discord
              </a>
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main id="main-content" className="flex-1 px-4 py-4 sm:px-12 sm:py-8 overflow-clip">
          <div className="mx-auto max-w-4xl min-w-0">
            {children}
            <footer className="border-t border-border pt-8">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                <div className="max-sm:col-span-2">
                  <div className="mb-4 flex items-center gap-2">
                    <img
                      src="/honeypot.svg"
                      alt="Honeypot"
                      width={24}
                      height={24}
                    />
                    <span className="font-semibold text-foreground">Honeypot</span>
                  </div>
                  <p className="mb-2 text-xs text-muted-foreground">
                    {"The bot that shouldn't need to exist."}
                  </p>
                </div>
                <nav aria-labelledby="docs-footer-resources">
                  <h2 id="docs-footer-resources" className="mb-3 text-sm font-semibold text-foreground">
                    Resources
                  </h2>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <a href={DISCORD_APP_DIRECTORY_URL} target="_blank" className="hover:text-foreground">
                        Discord App
                      </a>
                    </li>
                    <li>
                      <a href={GITHUB_REPO_URL} target="_blank" className="hover:text-foreground">
                        GitHub
                      </a>
                    </li>
                    <li>
                      <a href={DISCORD_BOT_INVITE_URL} target="_blank" className="hover:text-foreground">
                        Invite Bot
                      </a>
                    </li>
                    <li>
                      <a href={DISCORD_INVITE_URL_} target="_blank" className="hover:text-foreground">
                        Support Server
                      </a>
                    </li>
                  </ul>
                </nav>
                <nav aria-labelledby="docs-footer-documentation">
                  <h2 id="docs-footer-documentation" className="mb-3 text-sm font-semibold text-foreground">
                    Documentation
                  </h2>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <Link to="/docs" className="hover:text-foreground">
                        Overview
                      </Link>
                    </li>
                    <li>
                      <Link to="/docs/setup-guide" className="hover:text-foreground">
                        Setup Guide
                      </Link>
                    </li>
                    <li>
                      <Link to="/docs/commands" className="hover:text-foreground">
                        Commands
                      </Link>
                    </li>
                    <li>
                      <Link to="/docs/self-hosting" className="hover:text-foreground">
                        Self-Hosting
                      </Link>
                    </li>
                  </ul>
                </nav>
                <nav aria-labelledby="docs-footer-legal">
                  <h2 id="docs-footer-legal" className="mb-3 text-sm font-semibold text-foreground">Legal</h2>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <Link to="/docs/legal/privacy" className="hover:text-foreground">
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link to="/docs/legal/terms" className="hover:text-foreground">
                        Terms of Service
                      </Link>
                    </li>
                    <li>
                      <Link to="/docs/credits" className="hover:text-foreground">
                        Credits
                      </Link>
                    </li>
                  </ul>
                </nav>
                <div className="max-sm:hidden text-right text-xs text-muted-foreground">
                  <p>&copy; {new Date().getFullYear()} RiskyMH.</p>
                  <p>Open Sourced under AGPL-3.0.</p>
                </div>
                <div className="sm:hidden col-span-2 block text-xs text-muted-foreground">
                  <p>&copy; {new Date().getFullYear()} RiskyMH. Open Sourced under AGPL-3.0.</p>
                </div>
              </div>
            </footer>
          </div>
        </main>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            onClick={closeDrawer}
            className={`drawer-backdrop absolute inset-0 bg-black/60 ${drawerClosing ? "closing" : ""}`}
            aria-label="Close docs navigation"
          />
          <aside className={`drawer-panel absolute left-0 top-0 h-full w-72 bg-background border-r border-border p-4 overflow-y-auto shadow-2xl shadow-black/20 ${drawerClosing ? "closing" : ""}`}>
            <div className="flex items-center justify-between mb-4">
              <Link to="/" className="flex items-center gap-2">
                <img
                  src="/honeypot.svg"
                  alt="Honeypot"
                  width={32}
                  height={32}
                  className="rounded"
                />
                <span className="text-lg font-semibold text-foreground">Honeypot Docs</span>
              </Link>
              <button
                type="button"
                onClick={closeDrawer}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-surface-hover"
                aria-label="Close docs navigation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav aria-label="Documentation" className="space-y-6">
              {sidebarNav.map((section, idx) => (
                <div key={idx}>
                  {section.title && (
                    <p className="mb-2 px-3 text-sm font-semibold text-foreground/70">
                      {section.title}
                    </p>
                  )}
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          onClick={closeDrawer}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${matchRoute({ to: item.href })
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                            }`}
                        >
                          <span className="flex items-center gap-3">
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
            <div className="mt-8 rounded-xl border border-border bg-card p-4">
              <div className="mb-3 flex justify-center">
                <div className="rounded-xl bg-primary/15 p-3">
                  <img
                    src="/honeypot.svg"
                    alt="Honeypot"
                    width={40}
                    height={40}
                  />
                </div>
              </div>
              <p className="mb-1 text-center text-sm font-medium text-foreground">
                Need help?
              </p>
              <p className="mb-4 text-center text-xs text-muted-foreground">
                Join our support server
                <br />
                on Discord.
              </p>
            <Button className="w-full rounded-lg bg-[#5865F2] text-white hover:bg-[#4752C4]" asChild>
                <a href={DISCORD_INVITE_URL_} target="_blank">
                  <DiscordIcon className="mr-2 h-4 w-4" />
                  Join Discord
                </a>
              </Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
