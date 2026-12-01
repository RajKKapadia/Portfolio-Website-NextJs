import { useId } from "react"
import { cn } from "@/lib/utils"

/** RK monogram — keep in sync with app/icon.svg. */
export function Logo({ className }: { className?: string }) {
    const gradientId = useId()

    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-9 shrink-0", className)}>
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#5fddc1" />
                    <stop offset="1" stopColor="#2aa98f" />
                </linearGradient>
            </defs>
            <rect width="64" height="64" rx="15" fill={`url(#${gradientId})`} />
            <g
                fill="none"
                stroke="#06121c"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M13 46V18h8.5a7 7 0 0 1 0 14H13" />
                <path d="M22 32L28.5 46" />
                <path d="M37.5 18v28" />
                <path d="M51 18L38 33" />
                <path d="M43 27.5L51 46" />
            </g>
        </svg>
    )
}
