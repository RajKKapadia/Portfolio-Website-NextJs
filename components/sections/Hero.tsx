import { Button } from "@/components/ui/button"
import { ArrowDown, ArrowRight, Calendar } from "lucide-react"
import { profile, proofStats } from "@/lib/data/profile"
import { AgentChatCard } from "./AgentChatCard"

const builtLinks = [
    { label: "TrishiAI", href: profile.companyUrl },
    { label: "Calorie Buddy AI", href: profile.calorieBuddyUrl },
    { label: "GitHub", href: profile.githubUrl },
]

export function Hero() {
    return (
        <section className="relative isolate overflow-hidden border-b border-border/70 bg-background">
            {/* Dot grid, faded toward the edges */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(circle,var(--color-border)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            />
            {/* Soft brand glow behind the agent card */}
            <div
                aria-hidden="true"
                className="absolute top-1/2 right-[-10%] -z-10 size-[42rem] -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-400/10"
            />

            <div className="container mx-auto grid grid-cols-1 items-center gap-16 px-4 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
                <div className="min-w-0 space-y-8">
                    <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-sm text-muted-foreground backdrop-blur">
                        <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        Available for new AI projects
                    </p>

                    <div className="space-y-6">
                        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                            I build AI agents that{" "}
                            <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-300 dark:to-teal-400">
                                hold up in production.
                            </span>
                        </h1>
                        <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                            I&apos;m <span className="font-medium text-foreground">Raj Kapadia</span>, founder of
                            TrishiAI. I help founders and product teams turn AI prototypes into reliable agents and
                            workflows across WhatsApp, Telegram, web apps, databases, and cloud infrastructure.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Button asChild size="lg">
                            <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">
                                <Calendar className="size-5" />
                                Book a consulting call
                                <ArrowRight className="size-4" />
                            </a>
                        </Button>
                        <Button asChild size="lg" variant="ghost">
                            <a href="#work">
                                See my work
                                <ArrowDown className="size-4" />
                            </a>
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-2 lg:grid-cols-4">
                        {proofStats.map((stat) => (
                            <div key={stat.label} className="border-l border-border pl-4">
                                <p className="text-2xl font-semibold text-foreground sm:text-3xl">{stat.value}</p>
                                <p className="mt-1 text-xs leading-5 text-muted-foreground">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <span className="font-mono text-xs tracking-wider uppercase">Built</span>
                        {builtLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-foreground underline-offset-4 hover:underline"
                            >
                                {link.label}
                            </a>
                        ))}
                    </p>
                </div>

                <div className="min-w-0 pt-5 pl-5 lg:pl-0">
                    <AgentChatCard />
                </div>
            </div>
        </section>
    )
}
