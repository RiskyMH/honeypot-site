"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check } from "lucide-react";
import { DiscordIcon } from "@/components/icons";

export const faqs = [
  {
    question: "Is Honeypot free to use?",
    answer:
      "Yes! Honeypot is completely free to use. There are no premium tiers or hidden costs. All features are available to everyone.",
  },
  {
    question: "Will it ban legitimate users?",
    answer:
      "No. Honeypot only takes action on users who post in the dedicated honeypot channel. Legitimate users who follow server rules shouldn't be affected.\n\nWhen it does take action, the user gets a DM by default explaining what happened. You can include an invite link in that DM so they can find their way back and learn how to recover their account.",
  },
  {
    question: "Can I customize the action (ban or kick)?",
    answer:
      "Yes! You can configure whether Honeypot bans or kicks users using the /honeypot command. The default is a softban (ban and immediate unban) which removes the user and their recent messages.",
  },
  {
    question: "Where are actions logged?",
    answer:
      "Actions are logged to an admin channel of your choice. You can configure this with the /honeypot command when setting up the bot.",
  },
  {
    question: "Does it work in all servers?",
    answer:
      "Yes, Honeypot works in any Discord server. Just make sure the bot has the necessary permissions (Ban Members, Manage Channels, etc.) and that its role is positioned correctly in the role hierarchy.",
  },

];

const benefits = [
  "No manual setup",
  "Low resource usage",
  "Privacy focused",
  "Actively maintained",
];

export function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          FAQ
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          {/* FAQ Accordion */}
          <div className="col-span-2">
            <Accordion multiple={false} keepMounted className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-border"
                >
                  <AccordionTrigger className="text-left text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground whitespace-pre-wrap">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Built for Discord Communities card */}
          <div className="flex items-start justify-center lg:justify-start max-lg:hidden">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 overflow-hidden">
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                Built for Discord Communities
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Lightweight, reliable, and always watching the bait.
              </p>
              <div className="flex">
                <ul className="space-y-2">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 text-green-600 dark:text-green-400" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end ms-auto mt-auto -mb-8 -me-10">
                  {/* <Image
                  src="/honeypot.svg"
                  alt="Honeypot"
                  width={80}
                  height={80}
                  className="opacity-60"
                /> */}
                  <DiscordIcon className="size-30 text-muted-foreground opacity-40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

