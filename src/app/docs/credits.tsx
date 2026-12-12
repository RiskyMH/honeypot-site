import DocsLayout from '@/components/docs/layout'
import { createFileRoute } from '@tanstack/react-router'
import {
  DocsChecklist,
  DocsChecklistItem,
  DocsInlineCode,
  DocsLink,
  DocsP,
  DocsSection,
  DocsSubheading,
  DocsTitle,
} from '@/components/docs/markdown'
import { buildHead } from '@/lib/utils'
import { APP_URL, GITHUB_REPO_URL, OWNER_URL } from '@/lib/constants'

const title = 'Credits - Honeypot'
const description = 'Acknowledgements for the open-source software and artwork used by Honeypot, an open-source Discord anti-spam bot.'
const url = `${APP_URL}/docs/credits`

export const Route = createFileRoute('/docs/credits')({
  component: RouteComponent,
  head: () => buildHead({ title, description, url }),
})

function RouteComponent() {
  return <DocsLayout>
    <DocsTitle title="Credits" description="Open-source software and artwork used by Honeypot." />

    <DocsP>
      Honeypot is built on the work of several open-source projects, as well as the Discord API
      and third-party artwork. This page credits the main stack and briefly explains how it is
      used. It is not an exhaustive list of every package in{' '}
      <DocsLink href="https://github.com/RiskyMH/honeypot/blob/main/bun.lock">
        <DocsInlineCode>bun.lock</DocsInlineCode>
      </DocsLink>{' '}
      or{' '}
      <DocsLink href="https://github.com/RiskyMH/discord-proxy/blob/main/Cargo.lock">
        <DocsInlineCode>Cargo.lock</DocsInlineCode>
      </DocsLink>.
    </DocsP>
    <DocsP>
      The bot&apos;s own source code is on{' '}
      <DocsLink href={GITHUB_REPO_URL}>GitHub</DocsLink>.
    </DocsP>
    <br />

    <DocsSection title="Discord">
      <DocsP>
        <DocsLink href="https://discord.com/">Discord</DocsLink> is the platform Honeypot
        integrates with. The bot uses Discord&apos;s REST API and Gateway, with connections
        handled directly in self-hosted deployments and through a local proxy in the hosted
        deployment. See the{' '}
        <DocsLink href="https://docs.discord.com/developers/intro">
          Discord developer documentation
        </DocsLink>.
      </DocsP>

      <DocsSubheading title="Discord libraries" />
      <DocsP>
        Honeypot uses these lower-level packages from the{' '}
        <DocsLink href="https://discord.js.org">
          discord.js project
        </DocsLink>
        :
      </DocsP>
      <DocsChecklist>
        <DocsChecklistItem>
          <DocsLink href="https://github.com/discordjs/discord.js/tree/main/packages/core">
            <DocsInlineCode>@discordjs/core</DocsInlineCode>
          </DocsLink>{' '}
          (Apache-2.0) - Typed REST and Gateway client layer.
        </DocsChecklistItem>
        <DocsChecklistItem>
          <DocsLink href="https://github.com/discordjs/discord-api-types">
            <DocsInlineCode>discord-api-types</DocsInlineCode>
          </DocsLink>{' '}
          (MIT) - TypeScript definitions for Discord API routes, events, and permissions.
        </DocsChecklistItem>
      </DocsChecklist>
      <DocsP>Self-hosted deployments additionally use:</DocsP>
      <DocsChecklist>
        <DocsChecklistItem>
          <DocsLink href="https://github.com/discordjs/discord.js/tree/main/packages/rest">
            <DocsInlineCode>@discordjs/rest</DocsInlineCode>
          </DocsLink>{' '}
          (Apache-2.0) - REST requests and rate-limit handling.
        </DocsChecklistItem>
        <DocsChecklistItem>
          <DocsLink href="https://github.com/discordjs/discord.js/tree/main/packages/ws">
            <DocsInlineCode>@discordjs/ws</DocsInlineCode>
          </DocsLink>{' '}
          (Apache-2.0) - Gateway WebSocket connections.
        </DocsChecklistItem>
      </DocsChecklist>

      <DocsSubheading title="Gateway and rate-limit proxy" />
      <DocsP>
        The hosted deployment routes Discord traffic through{' '}
        <DocsLink href="https://github.com/RiskyMH/discord-proxy">discord-proxy</DocsLink>,
        a Rust proxy maintained alongside Honeypot and licensed under MIT. It uses these
        packages from <DocsLink href="https://twilight.rs/">Twilight</DocsLink>:
      </DocsP>
      <DocsChecklist>
        <DocsChecklistItem>
          <DocsLink href="https://github.com/twilight-rs/twilight/tree/main/twilight-gateway">
            <DocsInlineCode>twilight-gateway</DocsInlineCode>
          </DocsLink>{' '}
          (ISC) - Gateway connections and sharding.
        </DocsChecklistItem>
        <DocsChecklistItem>
          <DocsLink href="https://github.com/twilight-rs/twilight/tree/main/twilight-http-ratelimiting">
            <DocsInlineCode>twilight-http-ratelimiting</DocsInlineCode>
          </DocsLink>{' '}
          (ISC) - REST rate limiting.
        </DocsChecklistItem>
      </DocsChecklist>
    </DocsSection>

    <DocsSection title="Runtime">
      <DocsP>
        Honeypot is written in{' '}
        <DocsLink href="https://www.typescriptlang.org">TypeScript</DocsLink> (Apache-2.0)
        and runs on <DocsLink href="https://bun.com">Bun</DocsLink> (MIT), which is also used
        for package installation and builds. Rather than adding separate dependencies, the bot
        deliberately uses Bun-native APIs where they exist.
      </DocsP>
      <DocsP>
        The hosted bot is packaged and run with{' '}
        <DocsLink href="https://www.docker.com">Docker</DocsLink> (Apache-2.0).
      </DocsP>
    </DocsSection>

    <DocsSection title="Data">
      <DocsSubheading title="SQLite" />
      <DocsP>
        The primary persistent database is a local{' '}
        <DocsLink href="https://sqlite.org">SQLite</DocsLink> database, accessed through
        Bun&apos;s SQL API. SQLite is dedicated to the public domain (
        <DocsLink href="https://sqlite.org/copyright.html">copyright terms</DocsLink>).
      </DocsP>

      <DocsSubheading title="Redis" />
      <DocsP>
        <DocsLink href="https://redis.io">Redis</DocsLink> (see{' '}
        <DocsLink href="https://redis.io/legal/licenses/">license information</DocsLink>) is
        used mainly to keep shared state fresh across processes: caching and lightweight
        pub/sub.
      </DocsP>
    </DocsSection>

    <DocsSection title="Artwork">
      <DocsP>
        The "honey pot" emoji used throughout Honeypot comes from{" "}
        <DocsLink href="https://github.com/microsoft/fluentui-emoji">
          Microsoft Fluent Emoji
        </DocsLink>
        , © Microsoft Corporation, licensed under MIT.
      </DocsP>
    </DocsSection>

    <DocsSection title="Idea">
      <DocsP>
        Thanks to <DocsLink href="https://github.com/rafaelalmeidatk">Rafael Almeida</DocsLink>{' '}
        for the inspiration behind Honeypot. His implementation in the{' '}
        <DocsLink href="https://discord.gg/nextjs">Next.js Discord</DocsLink> server's
        custom bot (added in{' '}
        <DocsLink href="https://github.com/rafaelalmeidatk/nextjs-discord-bot-1/commit/a4dfad31c275dca36331be979ba88e1993e6bf7e">
          this commit
        </DocsLink>
         ), inspired me to build Honeypot.
      </DocsP>
    </DocsSection>

    <DocsSection title="Sponsors">
      <DocsP>
        Honeypot is developed and maintained by{' '}
        <DocsLink href={OWNER_URL}>RiskyMH</DocsLink>. The project&apos;s sponsors are
        listed on{' '}
        <DocsLink href="https://github.com/sponsors/RiskyMH">GitHub Sponsors</DocsLink> -
        thank you to everyone supporting ongoing development.
      </DocsP>
    </DocsSection>

    <DocsSection title="Project license">
      <DocsP>
        Honeypot&apos;s source code is licensed under AGPL-3.0. Third-party software and
        artwork remain under their respective licenses. See the{' '}
        <DocsLink href={GITHUB_REPO_URL}>GitHub repository</DocsLink>.
      </DocsP>
    </DocsSection>
  </DocsLayout>
}
