import { Link, useMatchRoute } from '@tanstack/react-router'
import { Button } from "@/components/ui/button";
import { DiscordIcon } from "@/components/icons";
import { HeartButton } from "@/components/heart-button";
import { DISCORD_BOT_CLIENT_ID, DISCORD_BOT_INVITE_URL, DISCORD_SERVER_URL, DISCORD_INVITE_URL_, GITHUB_REPO_URL, OWNER_URL, BOT_LISTING_LINKS } from "@/lib/constants";

const resourceLinks = [
  { label: "Invite Bot", href: DISCORD_BOT_INVITE_URL },
  { label: "Documentation", href: "/docs" },
  { label: "Support Server", href: DISCORD_SERVER_URL },
  { label: "GitHub", href: GITHUB_REPO_URL },
  { label: "Blog", href: "/blog" },
];

const legalLinks = [
  { label: "Terms of Service", href: "/docs/legal/terms" },
  { label: "Privacy Policy", href: "/docs/legal/privacy" },
  { label: "Credits", href: "/docs/credits" },
];

const otherLinks = BOT_LISTING_LINKS;

export function Footer() {
  const matchRoute = useMatchRoute()
  const isRecoveryGuide = matchRoute({ to: '/blog/discord-account-hacked-recovery' })

  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4 10xl:grid-cols-5">
          {/* Brand */}
          <div className="md:col-span-1 col-span-2">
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
            <p className="mt-3 text-xs text-muted-foreground">
              {"The bot that shouldn't need to exist."}
            </p>
            <p className="mt-4 flex items-center gap-1 text-sm text-foreground/75">
              Made with <HeartButton /> by{" "}
              <a
                href={OWNER_URL}
                className="hover:underline font-bold"
                target="_blank"
              >
                RiskyMH
              </a>
            </p>
            <p className='sr-only'>Official Instance Id: <code>{DISCORD_BOT_CLIENT_ID}</code></p>
          </div>

          {/* Resources */}
          <nav aria-labelledby="footer-resources">
            <h2 id="footer-resources" className="mb-4 text-sm font-semibold text-foreground">
              Resources
            </h2>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-labelledby="footer-legal">
            <h2 id="footer-legal" className="mb-4 text-sm font-semibold text-foreground">
              Legal
            </h2>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* other links to include, but not displayed */}
          <nav aria-labelledby="footer-find-us" className="max-10xl:hidden">
            <h2 id="footer-find-us" className="mb-4 text-sm font-semibold text-foreground">
              Find Us On
            </h2>
            <ul className="space-y-2">
              {otherLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Stay Updated */}
          <div className="col-span-2 sm:col-span-1">
            {isRecoveryGuide ? (
              <>
                <h2 className="mb-4 text-sm font-semibold text-foreground">
                  We can&apos;t unban you
                </h2>
                <p className="mb-4 text-sm text-muted-foreground">
                  Honeypot bans come from the server you posted in. <strong className="font-semibold">Contact that server&apos;s moderators</strong>, not our support server.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="border-border bg-card text-foreground hover:bg-surface-hover hover:text-foreground"
                >
                  <Link to="/docs/faq" hash="can-you-unban-me">
                    Read the FAQ
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <h2 className="mb-4 text-sm font-semibold text-foreground">
                  Stay Updated
                </h2>
                <p className="mb-4 text-sm text-muted-foreground">
                  Join our support server for updates, announcements, and help<span className="sr-only"> with the Honeypot Bot for Discord</span>.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="border-border bg-card text-foreground hover:bg-surface-hover hover:text-foreground"
                >
                  <a
                    href={DISCORD_INVITE_URL_}
                    target="_blank"
                  >
                    <DiscordIcon className="mr-2 size-4" />
                    Join Discord
                  </a>
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} RiskyMH. Open Sourced under AGPL-3.0.
          </p>
        </div>
      </div>
    </footer>
  );
}

