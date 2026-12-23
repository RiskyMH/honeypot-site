import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";


function hashify(text: string) {
    return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function TitleHashLinkIcon({ hash }: { hash: string }) {
    return (
        <a
            href={`#${hash}`}
            aria-label="Permalink"
            data-pagefind-ignore
            data-nosnippet
            className="relative inline-block opacity-0 group-hover/title:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 ease-in-out text-primary hover:text-primary/85 ms-1 px-1 select-none font-normal //after:content-['#']"
        >
            <span aria-hidden="true">#</span>
        </a>
    )
}

export function DocsTitle({ title, description }: { title: string, description?: string }) {
    return (
        <div className="flex flex-col items-start">
            <h1 className="mb-2 font-heading text-4xl font-bold tracking-tight text-foreground scroll-mt-20">
                {title}
            </h1>
            {description && (
                <p className="mb-6 text-lg text-primary">
                    {description}
                </p>
            )}
        </div>
    )
}

export function DocsSection({ title, children, id }: { title: string, children: React.ReactNode, id?: string }) {
    const sectionId = id || hashify(title)
    return (
        <section className="mb-12" aria-labelledby={sectionId}>
            <h2 id={sectionId} className="mb-3 scroll-mt-20 text-2xl font-bold text-foreground group/title">
                {title}
                <TitleHashLinkIcon hash={sectionId} />
            </h2>
            {children}
        </section>
    )
}

export function DocsSubheading({ title, id }: { title: string, id?: string }) {
    return (
        <h3 className="mb-3 text-lg font-semibold text-foreground scroll-mt-20 group/title" id={id || hashify(title)}>
            {title}
            <TitleHashLinkIcon hash={id || hashify(title)} />
        </h3>
    )
}

export function DocsOl({ children }: { children: React.ReactNode }) {
    const items = (Array.isArray(children) ? children : [children]) as React.ReactNode[];
    const size = items.length.toString().length;
    return (
        <ol className="mb-6 space-y-3 text-muted-foreground">
            {items.map((child, index) => (
                <li key={index} className="flex gap-1">
                    <span className="font-semibold text-primary" style={{ width: `${size + 1}ch` }}>{index + 1}. </span>
                    <span>{child}</span>
                </li>
            ))}
        </ol>
    )
}

export function DocsP({ children }: { children: React.ReactNode }) {
    return (
        <p className="mb-4 leading-relaxed text-muted-foreground">
            {children}
        </p>
    )
}

export function DocsImg({ src, alt, height }: { src: string, alt: string, height?: number }) {
    return (
        <figure className="mb-6 flex w-full flex-col items-center gap-2">
            <img
                src={src}
                alt={alt}
                className="max-h-130 w-full max-w-3xl rounded-lg border border-border object-contain shadow-sm"
                loading="lazy"
                height={height}
                decoding="async"
            />
            <figcaption className="text-center text-sm text-muted-foreground">{alt}</figcaption>
        </figure>
    )
}
export function DocsImgPlaceholder({ alt }: { alt: string }) {
    return (
        <DocsImg src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='700' viewBox='0 0 1200 700'%3E%3Crect width='1200' height='700' fill='%23374151'/%3E%3C/svg%3E" alt={alt} />
    )
}

export function DocsLink({ href, children, icon, title }: { href: string, children: React.ReactNode, icon?: boolean, title?: string }) {
    const style = icon ? "inline-flex text-primary hover:text-primary/80" : "text-primary hover:underline";
    if (href.startsWith("https")) {
        return (
            <a href={href} className={style} target="_blank" title={title}>
                {children}
            </a>
        )
    }
    return (
        <Link to={href} className={style} title={title}>
            {children}
        </Link>
    )
}

export function DocsLearnMore({ href, text }: { href: string, text: string }) {
    return (
        <p className="text-sm text-muted-foreground">
            <Link
                to={href}
                className="text-primary hover:underline text-sm"
            >
                Learn more
            </Link>
            {" " + text}
            <ChevronRight className="ml-1 inline h-3 w-3 text-primary" />

        </p>
    )
}

export function DocsInlineCode({ children }: { children: React.ReactNode }) {
    return (
        <code className="rounded bg-surface-hover px-1.5 py-0.5 font-medium text-primary text-sm">
            {children}
        </code>
    )
}

type CalloutTone = "info" | "warn" | "success" | "note";

const calloutStyles: Record<CalloutTone, { border: string; bg: string; text: string; label: string }> = {
    info: {
        border: "border-blue-500/30",
        bg: "bg-blue-500/10",
        text: "text-blue-700 dark:text-blue-300",
        label: "Info",
    },
    warn: {
        border: "border-primary/30",
        bg: "bg-primary/10",
        text: "text-primary",
        label: "Warning",
    },
    success: {
        border: "border-emerald-500/30",
        bg: "bg-emerald-500/10",
        text: "text-emerald-700 dark:text-emerald-300",
        label: "Success",
    },
    note: {
        border: "border-border",
        bg: "bg-card",
        text: "text-muted-foreground",
        label: "Note",
    },
};

export function DocsCallout({ tone = "note", title, children }: { tone?: CalloutTone; title?: string; children: React.ReactNode }) {
    const styles = calloutStyles[tone];
    return (
        <div className={`mb-6 rounded-lg border ${styles.border} ${styles.bg} p-4`}>
            <p className={`mb-2 text-xs font-semibold uppercase tracking-wide ${styles.text}`}>
                {title || styles.label}
            </p>
            <div className="text-sm text-foreground/85 [&_p+_p]:mt-2">
                {children}
            </div>
        </div>
    );
}

export function DocsStepList({ children }: { children: React.ReactNode }) {
    return (
        <ol className="mb-6 list-none space-y-3 p-0">
            {children}
        </ol>
    );
}

export function DocsStep({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
    return (
        <li className="flex gap-4 rounded-lg border border-border bg-card p-4">
            <div aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary shrink-0">
                {step}
            </div>
            <div>
                <h3 className="mb-1 text-sm font-semibold text-foreground">{title}</h3>
                <div className="text-sm text-muted-foreground">
                    {children}
                </div>
            </div>
        </li>
    );
}

export function DocsTable({ headers, rows, mobileFullTable = false }: { headers: string[]; rows: Array<Array<React.ReactNode>>; mobileFullTable?: boolean }): React.ReactNode {
    return (
        <div className="mb-6">
            {/* Desktop: proper table */}
            <div className={(mobileFullTable ? "block" : "hidden sm:block") + " overflow-x-auto rounded-xl border border-border bg-card"}>
                <table className="w-full min-w-110">
                    <thead>
                        <tr className="border-b border-border bg-surface text-left text-xs uppercase tracking-wide text-foreground/70">
                            {headers.map((header) => (
                                <th key={header} scope="col" className="px-4 py-3 font-semibold">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, idx) => (
                            <tr key={idx} className={idx !== 0 ? "border-t border-border" : ""}>
                                {row.map((cell, cellIdx) => (
                                    <td key={cellIdx} className="px-4 py-3 text-sm text-muted-foreground">
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Mobile: stacked cards */}
            {!mobileFullTable ? (
                <div className="space-y-3 sm:hidden">
                    {rows.map((row, idx) => (
                        <div key={idx} className="rounded-xl border border-border bg-card p-4">
                            {headers.map((header, headIdx) => (
                                <div key={header} className={headIdx !== 0 ? "mt-3" : ""}>
                                    <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/70">{header}</span>
                                    <span className="block text-sm text-foreground mt-0.5">{row[headIdx]}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            ) : null}
        </div>
    );
}

export function DocsKeyValue({ label, value, hint }: { label: string; value: React.ReactNode; hint?: React.ReactNode }) {
    return (
        <div className="mb-4 rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <div className="mt-2 text-sm text-foreground">{value}</div>
            {hint && <div className="mt-2 text-xs text-muted-foreground">{hint}</div>}
        </div>
    );
}

export function DocsBadge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "amber" | "blue" }) {
    const toneClass = tone === "amber"
        ? "bg-primary/15 text-primary"
        : tone === "blue"
            ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
            : "bg-surface-hover text-foreground/85";
    return (
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${toneClass}`}>
            {children}
        </span>
    );
}

export function DocsCodeBlock({ code, language = "" }: { code: string; language?: string }) {
    return (
        <div className="mb-6 overflow-hidden rounded-lg border border-border code-dark">
            {language && (
                <div className="border-b border-border px-4 py-2 text-xs uppercase tracking-wide text-muted-foreground">
                    {language}
                </div>
            )}
            <pre className="overflow-x-auto px-4 py-3 text-sm text-foreground max-w-[90vw] sm:max-w-[90vw] lg:max-w-[70vw] xl:max-w-[80vw] 2xl:max-w-full">
                <code>{code}</code>
            </pre>
        </div>
    );
}

// export function DocsUl({ children }: { children: React.ReactNode }) {
//     return (
//         <ul className="mb-6 space-y-2">
//             {children}
//         </ul>
//     );
// }

// export function DocsLi({ children }: { children: React.ReactNode }) {
//     return (
//         <li className="flex items-start gap-2 text-muted-foreground">
//             <span className="mt-1.5 h-1 w-1.5 shrink-0 rounded-full bg-gray-500" />
//             <span>{children}</span>
//         </li>
//     );
// }

export const DocsUl = DocsChecklist;
export const DocsLi = DocsChecklistItem;

export function DocsChecklist({ children }: { children: React.ReactNode }) {
    return (
        <ul className="mb-6 space-y-2 text-muted-foreground">
            {children}
        </ul>
    );
}

export function DocsChecklistItem({ children }: { children: React.ReactNode }) {
    return (
        <li className="flex items-start gap-2">
            <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{children}</span>
        </li>
    );
}

export function DocsFaqList({ children }: { children: React.ReactNode }) {
    return (
        <div className="mb-6 grid gap-4 md:grid-cols-2">
            {children}
        </div>
    )
}

export function DocsFaqItem({ id, question, children }: { id?: string; question: string; children: React.ReactNode }) {
    return (
        <div id={id || hashify(question)} className="rounded-xl border border-border bg-card p-5 target:border-primary scroll-mt-20 group/title">
            <h3 className="mb-2 text-base font-semibold text-foreground">
                {question}
                <TitleHashLinkIcon hash={id || hashify(question)} />
            </h3>
            <div className="text-sm text-muted-foreground">{children}</div>
        </div>
    )
}

export function DocsHint({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
    return (
        <HoverCard openDelay={100} closeDelay={100}>
            <HoverCardTrigger asChild>
                <button
                    type="button"
                    className="cursor-help text-xs font-normal text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                    {label}
                </button>
            </HoverCardTrigger>
            <HoverCardContent side="top" align="start" className="w-64 border-border bg-zinc-900 p-3 text-sm leading-relaxed text-foreground/85">
                {children}
            </HoverCardContent>
        </HoverCard>
    );
}
