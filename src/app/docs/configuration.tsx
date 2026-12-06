import DocsLayout from '@/components/docs/layout'
import { createFileRoute } from '@tanstack/react-router'
import {
  DocsBadge,
  DocsCallout,
  DocsCodeBlock,
  DocsInlineCode,
  DocsKeyValue,
  DocsLearnMore,
  DocsLink,
  DocsP,
  DocsSection,
  DocsSubheading,
  DocsTable,
  DocsTitle,
} from '@/components/docs/markdown'
import { buildHead } from '@/lib/utils'
import { GITHUB_REPO_URL, APP_URL } from '@/lib/constants'

const title = 'Configuration - Honeypot'
const description = 'Low-level controls for channels, actions, options, experiments, and messages in the Honeypot Discord bot.'
const url = `${APP_URL}/docs/configuration`

export const Route = createFileRoute('/docs/configuration')({
  component: RouteComponent,
  head: () => buildHead({ title, description, url }),
})

function RouteComponent() {
  return <DocsLayout>
    <DocsTitle title="Configuration" description="Low-level controls for channels, actions, options, experiments, and messages." />

    <DocsSection title="/honeypot modal">
      <DocsP>Use <DocsInlineCode>/honeypot</DocsInlineCode> to configure core behavior. These values are stored per-server.</DocsP>

      <DocsSubheading title="Core fields" />
      <DocsKeyValue
        label="Honeypot Channel"
        value={<>Any message sent here triggers the action.</>}
        hint={<>Required. This should be a dedicated trap channel.</>}
      />
      <DocsKeyValue
        label="Log Channel"
        value={<>Where moderation events are logged.</>}
        hint={<>Optional but recommended.</>}
      />
      <DocsKeyValue
        label="Action"
        value={<>Choose <DocsInlineCode>softban</DocsInlineCode>, <DocsInlineCode>ban</DocsInlineCode>, or <DocsInlineCode>disabled</DocsInlineCode>.</>}
        hint={<>Softban is default. It bans then unbans to remove recent messages.</>}
      />
      <DocsKeyValue
        label="Options"
        value={<>General options to enhance member experience.</>}
        hint={<>See Options table below.</>}
      />
      <DocsKeyValue
        label="Experiments"
        value={<>Optional switches for extra behavior at catching & preventing spam better.</>}
        hint={<>See Experiments table below.</>}
      />

      <DocsSubheading title="Options" />
      <DocsP>General options to enhance member experience. All are recommended to be enabled.</DocsP>
      <DocsTable
        headers={['Option', 'What it does', 'Notes']}
        rows={[
          [<>Forward Message</>, 'Send the incriminating message to the log channel.', 'Helps you review what messages were sent.'],
          [<>Reinvite</>, 'Include an invite link in the DM so users can rejoin.', <>Helpful to legitimate members. Requires <DocsInlineCode>DM Member</DocsInlineCode> to be enabled.</>],
          [<>Timeout Too</>, 'Timeout users (for 1hr) to limit their activity on rejoin.', 'This timeout should still apply when they rejoin.'],
          [<>☑️ Warning Message</>, 'Send a warning message in the #honeypot channel.', 'Default enabled. Uncheck to remove the warning post from the honeypot channel.'],
          [<>☑️ DM Member</>, 'Send a DM to the user that they triggered the honeypot.', 'Default enabled. Uncheck if you prefer silence.'],
        ]}
      />
      <DocsP><strong>Legend:</strong> ☑️ default enabled</DocsP>
      <DocsCallout tone="warn" title="Permissions">
        Some options require additional permissions - the bot will let you know if anything is missing.
      </DocsCallout>

      <DocsSubheading title="Experiments" />
      <DocsP>Optional switches for extra behavior at catching & preventing spam better. Most can be enabled together.</DocsP>
      <DocsTable
        headers={['Experiment', 'What it does', 'Notes']}
        rows={[
          [<>💡 Only More Recent Delete</>, 'Only delete last 15min of messages (instead of 1hr).', 'Should be less jarring to message history.'],
          [<>Channel Warmer</>, 'Posts a daily message to keep the honeypot active.', 'Helps the channel look “alive”.'],
          [<>Random Channel Name</>, <>Renames the honeypot channel daily. <DocsLink href={`${GITHUB_REPO_URL}/blob/main/src/utils/random-channel-names.yaml`}>See the name list</DocsLink>.</>, 'Avoid predictable names.'],
          [<>Random Channel Name (Chaos)</>, 'Renames with random characters daily.', 'Best against blacklist bots.'],
          [<>💡 Many Honeypots</>, 'Allows selection of multiple honeypot channels.', 'Requires modal submit and re-open to add them.'],
          [<>⚙️ Recreate Channel</>, 'Remake the honeypot channel (every day).', 'Channel gets replaced to have a new ID - messages are not preserved.'],
          [<>⚙️ Ensure Message Deletion</>, 'Search & delete leftover messages from moderated users 2 min after moderation.', <>May fix issues when the Discord ban <DocsLink href="https://github.com/discord/discord-api-docs/issues/8360">doesn't fully clean up messages</DocsLink>.</>],
        ]}
      />
      <DocsP><strong>Legend:</strong> 💡 recommended features · ⚙️ advanced, only use if you're seeing issues (may need 1+ bans to see)</DocsP>
      <DocsCallout tone="warn" title="Permissions">
        Some experiments require additional permissions - the bot will let you know if anything is missing.
      </DocsCallout>
    </DocsSection>

    <DocsSection title="/honeypot-messages modal">
      <DocsP>Customize what the bot says. Leave a field empty to reset to default.</DocsP>
      <DocsSubheading title="Fields" />
      <DocsTable
        headers={['Message', 'Purpose', 'Limit']}
        rows={[
          ['Honeypot Warning', 'Pinned warning shown in the honeypot channel.', '25-1500 chars'],
          ['DM Message', 'Message sent to the user after they trigger.', '25-1000 chars'],
          ['Log Message', 'Message posted to your log channel.', '25-500 chars'],
        ]}
      />
      <DocsCallout tone="note" title="Image support">
        Honeypot Warning & DM Messages can include images. Place each image URL on its own line at the end of the message (max 4).
      </DocsCallout>

      <DocsSubheading title="Message variables" />
      <DocsP>Use template variables to insert live values in messages.</DocsP>
      <DocsTable
        headers={['Variable', 'Used in', 'Replaced with']}
        rows={[
          [<DocsInlineCode>{'{{action:text}}'}</DocsInlineCode>, 'Warning, DM, Log', 'Text for the chosen action (ban / softban / disabled).'],
          [<DocsInlineCode>{'{{server:name}}'}</DocsInlineCode>, 'DM', 'The server name.'],
          [<DocsInlineCode>{'{{server:name:linked}}'}</DocsInlineCode>, 'DM', 'Server name linked to its Discord discovery page (if applicable).'],
          [<DocsInlineCode>{'{{server:public-link}}'}</DocsInlineCode>, 'DM', 'Link to the server\'s public discovery page (if applicable).'],
          [<DocsInlineCode>{'{{honeypot:channel:link}}'}</DocsInlineCode>, 'DM', 'Link to the honeypot channel message.'],
          [<DocsInlineCode>{'{{reinvite:link}}'}</DocsInlineCode>, 'DM', 'Invite link to rejoin the server (requires Reinvite option).'],
          [<DocsInlineCode>{'{{user:mention}}'}</DocsInlineCode>, 'DM, Log', 'Mentions the user.'],
          [<DocsInlineCode>{'{{user:id}}'}</DocsInlineCode>, 'Log', 'Raw user ID.'],
          [<DocsInlineCode>{'{{user:name}}'}</DocsInlineCode>, 'Log', 'User\'s username.'],
          [<DocsInlineCode>{'{{user:global-name}}'}</DocsInlineCode>, 'Log', 'User\'s global display name.'],
          [<DocsInlineCode>{'{{user:created}}'}</DocsInlineCode>, 'Log', 'User\'s account creation date (date mention).'],
          [<DocsInlineCode>{'{{member:nickname}}'}</DocsInlineCode>, 'Log', 'User\'s server nickname.'],
          [<DocsInlineCode>{'{{member:joined}}'}</DocsInlineCode>, 'Log', 'User\'s server join date (date mention).'],
          [<DocsInlineCode>{'{{member:roles}}'}</DocsInlineCode>, 'Log', 'User\'s server roles (comma seperated mentions).'],
          [<DocsInlineCode>{'{{honeypot:channel:mention}}'}</DocsInlineCode>, 'Log', 'Mentions the honeypot channel.'],
          [<DocsInlineCode>{'{{honeypot:moderation-count}}'}</DocsInlineCode>, 'Log', 'Total moderation count for this honeypot channel.'],
        ]}
      />
      <DocsCallout tone="note" title="Log message requirement">
        Your log message must include <DocsInlineCode>{'{{user:mention}}'}</DocsInlineCode> or <DocsInlineCode>{'{{user:id}}'}</DocsInlineCode>.
      </DocsCallout>

      <DocsSubheading title="Defaults (examples)" />
      <DocsP>These are the default templates used if you do not customize messages.</DocsP>
      <DocsCodeBlock
        language="Warning Message"
        code={`## DO NOT SEND MESSAGES IN THIS CHANNEL\n\nThis channel is used to catch spam bots. Any messages sent here will result in **{{action:text}}**.`}
      />
      <DocsCodeBlock
        language="DM Message"
        code={`## Honeypot Triggered\n\nHey {{user:mention}}, you have been **{{action:text}}** from **{{server:name}}** for sending a message in the [honeypot]({{honeypot:channel:link}}) channel.\n\nThis may have happened if someone gained access to your account through malware, stolen sessions or leaked passwords. \nPlease [recover your account](https://honeypot.riskymh.dev/blog/discord-account-hacked-recovery), scan your device and reinstall your OS if needed.`}
      />
      <DocsCodeBlock
        language="Log Message"
        code={`{{user:mention}} was {{action:text}} for triggering the honeypot in {{honeypot:channel:mention}}\n-# User ID: \`{{user:id}}\` • Created: {{user:created}} • Joined: {{member:joined}}`}
      />

    </DocsSection>

    <DocsSection title="Related">
      <DocsLearnMore href="/docs/how-it-works" text="about how the action flow works" />
    </DocsSection>
  </DocsLayout >
}
