"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Bot, Check, Loader2, Wrench } from "lucide-react"
import avatarImage from "@/public/avatar.jpeg"

// Each entry is the delay (ms) before the conversation advances one step.
const STEP_DELAYS = [500, 700, 900, 900, 500, 1100]
const LAST_STEP = STEP_DELAYS.length

const enter = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, ease: "easeOut" },
} as const

function ToolCall({ name, args, done }: { name: string; args: string; done: boolean }) {
    return (
        <motion.div
            {...enter}
            className="flex items-center gap-2 rounded-md border border-border/70 bg-muted/50 px-3 py-2 font-mono text-xs text-muted-foreground"
        >
            <Wrench className="size-3.5 shrink-0" />
            <span className="truncate">
                <span className="text-foreground">{name}</span>({args})
            </span>
            {done ? (
                <Check className="ml-auto size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
                <Loader2 className="ml-auto size-3.5 shrink-0 animate-spin" />
            )}
        </motion.div>
    )
}

export function AgentChatCard() {
    const reduceMotion = useReducedMotion()
    const [playedStep, setPlayedStep] = useState(0)
    // Users who prefer reduced motion see the finished conversation straight away.
    const step = reduceMotion ? LAST_STEP : playedStep

    useEffect(() => {
        if (reduceMotion || playedStep >= LAST_STEP) return
        const timer = setTimeout(() => setPlayedStep((s) => s + 1), STEP_DELAYS[playedStep])
        return () => clearTimeout(timer)
    }, [playedStep, reduceMotion])

    return (
        <div
            role="img"
            aria-label="Example: an AI agent logs a meal by calling a nutrition lookup tool and a meal logging tool, then replies with the calorie count."
            className="relative mx-auto w-full max-w-md"
        >
            <div className="absolute -inset-px -z-10 rounded-2xl bg-linear-to-br from-emerald-400/40 via-transparent to-cyan-400/30 blur-xl" />

            <Image
                src={avatarImage}
                alt=""
                width={64}
                height={64}
                className="absolute -top-5 -left-5 z-10 size-14 rounded-full object-cover object-[50%_30%] ring-4 ring-background"
            />

            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-2xl backdrop-blur">
                <div className="flex items-center gap-3 border-b border-border/70 py-3 pr-4 pl-12">
                    <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-emerald-700 dark:text-emerald-300">
                        <Bot className="size-4" />
                    </span>
                    <div className="leading-tight">
                        <p className="text-sm font-semibold">Calorie Buddy AI</p>
                        <p className="text-xs text-muted-foreground">Telegram agent · online</p>
                    </div>
                    <span className="ml-auto flex gap-1.5">
                        <span className="size-2.5 rounded-full bg-muted-foreground/25" />
                        <span className="size-2.5 rounded-full bg-muted-foreground/25" />
                        <span className="size-2.5 rounded-full bg-muted-foreground/25" />
                    </span>
                </div>

                <div className="flex min-h-64 flex-col gap-3 p-4 text-sm">
                    <AnimatePresence initial={false}>
                        {step >= 1 && (
                            <motion.p
                                key="user"
                                {...enter}
                                className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-primary-foreground"
                            >
                                Had 2 rotis, dal and a bowl of curd for lunch
                            </motion.p>
                        )}
                        {step >= 2 && (
                            <ToolCall
                                key="tool-lookup"
                                name="lookup_nutrition"
                                args={'"roti ×2, dal, curd"'}
                                done={step >= 3}
                            />
                        )}
                        {step >= 3 && (
                            <ToolCall
                                key="tool-log"
                                name="log_meal"
                                args={'meal="lunch", kcal=486'}
                                done={step >= 4}
                            />
                        )}
                        {step === 5 && (
                            <motion.div
                                key="typing"
                                {...enter}
                                exit={{ opacity: 0 }}
                                className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-muted px-3.5 py-3"
                            >
                                {[0, 1, 2].map((i) => (
                                    <span
                                        key={i}
                                        className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70"
                                        style={{ animationDelay: `${i * 120}ms` }}
                                    />
                                ))}
                            </motion.div>
                        )}
                        {step >= 6 && (
                            <motion.p
                                key="bot"
                                {...enter}
                                className="max-w-[85%] rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 text-foreground"
                            >
                                Logged your lunch: <strong>~486 kcal</strong>, 21g protein. You have
                                1,120 kcal left for today.
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>

                <div className="flex items-center justify-between border-t border-border/70 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                    <span>example agent run</span>
                    <span>2 tool calls</span>
                </div>
            </div>
        </div>
    )
}
